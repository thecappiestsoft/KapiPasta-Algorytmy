/* ===== KapiAlgo: emitery kodu – Python, C#, Java, C++ =====
   KA.emit(prog, lang, opts) -> { code, map: { idWęzła: numerLinii(od 1) }, blanks: ['odpowiedź', …], fnLines }
   opts.mode: 'full' (cały program) | 'funcs' (same funkcje – widok ucznia w zadaniach „napisz funkcję”)
   opts.starter: true – usuń instrukcje oznaczone "~" (kod startowy ucznia); opts.only: [nazwy funkcji] */
(function (G) {
  'use strict';
  const KA = G.KA;
  const { isArr, elemOf, dimsOf } = KA.types;
  const camel = n => n.replace(/_([a-z0-9])/g, (m, c) => c.toUpperCase());
  const pascal = n => { const c = camel(n); return c[0].toUpperCase() + c.slice(1); };
  const NAMES = {
    py: { fn: n => n, v: n => n },
    cpp: { fn: n => n, v: n => n },
    cs: { fn: pascal, v: camel },
    java: { fn: camel, v: camel },
  };
  KA.names = NAMES;
  const strLit = s => '"' + String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n').replace(/\t/g, '\\t') + '"';
  const chrLit = c => "'" + (c === '\\' ? '\\\\' : c === "'" ? "\\'" : c === '\n' ? '\\n' : c === '\t' ? '\\t' : c === '\0' ? '\\0' : c) + "'";
  // pierwszeństwo: im większe, tym mocniej wiąże
  const PREC = { or: 1, and: 2, not: 3, '==': 4, '!=': 4, '<': 4, '<=': 4, '>': 4, '>=': 4, '+': 5, '-': 5, '*': 6, '/': 6, '%': 6, un: 7, post: 8, atom: 9 };
  const isMinusOne = e => e.k === 'bin' && e.op === '-' && e.r.k === 'num' && e.r.v === '1';
  const isPlusOne = e => e.k === 'bin' && e.op === '+' && e.r.k === 'num' && e.r.v === '1';
  const isZero = e => e.k === 'num' && e.v === '0';
  const minusK = e => (e.k === 'bin' && e.op === '-' && e.r.k === 'num' && !e.r.dbl ? +e.r.v : 0);
  const strip = e => (e.k === 'blank' ? e.e : e);

  class Em {
    constructor(prog, lang, opts) {
      this.P = prog; this.L = lang; this.o = opts || {}; this.N = NAMES[lang];
      this.lines = []; this.map = {}; this.blanks = []; this.ind = 0; this.fnLines = {}; this.uses = new Set();
    }
    get IND() { return '    '; }
    put(s, id) { const line = s === '' ? '' : this.IND.repeat(this.ind) + s; this.lines.push(line); if (id) this.map[id] = this.lines.length; return this.lines.length; }
    cm(c) { return c ? (this.L === 'py' ? '  # ' : ' // ') + c : ''; }
    // ---------- typy ----------
    type(t, param) {
      const L = this.L;
      if (isArr(t)) {
        const el = elemOf(t), d = dimsOf(t), base = this.type(t.replace(/(\[\])+$/, ''));
        if (L === 'cs') return base + (d === 2 ? '[,]' : '[]');
        if (L === 'java') return base + '[]'.repeat(d);
        if (L === 'cpp') { let s = base; for (let i = 0; i < d; i++) s = `vector<${s}>`; return s + (param ? '&' : ''); }
        void el; return '';
      }
      const M = { cs: { int: 'int', long: 'long', double: 'double', bool: 'bool', char: 'char', string: 'string' }, java: { int: 'int', long: 'long', double: 'double', bool: 'boolean', char: 'char', string: 'String' }, cpp: { int: 'int', long: 'long long', double: 'double', bool: 'bool', char: 'char', string: 'string' } };
      return (M[L] || {})[t] || t;
    }
    // ---------- wyrażenia ----------
    // zwraca [tekst, pierwszeństwo]
    E(e, ctx) {
      const L = this.L, N = this.N;
      switch (e.k) {
        case 'blank': {
          const inner = this.E(e.e, ctx);
          if (this.o.starter || this.o.blanks) { this.blanks.push(inner[0]); return ['___', PREC.atom]; }
          return inner;
        }
        case 'num': return [e.v, e.v.startsWith('-') ? PREC.un : PREC.atom];
        case 'str': return [strLit(e.v), PREC.atom];
        case 'chr': return [chrLit(e.v), PREC.atom];
        case 'bool': return [L === 'py' ? (e.v ? 'True' : 'False') : (e.v ? 'true' : 'false'), PREC.atom];
        case 'par': return ['(' + this.E(e.e)[0] + ')', PREC.atom];
        case 'var': return [N.v(e.n), PREC.atom];
        case 'idx': {
          const o = strip(e.o);
          if (o.ty === 'string' && L === 'java') return [this.P1(e.o, PREC.post) + '.charAt(' + this.E(e.i)[0] + ')', PREC.post];
          if (L === 'cs' && o.k === 'idx' && dimsOf(strip(o.o).ty || '') === 2) return [this.P1(o.o, PREC.post) + '[' + this.E(o.i)[0] + ', ' + this.E(e.i)[0] + ']', PREC.post];
          return [this.P1(e.o, PREC.post) + '[' + this.E(e.i)[0] + ']', PREC.post];
        }
        case 'new': {
          const d = e.dims.map(x => this.E(x)[0]);
          if (L === 'py') { const z = this.pyDef(e.t); return [d.length === 2 ? `[[${z}] * ${this.P1(e.dims[1], PREC['*'] + 1)} for _ in range(${d[0]})]` : `[${z}] * ${this.P1(e.dims[0], PREC['*'] + 1)}`, d.length === 2 ? PREC.atom : PREC['*']]; }
          if (L === 'cs') return [`new ${this.type(e.t)}[${d.join(', ')}]`, PREC.atom];
          if (L === 'java') return [`new ${this.type(e.t)}${d.map(x => '[' + x + ']').join('')}`, PREC.atom];
          if (L === 'cpp') { const b = this.type(e.t); return [d.length === 2 ? `vector<vector<${b}>>(${d[0]}, vector<${b}>(${d[1]}))` : `vector<${b}>(${d[0]})`, PREC.atom]; }
          break;
        }
        case 'un': {
          if (e.op === 'not') {
            const inner = strip(e.e);
            if (L === 'py') return ['not ' + (inner.k === 'bin' && inner.op !== 'and' && inner.op !== 'or' ? '(' + this.E(e.e)[0] + ')' : this.P1(e.e, PREC.not)), PREC.not];
            return ['!' + this.P1(e.e, PREC.un + 0.5), PREC.un];
          }
          return ['-' + this.P1(e.e, PREC.un + 0.5), PREC.un];
        }
        case 'bin': return this.bin(e, ctx);
        case 'call': return this.call(e, ctx);
        case 'arr': return [this.arrLit(e), PREC.atom];
      }
      throw new Error('emit: bad expr ' + e.k);
    }
    P1(e, need) { const [s, p] = this.E(e); return p < need ? '(' + s + ')' : s; }
    pyDef(t) { return { int: '0', long: '0', double: '0.0', bool: 'False', char: "'\\0'", string: '""' }[t]; }
    arrLit(e) {
      const items = e.items.map(it => (it.k === 'arr' ? this.arrLit(it) : this.E(it)[0]));
      if (this.L === 'py') return '[' + items.join(', ') + ']';
      if (this.L === 'cs') return '{ ' + items.join(', ') + ' }';
      return '{' + items.join(', ') + '}';
    }
    bin(e, ctx) {
      const L = this.L; let op = e.op; const p = PREC[op];
      const l = strip(e.l), r = strip(e.r);
      if (op === 'and' || op === 'or') { const o2 = L === 'py' ? op : op === 'and' ? '&&' : '||'; return [this.P1(e.l, p) + ' ' + o2 + ' ' + this.P1(e.r, p), p]; }
      if ((op === '==' || op === '!=') && L === 'java' && l.ty === 'string') { const s = this.P1(e.l, PREC.post) + '.equals(' + this.E(e.r)[0] + ')'; return op === '==' ? [s, PREC.post] : ['!' + s, PREC.un]; }
      if (op === '/' && L === 'py' && e.ty !== 'double') op = '//';
      if (op === '+' && e.ty === 'string') return this.concat(e, ctx);
      const ctxA = 'arith';
      const ls = this.E(e.l, ctxA), rs = this.E(e.r, ctxA);
      const lt = ls[1] < p ? '(' + ls[0] + ')' : ls[0];
      const assoc = op === '+' || op === '*' || op === 'and' || op === 'or';
      const rt = (rs[1] < p || (rs[1] === p && !assoc)) ? '(' + rs[0] + ')' : rs[0];
      return [lt + ' ' + op + ' ' + rt, p];
    }
    concat(e, ctx) {
      // łańcuch a + b + c (typ string)
      const parts = []; const flat = x => { const s = strip(x); if (s.k === 'bin' && s.op === '+' && s.ty === 'string') { flat(s.l); flat(s.r); } else parts.push(x); }; flat(e);
      const L = this.L;
      const txt = parts.map((x, i) => {
        const s = strip(x);
        if (L === 'cpp' && i === 0 && (s.k === 'str' || (s.k === 'chr'))) return s.k === 'str' ? `string(${strLit(s.v)})` : `string(1, ${chrLit(s.v)})`;
        if (L === 'cpp' && i === 1 && strip(parts[0]).k === 'chr' && false) return '';
        if (s.k === 'call' && s.f === 'str' && (L === 'cs' || L === 'java')) return this.P1(s.a[0], PREC['+'] + 1);
        const [t, pp] = this.E(x, 'concat'); return pp <= PREC['+'] && i > 0 ? '(' + t + ')' : pp < PREC['+'] ? '(' + t + ')' : t;
      });
      return [txt.join(' + '), PREC['+']];
    }
    lenOf(a, ctx) {
      const L = this.L, s = strip(a); const t = s.ty;
      if (L === 'py') return [`len(${this.E(a)[0]})`, PREC.post];
      if (t === 'string' && L === 'cpp' && ctx === 'arith') return ['(int)' + this.P1(a, PREC.post) + '.length()', PREC.un];
      if (t === 'string') return [this.P1(a, PREC.post) + (L === 'cs' ? '.Length' : '.length()'), PREC.post];
      // tablica: len(g[i]) dla 2D w C# -> GetLength(1)
      if (L === 'cs' && s.k === 'idx' && dimsOf(strip(s.o).ty || '') === 2) return [this.P1(s.o, PREC.post) + '.GetLength(1)', PREC.post];
      if (L === 'cs') return [this.P1(a, PREC.post) + (dimsOf(t) === 2 ? '.GetLength(0)' : '.Length'), PREC.post];
      if (L === 'java') return [this.P1(a, PREC.post) + '.length', PREC.post];
      if (L === 'cpp') return ctx === 'arith' ? ['(int)' + this.P1(a, PREC.post) + '.size()', PREC.un] : [this.P1(a, PREC.post) + '.size()', PREC.post];
    }
    call(e, ctx) {
      const L = this.L, A = e.a, a0 = () => this.E(A[0])[0], cast = (t, x) => (L === 'java' ? `(${t}) ` : `(${t})`) + this.P1(x, PREC.un + 0.5);
      const M = (py, cs, java, cpp) => ({ py, cs, java, cpp })[L];
      switch (e.f) {
        case 'len': return this.lenOf(A[0], ctx);
        case 'abs': this.uses.add('cmath'); return [M('abs', 'Math.Abs', 'Math.abs', 'abs') + '(' + a0() + ')', PREC.post];
        case 'sqrt': this.uses.add('cmath'); this.uses.add('math'); return [M('math.sqrt', 'Math.Sqrt', 'Math.sqrt', 'sqrt') + '(' + a0() + ')', PREC.post];
        case 'min': case 'max': this.uses.add('algorithm'); { const f = e.f; return [M(f, 'Math.' + f[0].toUpperCase() + f.slice(1), 'Math.' + f, f) + '(' + this.E(A[0])[0] + ', ' + this.E(A[1])[0] + ')', PREC.post]; }
        case 'double': return L === 'py' ? ['float(' + a0() + ')', PREC.post] : [cast('double', A[0]), PREC.un];
        case 'int': return L === 'py' ? ['int(' + a0() + ')', PREC.post] : [cast('int', A[0]), PREC.un];
        case 'long': return L === 'py' ? ['int(' + a0() + ')', PREC.post] : [cast(L === 'cpp' ? 'long long' : 'long', A[0]), PREC.un];
        case 'ord':
          if (L === 'py') return ['ord(' + a0() + ')', PREC.post];
          if (ctx === 'arith' || ctx === 'cmp') return this.E(A[0]);
          return [cast('int', A[0]), PREC.un];
        case 'chr': return L === 'py' ? ['chr(' + a0() + ')', PREC.post] : [(L === 'java' ? '(char) ' : '(char)') + this.P1(A[0], PREC.atom), PREC.un];
        case 'str': {
          const t = strip(A[0]).ty;
          if (L === 'py') return ['str(' + a0() + ')', PREC.post];
          if (L === 'cs') return [this.P1(A[0], PREC.post) + '.ToString()', PREC.post];
          if (L === 'java') return ['String.valueOf(' + a0() + ')', PREC.post];
          return [t === 'char' ? 'string(1, ' + a0() + ')' : 'to_string(' + a0() + ')', PREC.post];
        }
        case 'to_int': return [M('int', 'int.Parse', 'Integer.parseInt', 'stoi') + '(' + a0() + ')', PREC.post];
        case 'upper': case 'lower': {
          const up = e.f === 'upper';
          if (L === 'py') return [this.P1(A[0], PREC.post) + (up ? '.upper()' : '.lower()'), PREC.post];
          if (L === 'cs') return [(up ? 'char.ToUpper(' : 'char.ToLower(') + a0() + ')', PREC.post];
          if (L === 'java') return [(up ? 'Character.toUpperCase(' : 'Character.toLowerCase(') + a0() + ')', PREC.post];
          this.uses.add('cctype'); return ['(char)' + (up ? 'toupper(' : 'tolower(') + a0() + ')', PREC.un];
        }
        case 'is_digit': case 'is_letter': case 'is_upper': case 'is_lower': {
          const k = e.f.slice(3);
          if (L === 'py') return [this.P1(A[0], PREC.post) + ({ digit: '.isdigit()', letter: '.isalpha()', upper: '.isupper()', lower: '.islower()' })[k], PREC.post];
          if (L === 'cs') return ['char.' + ({ digit: 'IsDigit', letter: 'IsLetter', upper: 'IsUpper', lower: 'IsLower' })[k] + '(' + a0() + ')', PREC.post];
          if (L === 'java') return ['Character.' + ({ digit: 'isDigit', letter: 'isLetter', upper: 'isUpperCase', lower: 'isLowerCase' })[k] + '(' + a0() + ')', PREC.post];
          this.uses.add('cctype'); return [({ digit: 'isdigit', letter: 'isalpha', upper: 'isupper', lower: 'islower' })[k] + '(' + a0() + ')', PREC.post];
        }
        case 'substr': {
          const s = this.P1(A[0], PREC.post), a = this.E(A[1])[0], n = this.E(A[2])[0];
          if (L === 'py') return [`${s}[${a}:${this.P1(A[1], PREC['+'])} + ${this.P1(A[2], PREC['+'] + 1)}]`, PREC.post];
          if (L === 'cs') return [`${s}.Substring(${a}, ${n})`, PREC.post];
          if (L === 'java') return [`${s}.substring(${a}, ${this.P1(A[1], PREC['+'])} + ${this.P1(A[2], PREC['+'] + 1)})`, PREC.post];
          return [`${s}.substr(${a}, ${n})`, PREC.post];
        }
        case 'fmt': {
          const d = A[1].v;
          if (L === 'py') return [`f"{${a0()}:.${d}f}"`, PREC.atom];
          if (L === 'cs') return [this.P1(A[0], PREC.post) + `.ToString("F${d}")`, PREC.post];
          if (L === 'java') return [`String.format("%.${d}f", ${a0()})`, PREC.post];
          this.uses.add('iomanip'); return [`fixed << setprecision(${d}) << ` + this.P1(A[0], 5.5), 0];
        }
        case 'read_int': case 'read_long': case 'read_double': case 'read_line': return [this.readExpr(e.f), PREC.post];
      }
      const fn = this.P.F[e.f];
      return [this.N.fn(e.f) + '(' + A.map(x => this.E(x)[0]).join(', ') + ')', PREC.post];
      void fn;
    }
    readExpr(f) {
      const L = this.L, mixed = this.P.mixedReads;
      if (L === 'py') return ({ read_int: 'int(input())', read_long: 'int(input())', read_double: 'float(input())', read_line: 'input()' })[f];
      if (L === 'cs') return ({ read_int: 'int.Parse(Console.ReadLine())', read_long: 'long.Parse(Console.ReadLine())', read_double: 'double.Parse(Console.ReadLine())', read_line: 'Console.ReadLine()' })[f];
      if (L === 'java') { this.uses.add('scanner'); if (mixed) return ({ read_int: 'Integer.parseInt(sc.nextLine())', read_long: 'Long.parseLong(sc.nextLine())', read_double: 'Double.parseDouble(sc.nextLine())', read_line: 'sc.nextLine()' })[f]; return ({ read_int: 'sc.nextInt()', read_long: 'sc.nextLong()', read_double: 'sc.nextDouble()', read_line: 'sc.nextLine()' })[f]; }
      return null;
    }
    // ---------- instrukcje ----------
    block(B) {
      let i = 0; let any = false;
      while (i < B.length) {
        const s = B[i];
        if (this.o.starter && s.todo) {
          let j = i; while (j < B.length && B[j].todo) j++;
          this.put(this.L === 'py' ? '# TODO' : '// TODO'); any = true; this.todoAt = this.todoAt || this.lines.length;
          i = j; continue;
        }
        this.stmt(s); any = true; i++;
      }
      return any;
    }
    open(head, id) {
      // nagłówek bloku + "{" w odpowiednim stylu
      const L = this.L;
      if (L === 'py') return this.put(head + ':', id);
      if (L === 'cs') { const n = this.put(head, id); this.put('{'); return n; }
      return this.put(head + ' {', id);
    }
    close(tail) { if (this.L === 'py') return; this.put('}' + (tail || '')); }
    body(B, emptyFill) {
      this.ind++;
      const before = this.lines.length;
      this.block(B);
      // Python: blok bez instrukcji (pusty albo z samym komentarzem) potrzebuje "pass"
      if (this.L === 'py' && this.lines.slice(before).every(l => /^\s*(#.*)?$/.test(l))) this.put(emptyFill || 'pass');
      this.ind--;
    }
    stmt(s) {
      const L = this.L, N = this.N, semi = L === 'py' ? '' : ';';
      switch (s.k) {
        case 'comment': this.put((L === 'py' ? '# ' : '// ') + s.text, s.id); return;
        case 'decl': {
          const nm = N.v(s.n);
          if (s.init && s.init.k === 'call' && /^read_/.test(s.init.f) && L === 'cpp') {
            this.put(`${this.type(s.t)} ${nm};`);
            this.put(s.init.f === 'read_line' ? `getline(${this.P.mixedReads ? 'cin >> ws' : 'cin'}, ${nm});` + this.cm(s.cm) : `cin >> ${nm};` + this.cm(s.cm), s.id); return;
          }
          if (L === 'py') {
            const v = s.init ? (s.init.k === 'arr' ? this.arrLit(s.init) : this.E(s.init)[0]) : (isArr(s.t) ? '[]' : this.pyDef(s.t));
            this.put(`${nm} = ${v}` + this.cm(s.cm), s.id); return;
          }
          if (!s.init) { this.put(`${this.type(s.t)} ${nm}${L === 'cpp' && isArr(s.t) ? '' : ' = ' + this.defLit(s.t)};` + this.cm(s.cm), s.id); return; }
          if (L === 'cpp' && s.init.k === 'new') { const d = s.init.dims.map(x => this.E(x)[0]); const b = this.type(s.init.t); this.put(`${this.type(s.t)} ${nm}(${d.length === 2 ? `${d[0]}, vector<${b}>(${d[1]})` : d[0]});` + this.cm(s.cm), s.id); return; }
          const v = s.init.k === 'arr' ? this.arrLit(s.init) : this.E(s.init, 'assign')[0];
          this.put(`${this.type(s.t)} ${nm} = ${v};` + this.cm(s.cm), s.id); return;
        }
        case 'set': {
          const t = this.E(s.target)[0];
          if (L === 'cpp' && s.e.k === 'call' && /^read_/.test(s.e.f)) { this.put((s.e.f === 'read_line' ? `getline(${this.P.mixedReads ? 'cin >> ws' : 'cin'}, ${t});` : `cin >> ${t};`) + this.cm(s.cm), s.id); return; }
          let op = s.op; if (op === '/=' && L === 'py' && s.target.ty !== 'double') op = '//=';
          this.put(`${t} ${op} ${this.E(s.e, 'assign')[0]}${semi}` + this.cm(s.cm), s.id); return;
        }
        case 'if': {
          s.branches.forEach((b, k) => {
            const c = this.E(b.c, 'cond')[0]; const id = k ? s.id + ':' + k : s.id;
            if (L === 'py') { this.put((k ? 'elif ' : 'if ') + c + ':' + this.cm(b.cm), id); this.body(b.body); return; }
            if (L === 'cs') { this.put((k ? 'else if (' : 'if (') + c + ')' + this.cm(b.cm), id); this.put('{'); this.body(b.body); this.put('}'); return; }
            if (k) { this.lines[this.lines.length - 1] += ' else if (' + c + ') {' + this.cm(b.cm); this.map[id] = this.lines.length; } else this.put('if (' + c + ') {' + this.cm(b.cm), id);
            this.body(b.body); this.put('}');
          });
          if (s.els) {
            if (L === 'py') { this.put('else:', s.id + ':else'); this.body(s.els); }
            else if (L === 'cs') { this.put('else', s.id + ':else'); this.put('{'); this.body(s.els); this.put('}'); }
            else { this.lines[this.lines.length - 1] += ' else {'; this.map[s.id + ':else'] = this.lines.length; this.body(s.els); this.put('}'); }
          }
          return;
        }
        case 'while': {
          const c = this.E(s.c, 'cond')[0];
          this.open((L === 'py' ? 'while ' + c : 'while (' + c + ')') + (L === 'py' ? '' : this.cm(s.cm)), s.id); if (L === 'py' && s.cm) this.lines[this.lines.length - 1] += this.cm(s.cm);
          this.body(s.body); this.close(); return;
        }
        case 'do': {
          const c = this.E(s.c, 'cond')[0];
          if (L === 'py') { this.put('while True:' + this.cm(s.cm), s.id); this.ind++; this.block(s.body); this.put('if not (' + c + '):', s.id + ':cond'); this.ind++; this.put('break'); this.ind -= 2; return; }
          if (L === 'cs') { this.put('do' + this.cm(s.cm), s.id); this.put('{'); this.body(s.body); this.put('} while (' + c + ');', s.id + ':cond'); return; }
          this.put('do {' + this.cm(s.cm), s.id); this.body(s.body); this.put('} while (' + c + ');', s.id + ':cond'); return;
        }
        case 'for': {
          const v = N.v(s.v); const a = this.E(s.a)[0]; const st = s.step ? this.E(s.step)[0] : null; let head;
          if (L === 'py') {
            if (!s.down) {
              const hi = this.upper(s.b);
              head = st ? `for ${v} in range(${a}, ${hi}, ${st})` : isZero(s.a) ? `for ${v} in range(${hi})` : `for ${v} in range(${a}, ${hi})`;
            } else {
              const lo = isZero(s.b) ? '-1' : isPlusOne(s.b) ? this.E(s.b.l)[0] : this.P1(s.b, PREC['+']) + ' - 1';
              head = `for ${v} in range(${a}, ${lo}, ${st ? '-' + this.P1(s.step, PREC.un) : '-1'})`;
            }
          } else {
            const ty = 'int';
            const cond = !s.down ? (minusK(s.b) ? `${v} < ${this.upper(s.b, 'cmp')}` : `${v} <= ${this.E(s.b, 'cmp')[0]}`) : `${v} >= ${this.E(s.b, 'cmp')[0]}`;
            const inc = st ? `${v} ${s.down ? '-=' : '+='} ${st}` : `${v}${s.down ? '--' : '++'}`;
            head = `for (${ty} ${v} = ${a}; ${cond}; ${inc})`;
          }
          const n = this.open(head, s.id); if (s.cm) this.lines[n - 1] += this.cm(s.cm);
          this.map[s.id + ':init'] = n; this.map[s.id + ':inc'] = n;
          this.body(s.body); this.close(); return;
        }
        case 'ret': this.put('return' + (s.e ? ' ' + this.E(s.e, 'assign')[0] : '') + semi + this.cm(s.cm), s.id); return;
        case 'brk': this.put('break' + semi + this.cm(s.cm), s.id); return;
        case 'cont': this.put('continue' + semi + this.cm(s.cm), s.id); return;
        case 'call': this.put(this.E(s.e)[0] + semi + this.cm(s.cm), s.id); return;
        case 'print': this.put(this.print(s) + this.cm(s.cm), s.id); return;
      }
      throw new Error('emit: bad stmt ' + s.k);
    }
    // granica górna wyłączna dla "to b": b = X - c -> X - (c - 1); inaczej b + 1
    upper(b, ctx) {
      const k = minusK(b);
      if (k === 1) return this.E(b.l, ctx)[0];
      if (k > 1) return this.P1(b.l, PREC['+']) + ' - ' + (k - 1);
      return this.P1(b, PREC['+']) + ' + 1';
    }
    defLit(t) {
      if (t === 'string') return '""'; if (t === 'bool') return 'false'; if (t === 'char') return "'\\0'"; if (t === 'double') return '0.0';
      if (isArr(t)) return this.L === 'java' || this.L === 'cs' ? 'null' : '{}';
      return '0';
    }
    print(s) {
      const L = this.L; let A = s.a;
      if (A.length === 1 && A[0].k === 'str' && A[0].v === '' && s.nl) A = [];
      if (L === 'py') {
        const parts = A.map(x => this.E(x, 'print')[0]);
        if (!s.nl) {
          // write(x + " ") -> print(x, end=" ")
          if (A.length === 1) { const e = strip(A[0]); if (e.k === 'bin' && e.op === '+' && e.ty === 'string' && strip(e.r).k === 'str' && !/[\n]/.test(strip(e.r).v)) { const l = strip(e.l); const lt = l.k === 'call' && l.f === 'str' ? this.E(l.a[0])[0] : this.E(e.l)[0]; return `print(${lt}, end=${strLit(strip(e.r).v)})`; } }
          return `print(${parts.join(', ')}${parts.length ? ', ' : ''}end="")`;
        }
        return `print(${parts.join(', ')})`;
      }
      if (L === 'cs') {
        const f = s.nl ? 'Console.WriteLine' : 'Console.Write';
        if (!A.length) return f + '();';
        if (A.length === 1) return `${f}(${this.E(A[0], 'print')[0]});`;
        // interpolacja: $"{a} {b}"
        const parts = A.map(x => { const e = strip(x); if (e.k === 'str') return e.v.replace(/[{}]/g, m => m + m).replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n'); if (e.k === 'call' && e.f === 'fmt' && x.k !== 'blank') return '{' + this.E(e.a[0])[0] + ':F' + e.a[1].v + '}'; return '{' + this.E(x, 'interp')[0] + '}'; });
        return `${f}($"${parts.join(' ')}");`;
      }
      if (L === 'java') {
        const f = s.nl ? 'System.out.println' : 'System.out.print';
        if (!A.length) return f + '();';
        if (A.length === 1) return `${f}(${this.E(A[0], 'print')[0]});`;
        const parts = []; A.forEach((x, i) => { const e = strip(x); if (e.k === 'str') { parts.push(strLit((i ? ' ' : '') + e.v + (i < A.length - 1 ? '' : ''))); } else { if (i) parts.push('" "'); const [t, p] = this.E(x, 'print'); parts.push(p <= PREC['+'] ? '(' + t + ')' : t); } });
        // scal sąsiednie literały
        const merged = []; for (const p of parts) { const last = merged[merged.length - 1]; if (last && last.startsWith('"') && last.endsWith('"') && p.startsWith('"') && p.endsWith('"') && !/^".*[^\\]".*"$/.test(last)) merged[merged.length - 1] = last.slice(0, -1) + p.slice(1); else merged.push(p); }
        if (!merged[0].startsWith('"') && !(merged[1] || '').startsWith('"')) merged.splice(1, 0, '" "');
        return `${f}(${merged.join(' + ')});`;
      }
      // C++
      this.uses.add('iostream');
      const items = []; A.forEach((x, i) => {
        const e = strip(x);
        if (i) { const prev = items[items.length - 1]; if (e.k === 'str' && x.k !== 'blank') { items.push(strLit(' ' + e.v)); return; } if (prev && /^".*"$/.test(prev) && !prev.endsWith('\\"')) items[items.length - 1] = prev.slice(0, -1) + ' "'; else items.push('" "'); }
        if (e.k === 'bin' && e.op === '+' && e.ty === 'string' && x.k !== 'blank') { const parts = []; const flat = y => { const t = strip(y); if (t.k === 'bin' && t.op === '+' && t.ty === 'string') { flat(t.l); flat(t.r); } else parts.push(y); }; flat(e); parts.forEach(y => { const t = strip(y); items.push(t.k === 'call' && t.f === 'str' ? this.P1(t.a[0], 5.5) : this.P1(y, 5.5)); }); return; }
        if (e.k === 'call' && e.f === 'str' && x.k !== 'blank') { items.push(this.P1(e.a[0], 5.5)); return; }
        const [t, p] = this.E(x, 'print'); items.push(p < 5.5 && p !== 0 ? '(' + t + ')' : t);
      });
      return 'cout' + items.map(t => ' << ' + t).join('') + (s.nl ? ' << endl;' : ';');
    }
    // ---------- funkcje i program ----------
    sig(f) {
      const L = this.L, N = this.N;
      if (L === 'py') return `def ${N.fn(f.name)}(${f.params.map(p => N.v(p.n)).join(', ')})`;
      const ps = f.params.map(p => `${this.type(p.t, true)} ${N.v(p.n)}`).join(', ');
      const rt = f.ret ? this.type(f.ret) : 'void';
      if (L === 'cpp') return `${rt} ${N.fn(f.name)}(${ps})`;
      return `static ${rt} ${N.fn(f.name)}(${ps})`;
    }
    func(f) {
      const L = this.L;
      if (f.comment) this.put((L === 'py' ? '# ' : '// ') + f.comment);
      const h = this.open(this.sig(f), f.id + ':start'); this.fnLines[f.name] = { start: h };
      this.ind++; const before = this.lines.length; this.todoAt = 0;
      this.block(f.body);
      // kod startowy (ciało do napisania): domyślny return, żeby kod się kompilował
      if (f.ret && !KA.returnsAlways(f.body)) this.put('return ' + this.retDefault(f.ret) + (L === 'py' ? '' : ';'));
      if (L === 'py' && this.lines.slice(before).every(l => /^\s*(#.*)?$/.test(l))) this.put('pass');
      this.ind--;
      if (L === 'py') { this.map[f.id + ':end'] = h; this.fnLines[f.name].end = this.lines.length; }
      else { this.put('}', f.id + ':end'); this.fnLines[f.name].end = this.lines.length; }
    }
    retDefault(t) {
      const L = this.L;
      if (isArr(t)) return L === 'py' ? '[]' : L === 'cpp' ? '{}' : `new ${this.type(t.replace(/(\[\])+$/, ''))}[0]${dimsOf(t) === 2 ? (L === 'cs' ? '' : '[0]') : ''}`.replace('[0]', dimsOf(t) === 2 && L === 'cs' ? '[0, 0]' : '[0]');
      return L === 'py' ? this.pyDef(t).replace("'\\0'", "''") : this.defLit(t);
    }
    funcsOnly(names) {
      const fs = this.P.funcs.filter(f => !names || names.includes(f.name));
      fs.forEach((f, i) => { if (i) { this.put(''); if (this.L === 'py') this.put(''); } this.func(f); });
    }
    program() {
      const L = this.L, P = this.P; const head = [];
      const body = new Em(P, L, this.o); body.ind = L === 'cs' || L === 'java' ? 1 : 0;
      const fs = P.funcs;
      fs.forEach((f, i) => { if (i) { body.put(''); if (L === 'py') body.put(''); } body.func(f); });
      if (fs.length) { body.put(''); if (L === 'py') body.put(''); }
      // main
      if (L === 'py') { body.map[P.main.id + ':start'] = body.lines.length + 1; body.block(P.main.body); body.map[P.main.id + ':end'] = body.lines.length; }
      else {
        const sig = L === 'cs' ? 'static void Main()' : L === 'java' ? 'public static void main(String[] args)' : 'int main()';
        body.open(sig, P.main.id + ':start'); body.ind++; body.block(P.main.body); if (L === 'cpp') body.put('return 0;'); body.ind--; body.put('}', P.main.id + ':end');
      }
      const uses = body.uses; KA.walk(P.main.body, () => {}); // (użycia zbierane podczas emisji)
      const allTypes = JSON.stringify(P.funcs.concat([P.main]).map(f => [f.params.map(p => p.t), f.ret]).concat([collectTypes(P)]));
      if (L === 'py') { if (uses.has('math')) head.push('import math', '', ''); }
      if (L === 'cs') head.push('using System;', '', 'class Program', '{');
      if (L === 'java') { if (uses.has('scanner')) head.push('import java.util.Scanner;', ''); head.push('public class Main {'); if (uses.has('scanner')) head.push('    static Scanner sc = new Scanner(System.in);', ''); }
      if (L === 'cpp') {
        const inc = ['iostream']; if (/\[\]/.test(allTypes)) inc.push('vector'); if (/string|char/.test(allTypes) || /"/.test(P.src)) inc.push('string');
        ['cmath', 'iomanip', 'algorithm', 'cctype'].forEach(x => { if (uses.has(x)) inc.push(x); });
        inc.forEach(x => head.push(`#include <${x}>`)); head.push('using namespace std;', '');
      }
      const off = head.length;
      const lines = head.concat(body.lines);
      if (L === 'cs' || L === 'java') lines.push('}');
      // przesunięcie mapy
      const map = {}; for (const k in body.map) map[k] = body.map[k] + off;
      const fnLines = {}; for (const k in body.fnLines) fnLines[k] = { start: body.fnLines[k].start + off, end: body.fnLines[k].end + off };
      while (lines.length && lines[lines.length - 1] === '') lines.pop();
      return { code: lines.join('\n'), map, blanks: body.blanks, fnLines, todoLine: body.todoAt ? body.todoAt + off : 0 };
    }
  }
  function collectTypes(P) { const ts = []; P.funcs.concat([P.main]).forEach(f => KA.walk(f.body, s => { if (s.t) ts.push(s.t); })); return ts; }
  KA.emit = function (prog, lang, opts = {}) {
    const em = new Em(prog, lang, opts);
    if (opts.mode === 'funcs') { em.funcsOnly(opts.only); return { code: em.lines.join('\n'), map: em.map, blanks: em.blanks, fnLines: em.fnLines, uses: em.uses, todoLine: em.todoAt || 0 }; }
    return em.program();
  };
  KA.LANGS = ['cpp', 'cs', 'java', 'py'];
  KA.FILE = { py: 'main.py', cs: 'Program.cs', java: 'Main.java', cpp: 'main.cpp' };

  /* ---------- sprawdzarka zadań „napisz funkcję”: kod ucznia + ukryty program wywołujący ----------
     cases: [{ args: [...], show: 'ret' | indeks parametru do wypisania po wywołaniu }] */
  function lit(v, t, L) {
    if (isArr(t)) { const el = elemOf(t); const items = v.map(x => lit(x, el, L)); if (L === 'py') return '[' + items.join(', ') + ']'; if (L === 'cs') { if (dimsOf(t) === 2) return `new ${baseT(t, L)}[,] { ${v.map(r => '{ ' + r.map(x => lit(x, elemOf(el), L)).join(', ') + ' }').join(', ')} }`; return `new ${baseT(t, L)}[] { ${items.join(', ')} }`; } if (L === 'java') return `new ${baseT(t, L)}${'[]'.repeat(dimsOf(t))} {${items.join(', ')}}`; return `${new Em({}, 'cpp').type(t)}{${items.join(', ')}}`; }
    if (t === 'string') return strLit(v); if (t === 'char') return chrLit(v);
    if (t === 'bool') return L === 'py' ? (v ? 'True' : 'False') : String(v);
    if (t === 'double') { const s = String(v); return /[.e]/.test(s) ? s : s + '.0'; }
    if (t === 'long' && L === 'java' && Math.abs(v) > 2147483647) return v + 'L';
    return String(v);
  }
  function baseT(t, L) { const b = t.replace(/(\[\])+$/, ''); return new Em({}, L).type(b); }
  KA.lit = lit;
  // jak harness wypisuje wynik danego typu
  function showVal(v, t) {
    if (isArr(t)) { if (dimsOf(t) === 2) return v.map(r => r.map(x => showVal(x, elemOf(elemOf(t)))).join(' ')).join(' | '); return v.map(x => showVal(x, elemOf(t))).join(' '); }
    if (t === 'bool') return v ? 'true' : 'false';
    if (t === 'double') return Number(v).toFixed(3);
    return String(v);
  }
  KA.showVal = showVal;
  KA.harness = function (prog, fname, cases, L) {
    const f = prog.F[fname]; const N = NAMES[L]; const em = new Em(prog, L); const out = [];
    const shower = (expr, t) => {
      // zwraca kod wypisujący wartość expr typu t (bez nowej linii na końcu: println)
      if (isArr(t)) return { arr: true, expr, t };
      if (t === 'bool') return L === 'py' ? `print("true" if ${expr} else "false")` : L === 'cs' ? `Console.WriteLine(${expr} ? "true" : "false");` : L === 'java' ? `System.out.println(${expr} ? "true" : "false");` : `cout << (${expr} ? "true" : "false") << endl;`;
      if (t === 'double') return L === 'py' ? `print(f"{${expr}:.3f}")` : L === 'cs' ? `Console.WriteLine((${expr}).ToString("F3"));` : L === 'java' ? `System.out.println(String.format("%.3f", ${expr}));` : `cout << fixed << setprecision(3) << ${expr} << endl;`;
      return L === 'py' ? `print(${expr})` : L === 'cs' ? `Console.WriteLine(${expr});` : L === 'java' ? `System.out.println(${expr});` : `cout << ${expr} << endl;`;
    };
    const fnName = N.fn(fname);
    cases.forEach((c, k) => {
      const vars = f.params.map((p, i) => ({ n: `a${k}_${i}`, t: p.t, v: c.args[i] }));
      vars.forEach(x => {
        const v = lit(x.v, x.t, L);
        if (L === 'py') out.push(`${x.n} = ${v}`);
        else if (L === 'cpp') out.push(`${em.type(x.t)} ${x.n} = ${v};`);
        else out.push(`${em.type(x.t)} ${x.n} = ${v};`);
      });
      const callE = `${fnName}(${vars.map(x => x.n).join(', ')})`;
      let showE, showT;
      if (c.show === undefined || c.show === 'ret') { showE = callE; showT = f.ret; }
      else { out.push(callE + (L === 'py' ? '' : ';')); showE = vars[c.show].n; showT = vars[c.show].t; }
      if (!showT) { out.push(callE + (L === 'py' ? '' : ';')); out.push(L === 'py' ? 'print("ok")' : L === 'cs' ? 'Console.WriteLine("ok");' : L === 'java' ? 'System.out.println("ok");' : 'cout << "ok" << endl;'); return; }
      const s = shower(showE, showT);
      if (s.arr) {
        const r = `r${k}`;
        if (L === 'py') { out.push(`${r} = ${showE}`); out.push(dimsOf(showT) === 2 ? `print(" | ".join(" ".join(${showElPy(elemOf(elemOf(showT)), 'x')} for x in w) for w in ${r}))` : `print(" ".join(${showElPy(elemOf(showT), 'x')} for x in ${r}))`); }
        else {
          const dt = em.type(showT); const cell = (L === 'cs' && dimsOf(showT) === 2) ? `${r}[i, j]` : `${r}[i][j]`;
          out.push(L === 'cpp' ? `${dt} ${r} = ${showE};` : `${dt} ${r} = ${showE};`);
          const len1 = L === 'py' ? '' : L === 'cs' ? (dimsOf(showT) === 2 ? `${r}.GetLength(0)` : `${r}.Length`) : L === 'java' ? `${r}.length` : `(int)${r}.size()`;
          const len2 = L === 'cs' ? `${r}.GetLength(1)` : L === 'java' ? `${r}[i].length` : `(int)${r}[i].size()`;
          const el = dimsOf(showT) === 2 ? elemOf(elemOf(showT)) : elemOf(showT);
          const sv = x => (el === 'bool' ? `(${x} ? "true" : "false")` : el === 'double' ? (L === 'cs' ? `${x}.ToString("F3")` : L === 'java' ? `String.format("%.3f", ${x})` : null) : x);
          const W = L === 'cs' ? 'Console.Write' : L === 'java' ? 'System.out.print' : null;
          if (dimsOf(showT) === 2) {
            if (L === 'cpp') out.push(`for (int i = 0; i < ${len1}; i++) { if (i) cout << " | "; for (int j = 0; j < ${len2}; j++) { if (j) cout << " "; cout << ${el === 'double' ? 'fixed << setprecision(3) << ' : ''}${sv(cell)}; } }`, 'cout << endl;');
            else out.push(`for (int i = 0; i < ${len1}; i++) { if (i > 0) ${W}(" | "); for (int j = 0; j < ${len2}; j++) { if (j > 0) ${W}(" "); ${W}(${sv(cell)}); } }`, L === 'cs' ? 'Console.WriteLine();' : 'System.out.println();');
          } else {
            if (L === 'cpp') out.push(`for (int i = 0; i < ${len1}; i++) { if (i) cout << " "; cout << ${el === 'double' ? 'fixed << setprecision(3) << ' : ''}${sv(`${r}[i]`)}; }`, 'cout << endl;');
            else out.push(`for (int i = 0; i < ${len1}; i++) { if (i > 0) ${W}(" "); ${W}(${sv(`${r}[i]`)}); }`, L === 'cs' ? 'Console.WriteLine();' : 'System.out.println();');
          }
        }
      } else out.push(s);
    });
    return out;
  };
  const showElPy = (t, x) => (t === 'bool' ? `("true" if ${x} else "false")` : t === 'double' ? `f"{${x}:.3f}"` : `str(${x})`);
  // złożenie pliku do sprawdzenia: prefiks + kod ucznia (funkcje) + harness; zwraca też przesunięcie linii
  KA.checkFile = function (prog, fname, cases, L, studentCode) {
    const H = KA.harness(prog, fname, cases, L);
    const ind = s => s.split('\n').map(l => (l ? '    ' + l : l)).join('\n');
    let pre, post;
    if (L === 'py') { pre = 'import math\n'; post = '\n\n' + H.join('\n') + '\n'; return { code: pre + studentCode + post, off: 1, file: 'main.py' }; }
    if (L === 'cs') { pre = 'using System;\nclass Program\n{\n'; post = '\n    static void Main()\n    {\n' + H.map(l => '        ' + l).join('\n') + '\n    }\n}\n'; return { code: pre + ind(studentCode) + post, off: 3, file: 'Program.cs' }; }
    if (L === 'java') { pre = 'import java.util.*;\npublic class Main {\n'; post = '\n    public static void main(String[] args) {\n' + H.map(l => '        ' + l).join('\n') + '\n    }\n}\n'; return { code: pre + ind(studentCode) + post, off: 2, file: 'Main.java' }; }
    pre = '#include <iostream>\n#include <vector>\n#include <string>\n#include <cmath>\n#include <iomanip>\n#include <algorithm>\n#include <cctype>\nusing namespace std;\n';
    post = '\n\nint main() {\n' + H.map(l => '    ' + l).join('\n') + '\n    return 0;\n}\n';
    return { code: pre + studentCode + post, off: 8, file: 'main.cpp' };
  };
  // oczekiwane wyjście harnessu liczone interpreterem KA
  KA.expectOut = function (prog, fname, cases) {
    const f = prog.F[fname]; const lines = [];
    for (const c of cases) {
      const r = KA.callFn(prog, fname, c.args);
      if (r.err) throw new Error(`expectOut ${fname}(${JSON.stringify(c.args)}): ${r.err}`);
      if (r.out) lines.push(...r.out.replace(/\n$/, '').split('\n'));
      if (c.show === undefined || c.show === 'ret') lines.push(f.ret ? showVal(r.v, f.ret) : 'ok');
      else lines.push(showVal(r.args[c.show], f.params[c.show].t));
    }
    return lines.join('\n') + '\n';
  };
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.KA;
