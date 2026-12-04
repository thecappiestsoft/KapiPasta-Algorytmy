/* ===== KapiAlgo (KA): jeden opis algorytmu -> C++, C#, Java, Python, pseudokod, lista kroków, schemat blokowy =====
   Ten plik: lekser, parser, sprawdzanie typów i interpreter (ze śladem wykonania do animacji).
   Działa w przeglądarce (window.KA) i w Node (require) – tools/build.js używa dokładnie tego samego kodu.

   Składnia (wcięcia jak w Pythonie, typy jak w C#):
     func nwd(a: int, b: int) -> int        # funkcja (bez "-> typ" = procedura)
         while b != 0
             r: int = a % b                   # deklaracja z typem
             a = b
             b = r
         return a
     main                                     # program główny
         n: int = read_int()
         t: int[] = [5, 3, 8]                 # tablica (literał tylko w deklaracji)
         w: int[] = new int[n]                # nowa tablica zer;  new int[r][c] – dwuwymiarowa
         for i from 0 to n - 1                # pętla licząca (włącznie);  downto;  step 2
             ...
         if x > 0 ... elif ... else ...
         do ... while warunek                 # pętla z warunkiem na końcu
         print(a, b)                          # wypisz (spacja między argumentami, nowa linia);  write(...) – bez nowej linii
   Typy: int, long, double, bool, char, string, T[], T[][].  Operatory: + - * / % == != < <= > >= and or not.
   Wbudowane: len abs sqrt min max double int long ord chr str to_int upper lower is_digit is_letter is_upper
              is_lower substr read_int read_long read_double read_line fmt(x, cyfry) – fmt tylko w print/write.
   Znaczniki zadań: __{wyrażenie}__ – luka; linia zaczynająca się od "~" – usuwana w kodzie startowym ucznia. */
(function (G) {
  'use strict';
  const KA = G.KA || (G.KA = {});

  class KAError extends Error { constructor(msg, line) { super(msg + (line ? ` (KA line ${line})` : '')); this.kaLine = line; } }
  KA.KAError = KAError;

  /* ---------------- lekser ---------------- */
  const KW = new Set(['func', 'main', 'if', 'elif', 'else', 'while', 'do', 'for', 'from', 'to', 'downto', 'step', 'return', 'break', 'continue', 'and', 'or', 'not', 'true', 'false', 'new', 'print', 'write']);
  const TYPES = new Set(['int', 'long', 'double', 'bool', 'char', 'string']);
  function lexLine(s, ln) {
    const out = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === ' ' || c === '\t') { i++; continue; }
      if (c === '#') { out.push({ k: 'comment', v: s.slice(i + 1).trim(), ln }); break; }
      if (s.startsWith('__{', i)) { out.push({ k: 'op', v: '__{', ln }); i += 3; continue; }
      if (s.startsWith('}__', i)) { out.push({ k: 'op', v: '}__', ln }); i += 3; continue; }
      if (/[0-9]/.test(c)) { let j = i; while (j < s.length && /[0-9]/.test(s[j])) j++; let dbl = false; if (s[j] === '.' && /[0-9]/.test(s[j + 1] || '')) { dbl = true; j++; while (j < s.length && /[0-9]/.test(s[j])) j++; } out.push({ k: 'num', v: s.slice(i, j), dbl, ln }); i = j; continue; }
      if (/[A-Za-z_]/.test(c)) { let j = i; while (j < s.length && /[A-Za-z0-9_]/.test(s[j])) j++; const w = s.slice(i, j); out.push({ k: KW.has(w) ? 'kw' : 'id', v: w, ln }); i = j; continue; }
      if (c === '"') { let j = i + 1, v = ''; while (j < s.length && s[j] !== '"') { if (s[j] === '\\') { const e = s[j + 1]; v += e === 'n' ? '\n' : e === 't' ? '\t' : e; j += 2; } else v += s[j++]; } if (j >= s.length) throw new KAError('unterminated string', ln); out.push({ k: 'str', v, ln }); i = j + 1; continue; }
      if (c === "'") { let v = s[i + 1], j = i + 2; if (v === '\\') { const e = s[i + 2]; v = e === 'n' ? '\n' : e === 't' ? '\t' : e; j = i + 3; } if (s[j] !== "'") throw new KAError('bad char literal', ln); out.push({ k: 'chr', v, ln }); i = j + 1; continue; }
      const two = s.slice(i, i + 2);
      if (['==', '!=', '<=', '>=', '->', '+=', '-=', '*=', '/=', '%='].includes(two)) { out.push({ k: 'op', v: two, ln }); i += 2; continue; }
      if ('+-*/%<>=()[],:.'.includes(c)) { out.push({ k: 'op', v: c, ln }); i++; continue; }
      throw new KAError(`unexpected character '${c}'`, ln);
    }
    return out;
  }

  /* ---------------- parser ---------------- */
  let SID = 0;
  function parse(src) {
    SID = 0;
    const raw = String(src).replace(/\r/g, '').split('\n');
    const lines = [];
    raw.forEach((t, i) => {
      if (!t.trim()) return;
      let todo = false; let body = t;
      const m = /^(\s*)~\s?(.*)$/.exec(t); if (m) { todo = true; body = m[1] + m[2]; }
      const ind = /^ */.exec(body)[0].length;
      lines.push({ ind, toks: lexLine(body, i + 1), ln: i + 1, todo });
    });
    let p = 0;
    const prog = { funcs: [], main: null, src };
    function block(ind) {
      const out = [];
      while (p < lines.length && lines[p].ind >= ind) {
        if (lines[p].ind > ind) throw new KAError('unexpected indent', lines[p].ln);
        out.push(stmt(ind));
      }
      return out;
    }
    function childBlock(ind, ln) {
      if (p >= lines.length || lines[p].ind <= ind) throw new KAError('expected an indented block', ln);
      return block(lines[p].ind);
    }
    function stmt(ind) {
      const L = lines[p++]; const T = L.toks; let q = 0;
      const peek = () => T[q], next = () => T[q++];
      const is = (k, v) => T[q] && T[q].k === k && (v === undefined || T[q].v === v);
      const expect = (k, v) => { if (!is(k, v)) throw new KAError(`expected ${v || k}${T[q] ? ' but got ' + T[q].v : ''}`, L.ln); return T[q++]; };
      const end = () => { let c = null; if (is('comment')) c = next().v; if (q < T.length) throw new KAError('unexpected ' + T[q].v, L.ln); return c; };
      const S = (o) => Object.assign(o, { id: 's' + (++SID), ln: L.ln, todo: L.todo });
      // ---- wyrażenia (z pierwszeństwem) ----
      function expr() { return orE(); }
      function orE() { let l = andE(); while (is('kw', 'or')) { next(); l = { k: 'bin', op: 'or', l, r: andE() }; } return l; }
      function andE() { let l = notE(); while (is('kw', 'and')) { next(); l = { k: 'bin', op: 'and', l, r: notE() }; } return l; }
      function notE() { if (is('kw', 'not')) { next(); return { k: 'un', op: 'not', e: notE() }; } return cmpE(); }
      function cmpE() { const l = addE(); if (T[q] && T[q].k === 'op' && ['==', '!=', '<', '<=', '>', '>='].includes(T[q].v)) { const op = next().v; return { k: 'bin', op, l, r: addE() }; } return l; }
      function addE() { let l = mulE(); while (T[q] && T[q].k === 'op' && (T[q].v === '+' || T[q].v === '-')) { const op = next().v; l = { k: 'bin', op, l, r: mulE() }; } return l; }
      function mulE() { let l = unE(); while (T[q] && T[q].k === 'op' && '*/%'.includes(T[q].v) && T[q].v.length === 1) { const op = next().v; l = { k: 'bin', op, l, r: unE() }; } return l; }
      function unE() { if (is('op', '-')) { next(); const e = unE(); if (e.k === 'num') return Object.assign({}, e, { v: '-' + e.v }); return { k: 'un', op: '-', e }; } return post(); }
      function post() {
        let e = prim();
        for (;;) {
          if (is('op', '[')) { next(); const i = expr(); expect('op', ']'); e = { k: 'idx', o: e, i }; continue; }
          break;
        }
        return e;
      }
      function args() { const a = []; expect('op', '('); if (!is('op', ')')) { a.push(expr()); while (is('op', ',')) { next(); a.push(expr()); } } expect('op', ')'); return a; }
      function type() {
        const t = next(); if (!t || t.k !== 'id' || !TYPES.has(t.v)) throw new KAError('expected a type', L.ln);
        let ty = t.v; while (is('op', '[')) { next(); expect('op', ']'); ty += '[]'; } return ty;
      }
      function prim() {
        const t = peek(); if (!t) throw new KAError('expected an expression', L.ln);
        if (t.k === 'op' && t.v === '__{') { next(); const e = expr(); expect('op', '}__'); return { k: 'blank', e }; }
        if (t.k === 'num') { next(); return { k: 'num', v: t.v, dbl: t.dbl }; }
        if (t.k === 'str') { next(); return { k: 'str', v: t.v }; }
        if (t.k === 'chr') { next(); return { k: 'chr', v: t.v }; }
        if (t.k === 'kw' && (t.v === 'true' || t.v === 'false')) { next(); return { k: 'bool', v: t.v === 'true' }; }
        if (t.k === 'op' && t.v === '(') { next(); const e = expr(); expect('op', ')'); return { k: 'par', e }; }
        if (t.k === 'op' && t.v === '[') { next(); const items = []; if (!is('op', ']')) { items.push(expr()); while (is('op', ',')) { next(); items.push(expr()); } } expect('op', ']'); return { k: 'arr', items }; }
        if (t.k === 'kw' && t.v === 'new') { next(); const bt = next(); if (!bt || !TYPES.has(bt.v)) throw new KAError('expected a type after new', L.ln); const dims = []; while (is('op', '[')) { next(); dims.push(expr()); expect('op', ']'); } if (!dims.length || dims.length > 2) throw new KAError('new needs 1 or 2 sizes', L.ln); return { k: 'new', t: bt.v, dims }; }
        if (t.k === 'id') {
          if (TYPES.has(t.v) && T[q + 1] && T[q + 1].v === '(') { next(); return { k: 'call', f: t.v, a: args() }; } // int(x), double(x), long(x)
          next(); if (is('op', '(')) return { k: 'call', f: t.v, a: args() }; return { k: 'var', n: t.v };
        }
        throw new KAError('unexpected ' + t.v, L.ln);
      }
      // ---- instrukcje ----
      const t0 = peek();
      if (t0.k === 'comment') { next(); return S({ k: 'comment', text: t0.v }); }
      if (t0.k === 'kw') {
        const kw = t0.v;
        if (kw === 'func') {
          if (ind !== 0) throw new KAError('func must be at top level', L.ln);
          next(); const name = expect('id').v; expect('op', '('); const params = [];
          if (!is('op', ')')) { do { if (is('op', ',')) next(); const pn = expect('id').v; expect('op', ':'); params.push({ n: pn, t: type() }); } while (is('op', ',')); }
          expect('op', ')'); let ret = null; if (is('op', '->')) { next(); ret = type(); }
          const c = end(); const body = childBlock(ind, L.ln);
          prog.funcs.push({ name, params, ret, body, ln: L.ln, comment: c, id: 'f_' + name }); return null;
        }
        if (kw === 'main') { next(); end(); prog.main = { name: 'main', params: [], ret: null, body: childBlock(ind, L.ln), ln: L.ln, id: 'f_main' }; return null; }
        if (kw === 'if') {
          next(); const branches = [{ c: expr(), cm: end(), body: childBlock(ind, L.ln) }]; let els = null;
          const st = S({ k: 'if', branches, els });
          while (p < lines.length && lines[p].ind === ind && lines[p].toks[0] && lines[p].toks[0].v === 'elif' && lines[p].toks[0].k === 'kw') {
            const L2 = lines[p++]; const save = [T, q]; // parse elif header with the same helpers
            const sub = parseHeader(L2, 'elif'); branches.push({ c: sub.e, cm: sub.c, body: childBlock(ind, L2.ln), ln: L2.ln });
            void save;
          }
          if (p < lines.length && lines[p].ind === ind && lines[p].toks[0] && lines[p].toks[0].k === 'kw' && lines[p].toks[0].v === 'else') { const L3 = lines[p++]; if (L3.toks.length > 1 && L3.toks[1].k !== 'comment') throw new KAError('else takes no condition (use elif)', L3.ln); st.els = childBlock(ind, L3.ln); st.elsLn = L3.ln; }
          return st;
        }
        if (kw === 'while') { next(); const c = expr(); const cm = end(); return S({ k: 'while', c, cm, body: childBlock(ind, L.ln) }); }
        if (kw === 'do') {
          next(); const cm = end(); const st = S({ k: 'do', cm, body: childBlock(ind, L.ln) });
          if (!(p < lines.length && lines[p].ind === ind && lines[p].toks[0] && lines[p].toks[0].v === 'while')) throw new KAError('do block must end with "while condition"', L.ln);
          const L2 = lines[p++]; const h = parseHeader(L2, 'while'); st.c = h.e; st.cLn = L2.ln; return st;
        }
        if (kw === 'for') {
          next(); const v = expect('id').v; expect('kw', 'from'); const a = expr(); let down = false;
          if (is('kw', 'downto')) { next(); down = true; } else expect('kw', 'to');
          const b = expr(); let step = null; if (is('kw', 'step')) { next(); step = expr(); }
          const cm = end(); return S({ k: 'for', v, a, b, down, step, cm, body: childBlock(ind, L.ln) });
        }
        if (kw === 'return') { next(); const e = (q < T.length && !is('comment')) ? expr() : null; const cm = end(); return S({ k: 'ret', e, cm }); }
        if (kw === 'break') { next(); const cm = end(); return S({ k: 'brk', cm }); }
        if (kw === 'continue') { next(); const cm = end(); return S({ k: 'cont', cm }); }
        if (kw === 'print' || kw === 'write') { next(); const a = args(); const cm = end(); return S({ k: 'print', nl: kw === 'print', a, cm }); }
        throw new KAError('unexpected ' + kw, L.ln);
      }
      if (t0.k === 'id') {
        // deklaracja  n: typ (= wyrażenie)
        if (T[1] && T[1].k === 'op' && T[1].v === ':') {
          const n = next().v; next(); const ty = type(); let init = null;
          if (is('op', '=')) { next(); init = expr(); }
          const cm = end(); return S({ k: 'decl', n, t: ty, init, cm });
        }
        const target = expr();
        if (T[q] && T[q].k === 'op' && ['=', '+=', '-=', '*=', '/=', '%='].includes(T[q].v)) {
          const op = next().v; const e = expr(); const cm = end();
          if (target.k !== 'var' && target.k !== 'idx') throw new KAError('cannot assign to this', L.ln);
          return S({ k: 'set', target, op, e, cm });
        }
        if (target.k !== 'call') throw new KAError('expression statement must be a call', L.ln);
        const cm = end(); return S({ k: 'call', e: target, cm });
      }
      throw new KAError('unexpected ' + t0.v, L.ln);
      function parseHeader(L2, kw) {
        // nagłówek elif/while (po do) – osobna linia, te same reguły wyrażeń
        const saveT = T; void saveT;
        const sub = { toks: L2.toks, ln: L2.ln };
        const res = parseExprLine(sub, kw); return res;
      }
    }
    function parseExprLine(L2, kw) {
      // pomocniczy mini-parser: "elif EXPR" / "while EXPR"
      lines.splice(p, 0, { ind: -1, toks: [{ k: 'id', v: '__h' }, { k: 'op', v: '=' }].concat(L2.toks.slice(1)), ln: L2.ln, todo: false });
      const st = stmt(-1); // set __h = EXPR
      if (L2.toks[0].v !== kw) throw new KAError('expected ' + kw, L2.ln);
      SID--; return { e: st.e, c: st.cm };
    }
    while (p < lines.length) { if (lines[p].ind !== 0) throw new KAError('unexpected indent', lines[p].ln); const s = stmt(0); if (s) throw new KAError('statements must be inside main or func', s.ln); }
    if (!prog.main) prog.main = { name: 'main', params: [], ret: null, body: [], ln: 0, id: 'f_main', empty: true };
    return prog;
  }
  KA.parse = parse;

  /* ---------------- typy ---------------- */
  const isArr = t => /\[\]$/.test(t), elemOf = t => t.slice(0, -2), dimsOf = t => (t.match(/\[\]/g) || []).length;
  const isNum = t => t === 'int' || t === 'long' || t === 'double';
  const isIntegral = t => t === 'int' || t === 'long';
  KA.types = { isArr, elemOf, dimsOf, isNum };
  // nazwy, których nie wolno używać (słowa kluczowe / wbudowane w którymkolwiek z 4 języków)
  const RESERVED = new Set(('abstract and as assert auto bool boolean break byte case catch char checked class const continue decimal def default del delegate do double elif else enum event except explicit extern false final finally fixed float for foreach from global goto if implicit import in int interface internal is lambda len lock long main namespace native new None nonlocal not null object operator or out override package params pass print private protected public raise range readonly ref return sbyte sealed short signed sizeof stackalloc static string struct super switch synchronized template this throw throws transient True False true try typedef typeid typename typeof uint ulong unchecked union unsafe unsigned ushort using var virtual void volatile while with yield ' +
    'input str list dict set map filter sum min max abs sqrt pow round id type next iter swap sort args sc Main Math System String Console cin cout endl std vector Scanner count std ord chr upper lower substr fmt').split(' '));
  KA.RESERVED = RESERVED;
  const BUILTINS = {
    len: 1, abs: 1, sqrt: 1, min: 2, max: 2, double: 1, int: 1, long: 1, ord: 1, chr: 1, str: 1, to_int: 1, upper: 1, lower: 1,
    is_digit: 1, is_letter: 1, is_upper: 1, is_lower: 1, substr: 3, read_int: 0, read_long: 0, read_double: 0, read_line: 0, fmt: 2,
  };
  KA.BUILTINS = BUILTINS;
  function check(prog, opts = {}) {
    const F = {}; for (const f of prog.funcs) { if (F[f.name] || BUILTINS[f.name] !== undefined) throw new KAError('duplicate or builtin function name ' + f.name, f.ln); if (RESERVED.has(f.name)) throw new KAError('reserved name ' + f.name, f.ln); F[f.name] = f; }
    prog.F = F; const reads = new Set();
    const fns = prog.funcs.concat(prog.main ? [prog.main] : []);
    for (const fn of fns) {
      const scopes = [new Map()];
      for (const pa of fn.params) { if (RESERVED.has(pa.n)) throw new KAError('reserved name ' + pa.n, fn.ln); scopes[0].set(pa.n, pa.t); }
      const look = (n, ln) => { for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].has(n)) return scopes[i].get(n); throw new KAError('unknown variable ' + n, ln); };
      const declare = (n, t, ln) => { if (RESERVED.has(n) || F[n]) throw new KAError('reserved name ' + n, ln); for (const s of scopes) if (s.has(n)) throw new KAError('variable already declared: ' + n, ln); scopes[scopes.length - 1].set(n, t); };
      let loops = 0;
      const ty = (e, ln, ctx) => { const t = tyE(e, ln, ctx); e.ty = t; return t; };
      function tyE(e, ln, ctx) {
        switch (e.k) {
          case 'num': return e.dbl ? 'double' : 'int';
          case 'str': return 'string';
          case 'chr': return 'char';
          case 'bool': return 'bool';
          case 'par': return ty(e.e, ln, ctx);
          case 'blank': return ty(e.e, ln, ctx);
          case 'var': return look(e.n, ln);
          case 'idx': { const o = ty(e.o, ln); const i = ty(e.i, ln); if (i !== 'int') throw new KAError('index must be int', ln); if (o === 'string') return 'char'; if (!isArr(o)) throw new KAError('indexing a non-array', ln); return elemOf(o); }
          case 'arr': throw new KAError('array literal only allowed in a declaration', ln);
          case 'new': e.dims.forEach(d => { if (ty(d, ln) !== 'int') throw new KAError('array size must be int', ln); }); return e.t + '[]'.repeat(e.dims.length);
          case 'un': { const t = ty(e.e, ln); if (e.op === 'not') { if (t !== 'bool') throw new KAError('not needs bool', ln); return 'bool'; } if (!isNum(t)) throw new KAError('unary - needs a number', ln); return t; }
          case 'bin': {
            const a = ty(e.l, ln), b = ty(e.r, ln), op = e.op;
            if (op === 'and' || op === 'or') { if (a !== 'bool' || b !== 'bool') throw new KAError(op + ' needs bool', ln); return 'bool'; }
            if (['==', '!='].includes(op)) { if (!(a === b || (isNum(a) && isNum(b)))) throw new KAError(`cannot compare ${a} with ${b}`, ln); if (isArr(a)) throw new KAError('cannot compare arrays', ln); return 'bool'; }
            if (['<', '<=', '>', '>='].includes(op)) { if (!((isNum(a) && isNum(b)) || (a === 'char' && b === 'char'))) throw new KAError(`cannot order ${a} and ${b}`, ln); return 'bool'; }
            if (op === '+' && (a === 'string' || b === 'string')) { if (!['string', 'char'].includes(a) || !['string', 'char'].includes(b)) throw new KAError('string + needs string/char (use str())', ln); return 'string'; }
            if (!isNum(a) || !isNum(b)) throw new KAError(`operator ${op} needs numbers (got ${a}, ${b}; use ord() for char)`, ln);
            if (op === '%' && (!isIntegral(a) || !isIntegral(b))) throw new KAError('% needs integers', ln);
            return a === 'double' || b === 'double' ? 'double' : (a === 'long' || b === 'long') ? 'long' : 'int';
          }
          case 'call': {
            const f = e.f, A = e.a;
            if (BUILTINS[f] !== undefined) {
              if (A.length !== BUILTINS[f]) throw new KAError(`${f} takes ${BUILTINS[f]} argument(s)`, ln);
              const at = A.map(x => ty(x, ln));
              const need = (i, ok, what) => { if (!ok(at[i])) throw new KAError(`${f}: argument ${i + 1} must be ${what}`, ln); };
              switch (f) {
                case 'len': need(0, t => t === 'string' || isArr(t), 'string or array'); return 'int';
                case 'abs': need(0, isNum, 'a number'); return at[0];
                case 'sqrt': need(0, isNum, 'a number'); return 'double';
                case 'min': case 'max': need(0, isNum, 'a number'); need(1, isNum, 'a number'); if (at[0] !== at[1]) throw new KAError(f + ' needs two values of the same type', ln); return at[0];
                case 'double': need(0, isNum, 'a number'); return 'double';
                case 'int': need(0, isNum, 'a number'); return 'int';
                case 'long': need(0, isNum, 'a number'); return 'long';
                case 'ord': need(0, t => t === 'char', 'char'); return 'int';
                case 'chr': need(0, t => t === 'int', 'int'); return 'char';
                case 'str': need(0, t => isIntegral(t) || t === 'char', 'int/long/char'); return 'string';
                case 'to_int': need(0, t => t === 'string', 'string'); return 'int';
                case 'upper': case 'lower': need(0, t => t === 'char', 'char'); return 'char';
                case 'is_digit': case 'is_letter': case 'is_upper': case 'is_lower': need(0, t => t === 'char', 'char'); return 'bool';
                case 'substr': need(0, t => t === 'string', 'string'); need(1, t => t === 'int', 'int'); need(2, t => t === 'int', 'int'); return 'string';
                case 'read_int': reads.add('int'); if (ctx !== 'read') throw new KAError('read_int() only as the whole value of a declaration/assignment', ln); return 'int';
                case 'read_long': reads.add('int'); if (ctx !== 'read') throw new KAError('read_long() only as the whole value of a declaration/assignment', ln); return 'long';
                case 'read_double': reads.add('int'); if (ctx !== 'read') throw new KAError('read_double() only as the whole value', ln); return 'double';
                case 'read_line': reads.add('line'); if (ctx !== 'read') throw new KAError('read_line() only as the whole value', ln); return 'string';
                case 'fmt': if (ctx !== 'print') throw new KAError('fmt() only directly inside print/write', ln); need(0, isNum, 'a number'); if (A[1].k !== 'num') throw new KAError('fmt digits must be a literal', ln); return 'string';
              }
            }
            const fn2 = F[f]; if (!fn2) throw new KAError('unknown function ' + f, ln);
            if (A.length !== fn2.params.length) throw new KAError(`${f} takes ${fn2.params.length} argument(s)`, ln);
            A.forEach((x, i) => { const t = ty(x, ln); if (!assignable(fn2.params[i].t, t)) throw new KAError(`${f}: argument ${i + 1} is ${t}, expected ${fn2.params[i].t}`, ln); });
            if (ctx === 'stmt') return fn2.ret || 'void';
            if (!fn2.ret) throw new KAError(f + ' returns nothing', ln);
            return fn2.ret;
          }
        }
        throw new KAError('bad expression ' + e.k, ln);
      }
      const assignable = (to, from) => to === from || (to === 'double' && (from === 'int' || from === 'long')) || (to === 'long' && from === 'int');
      const isRead = e => e && e.k === 'call' && /^read_/.test(e.f);
      function blk(B) { scopes.push(new Map()); B.forEach(st); scopes.pop(); }
      function st(s) {
        const ln = s.ln;
        switch (s.k) {
          case 'comment': return;
          case 'decl': {
            if (s.init) {
              if (s.init.k === 'arr') {
                if (!isArr(s.t)) throw new KAError('array literal for a non-array', ln);
                const el = elemOf(s.t);
                s.init.items.forEach(it => { if (it.k === 'arr') { if (!isArr(el)) throw new KAError('nested literal', ln); it.ty = el; it.items.forEach(x => { const t = ty(x, ln); if (!assignable(elemOf(el), t)) throw new KAError('bad element type', ln); }); } else { const t = ty(it, ln); if (!assignable(el, t)) throw new KAError(`element ${t} in ${s.t}`, ln); } });
                s.init.ty = s.t;
              } else {
                const t = ty(s.init, ln, isRead(s.init) ? 'read' : undefined);
                if (!assignable(s.t, t)) throw new KAError(`cannot assign ${t} to ${s.t} ${s.n}`, ln);
                if (isArr(s.t) && !['new', 'call'].includes(s.init.k)) throw new KAError('array variable needs new/literal/function result (no aliasing)', ln);
              }
            }
            declare(s.n, s.t, ln); return;
          }
          case 'set': {
            const tt = ty(s.target, ln); if (s.target.k === 'idx' && ty(s.target.o, ln) === 'string') throw new KAError('strings are immutable – cannot assign s[i]', ln);
            if (isArr(tt)) throw new KAError('cannot assign arrays (aliasing differs between languages)', ln);
            const t = ty(s.e, ln, isRead(s.e) ? 'read' : undefined);
            if (s.op === '=') { if (!assignable(tt, t)) throw new KAError(`cannot assign ${t} to ${tt}`, ln); }
            else { if (tt === 'string' && s.op === '+=' && ['string', 'char'].includes(t)) return; if (!isNum(tt) || !isNum(t) || !assignable(tt, t)) throw new KAError(`bad ${s.op} for ${tt}`, ln); if (s.op === '%=' && !isIntegral(tt)) throw new KAError('%= needs integers', ln); }
            return;
          }
          case 'if': s.branches.forEach(b => { if (ty(b.c, ln) !== 'bool') throw new KAError('condition must be bool', ln); blk(b.body); }); if (s.els) blk(s.els); return;
          case 'while': if (ty(s.c, ln) !== 'bool') throw new KAError('condition must be bool', ln); loops++; blk(s.body); loops--; return;
          case 'do': loops++; blk(s.body); loops--; if (ty(s.c, s.cLn) !== 'bool') throw new KAError('condition must be bool', s.cLn); return;
          case 'for': {
            if (ty(s.a, ln) !== 'int' || ty(s.b, ln) !== 'int' || (s.step && ty(s.step, ln) !== 'int')) throw new KAError('for bounds must be int', ln);
            scopes.push(new Map()); declare(s.v, 'int', ln); loops++; blk(s.body); loops--; scopes.pop(); return;
          }
          case 'ret': if (fn.name === 'main') { if (s.e) throw new KAError('main returns nothing', ln); return; } if (!fn.ret) { if (s.e) throw new KAError('procedure returns no value', ln); return; } if (!s.e) throw new KAError('missing return value', ln); { const t = ty(s.e, ln); if (!assignable(fn.ret, t)) throw new KAError(`return ${t}, expected ${fn.ret}`, ln); } return;
          case 'brk': case 'cont': if (!loops) throw new KAError('break/continue outside a loop', ln); return;
          case 'print': s.a.forEach(x => { const t = ty(x, ln, 'print'); if (t === 'double') throw new KAError('print a double with fmt(x, digits) (languages format doubles differently)', ln); if (t === 'bool') throw new KAError('do not print bool directly (languages print it differently)', ln); if (isArr(t)) throw new KAError('cannot print an array', ln); }); return;
          case 'call': ty(s.e, ln, 'stmt'); return;
        }
        throw new KAError('bad statement ' + s.k, ln);
      }
      blk(fn.body);
      if (fn.ret && !opts.lenient && !returnsAlways(fn.body)) throw new KAError(`function ${fn.name} may end without return`, fn.ln);
    }
    if (reads.has('int') && reads.has('line')) prog.mixedReads = true;
    return prog;
  }
  function returnsAlways(B) {
    for (const s of B) {
      if (s.k === 'ret') return true;
      if (s.k === 'if' && s.els && s.branches.every(b => returnsAlways(b.body)) && returnsAlways(s.els)) return true;
    }
    return false;
  }
  KA.check = check;
  KA.compile = (src, opts) => check(parse(src), opts);
  KA.returnsAlways = returnsAlways;

  /* ---------------- przechodzenie po drzewie ---------------- */
  function walk(B, f) { for (const s of B) { f(s); if (s.branches) s.branches.forEach(b => walk(b.body, f)); if (s.els) walk(s.els, f); if (s.body) walk(s.body, f); } }
  KA.walk = walk;
  function walkE(e, f) { if (!e || typeof e !== 'object') return; f(e); ['l', 'r', 'e', 'o', 'i'].forEach(k => { if (e[k] && typeof e[k] === 'object') walkE(e[k], f); }); (e.a || []).forEach(x => walkE(x, f)); (e.items || []).forEach(x => walkE(x, f)); (e.dims || []).forEach(x => walkE(x, f)); }
  KA.walkE = walkE;
  KA.stmtExprs = s => [s.init, s.e, s.c, s.a && !Array.isArray(s.a) ? s.a : null, s.b, s.step, s.target].concat(Array.isArray(s.a) ? s.a : []).concat((s.branches || []).map(b => b.c)).filter(Boolean);

  /* ---------------- interpreter ---------------- */
  class RunErr extends Error { constructor(kind, msg, node) { super(msg); this.kind = kind; this.node = node; } }
  KA.RunErr = RunErr;
  const BRK = { brk: 1 }, CONT = { cont: 1 };
  class RET { constructor(v) { this.v = v; } }
  function defVal(t) { return t === 'double' || isIntegral(t) ? 0 : t === 'bool' ? false : t === 'char' ? '\0' : t === 'string' ? '' : null; }
  function wrapInt(v, t) { return v; }
  class Interp {
    constructor(prog, opts = {}) {
      this.P = prog; this.stdin = String(opts.stdin || '').replace(/\r/g, '').split('\n'); if (this.stdin[this.stdin.length - 1] === '') this.stdin.pop();
      this.out = ''; this.steps = 0; this.max = opts.maxSteps || 3000000; this.trace = opts.trace ? [] : null; this.maxTrace = opts.maxTrace || 4000;
      this.stack = []; this.depth = 0; this.acc = []; this.echo = opts.echo !== false; this.calls = 0;
    }
    run() {
      try { this.call(this.P.main, [], null); return { out: this.out }; }
      catch (e) { if (e instanceof RunErr) return { out: this.out, err: e.message, kind: e.kind, node: e.node }; throw e; }
    }
    frame() { return this.stack[this.stack.length - 1]; }
    step(node) {
      if (++this.steps > this.max) throw new RunErr('timeout', 'Timeout', node);
      if (this.trace) {
        if (this.trace.length >= this.maxTrace) { this.trace.cut = true; return; }
        const snap = this.stack.map(fr => ({ f: fr.fn.name, vars: fr.scopes.reduce((o, s) => { for (const [k, v] of s) o[k] = { t: v.t, v: clone(v.v) }; return o; }, {}) }));
        this.trace.push({ n: node, st: snap, out: this.out.length, acc: this.acc.slice(), ret: this.lastRet });
        this.acc = []; this.lastRet = undefined;
      }
    }
    call(fn, args, node) {
      if (++this.depth > 900) throw new RunErr('stack', 'Stack overflow', node);
      this.calls++;
      const fr = { fn, scopes: [new Map()] }; fn.params.forEach((p, i) => fr.scopes[0].set(p.n, { t: p.t, v: args[i] }));
      this.stack.push(fr);
      try {
        this.step(fn.id + ':start');
        const r = this.block(fn.body);
        if (r instanceof RET) { this.depth--; this.stack.pop(); return r.v; }
        this.step(fn.id + ':end');
        this.depth--; this.stack.pop(); return undefined;
      } catch (e) { if (e instanceof RangeError) throw new RunErr('stack', 'Stack overflow', node); if (!(e instanceof RunErr)) { this.depth--; this.stack.pop(); } throw e; }
    }
    lookup(n) { const fr = this.frame(); for (let i = fr.scopes.length - 1; i >= 0; i--) if (fr.scopes[i].has(n)) return fr.scopes[i].get(n); throw new RunErr('internal', 'unknown ' + n); }
    block(B) {
      const fr = this.frame(); fr.scopes.push(new Map());
      try { for (const s of B) { const r = this.stmt(s); if (r) return r; } return null; }
      finally { fr.scopes.pop(); }
    }
    readLine(node) { if (!this.stdin.length) throw new RunErr('eof', 'EOF when reading input', node); const l = this.stdin.shift(); if (this.echo) this.out += l + '\n'; return l; }
    readVal(e, node) {
      const l = this.readLine(node);
      if (e.f === 'read_line') return l;
      const v = e.f === 'read_double' ? parseFloat(l) : parseInt(l.trim(), 10);
      if (Number.isNaN(v) || (e.f !== 'read_double' && !/^\s*-?\d+\s*$/.test(l))) throw new RunErr('format', 'Input string was not in a correct format', node);
      return v;
    }
    stmt(s) {
      switch (s.k) {
        case 'comment': return null;
        case 'decl': {
          this.step(s.id);
          let v;
          if (!s.init) v = defVal(s.t);
          else if (s.init.k === 'arr') v = this.lit(s.init);
          else if (s.init.k === 'call' && /^read_/.test(s.init.f)) v = this.readVal(s.init, s.id);
          else v = this.ev(s.init, s.id);
          if (s.t === 'double' && typeof v === 'number') v = +v;
          this.frame().scopes[this.frame().scopes.length - 1].set(s.n, { t: s.t, v });
          return null;
        }
        case 'set': {
          this.step(s.id);
          let v = (s.e.k === 'call' && /^read_/.test(s.e.f)) ? this.readVal(s.e, s.id) : this.ev(s.e, s.id);
          const tt = s.target.ty;
          if (s.op !== '=') { const cur = this.ev(s.target, s.id, true); v = this.arith(s.op[0], cur, v, tt, s.e.ty === 'double' || tt === 'double' ? 'double' : tt, s.id); }
          this.store(s.target, v, s.id); return null;
        }
        case 'if': {
          for (let k = 0; k < s.branches.length; k++) {
            const b = s.branches[k]; this.step(k ? s.id + ':' + k : s.id);
            if (this.ev(b.c, s.id)) return this.block(b.body);
          }
          if (s.els) return this.block(s.els);
          return null;
        }
        case 'while': {
          for (;;) { this.step(s.id); if (!this.ev(s.c, s.id)) return null; const r = this.block(s.body); if (r === BRK) return null; if (r instanceof RET) return r; }
        }
        case 'do': {
          this.step(s.id);
          for (;;) { const r = this.block(s.body); if (r === BRK) return null; if (r instanceof RET) return r; this.step(s.id + ':cond'); if (!this.ev(s.c, s.id)) return null; }
        }
        case 'for': {
          const fr = this.frame(); fr.scopes.push(new Map());
          try {
            this.step(s.id + ':init'); fr.scopes[fr.scopes.length - 1].set(s.v, { t: 'int', v: this.ev(s.a, s.id) });
            const cell = fr.scopes[fr.scopes.length - 1].get(s.v);
            for (;;) {
              this.step(s.id); const b = this.ev(s.b, s.id);
              if (s.down ? !(cell.v >= b) : !(cell.v <= b)) return null;
              const r = this.block(s.body); if (r === BRK) return null; if (r instanceof RET) return r;
              this.step(s.id + ':inc'); const st = s.step ? this.ev(s.step, s.id) : 1; cell.v = s.down ? cell.v - st : cell.v + st;
            }
          } finally { fr.scopes.pop(); }
        }
        case 'ret': { this.step(s.id); const v = s.e ? this.ev(s.e, s.id) : undefined; this.lastRet = v; return new RET(v); }
        case 'brk': this.step(s.id); return BRK;
        case 'cont': this.step(s.id); return CONT;
        case 'print': {
          this.step(s.id);
          this.out += s.a.map(a => this.show(a, s.id)).join(' ') + (s.nl ? '\n' : '');
          return null;
        }
        case 'call': this.step(s.id); this.ev(s.e, s.id); return null;
      }
      throw new RunErr('internal', 'bad stmt ' + s.k);
    }
    show(a, node) {
      if (a.k === 'call' && a.f === 'fmt') { const v = this.ev(a.a[0], node); return Number(v).toFixed(+a.a[1].v); }
      const v = this.ev(a, node); return String(v);
    }
    lit(e) { return e.items.map(it => (it.k === 'arr' ? this.lit(it) : (() => { const v = this.ev(it); return v; })())); }
    store(t, v, node) {
      if (t.k === 'var') { const c = this.lookup(t.n); c.v = c.t === 'double' ? +v : v; return; }
      const arr = this.ev(t.o, node); const i = this.ev(t.i, node);
      if (!Array.isArray(arr)) throw new RunErr('internal', 'not an array');
      if (i < 0 || i >= arr.length) throw new RunErr('index', `Index ${i} out of range (length ${arr.length})`, node);
      arr[i] = v; this.note(t.o, i, true);
    }
    note(o, i, w) { if (!this.trace) return; const path = this.pathOf(o); if (path) this.acc.push({ a: path.n, i: path.i.concat([i]), w }); }
    pathOf(o) { if (o.k === 'var') return { n: o.n, i: [] }; if (o.k === 'idx') { const p = this.pathOf(o.o); if (!p) return null; return { n: p.n, i: p.i.concat([this.ev(o.i, null, true)]) }; } if (o.k === 'par') return this.pathOf(o.e); return null; }
    arith(op, a, b, t, rt, node) {
      switch (op) {
        case '+': if (rt === 'string' || typeof a === 'string' || typeof b === 'string') return String(a) + String(b); return a + b;
        case '-': return a - b;
        case '*': { const r = a * b; return r; }
        case '/': if (rt === 'double') return a / b; if (b === 0) throw new RunErr('div0', 'Attempted to divide by zero', node); return Math.trunc(a / b);
        case '%': if (b === 0) throw new RunErr('div0', 'Attempted to divide by zero', node); { const r = a % b; return r === 0 ? 0 : r; }
      }
      throw new RunErr('internal', 'op ' + op);
    }
    ev(e, node, quiet) {
      switch (e.k) {
        case 'num': return e.dbl ? parseFloat(e.v) : parseInt(e.v, 10);
        case 'str': case 'chr': case 'bool': return e.v;
        case 'par': case 'blank': return this.ev(e.e, node, quiet);
        case 'var': return this.lookup(e.n).v;
        case 'idx': {
          const o = this.ev(e.o, node, quiet), i = this.ev(e.i, node, quiet);
          if (i < 0 || i >= o.length) throw new RunErr('index', `Index ${i} out of range (length ${o.length})`, node);
          if (!quiet && Array.isArray(o)) this.note(e.o, i, false);
          return o[i];
        }
        case 'new': { const d = e.dims.map(x => this.ev(x, node, quiet)); if (d.some(x => x < 0)) throw new RunErr('size', 'Negative array size', node); const mk = k => Array.from({ length: d[k] }, () => (k + 1 < d.length ? mk(k + 1) : defVal(e.t))); return mk(0); }
        case 'un': { const v = this.ev(e.e, node, quiet); return e.op === 'not' ? !v : -v; }
        case 'bin': {
          const op = e.op;
          if (op === 'and') return this.ev(e.l, node, quiet) && this.ev(e.r, node, quiet);
          if (op === 'or') return this.ev(e.l, node, quiet) || this.ev(e.r, node, quiet);
          const a = this.ev(e.l, node, quiet), b = this.ev(e.r, node, quiet);
          switch (op) {
            case '==': return a === b; case '!=': return a !== b;
            case '<': return a < b; case '<=': return a <= b; case '>': return a > b; case '>=': return a >= b;
          }
          return this.arith(op, a, b, e.l.ty, e.ty, node);
        }
        case 'call': {
          const A = e.a;
          switch (e.f) {
            case 'len': return this.ev(A[0], node, quiet).length;
            case 'abs': return Math.abs(this.ev(A[0], node, quiet));
            case 'sqrt': return Math.sqrt(this.ev(A[0], node, quiet));
            case 'min': return Math.min(this.ev(A[0], node, quiet), this.ev(A[1], node, quiet));
            case 'max': return Math.max(this.ev(A[0], node, quiet), this.ev(A[1], node, quiet));
            case 'double': return +this.ev(A[0], node, quiet);
            case 'int': case 'long': return Math.trunc(this.ev(A[0], node, quiet));
            case 'ord': return this.ev(A[0], node, quiet).charCodeAt(0);
            case 'chr': return String.fromCharCode(this.ev(A[0], node, quiet));
            case 'str': return String(this.ev(A[0], node, quiet));
            case 'to_int': { const s = this.ev(A[0], node, quiet); if (!/^\s*-?\d+\s*$/.test(s)) throw new RunErr('format', 'Input string was not in a correct format', node); return parseInt(s, 10); }
            case 'upper': return this.ev(A[0], node, quiet).toUpperCase();
            case 'lower': return this.ev(A[0], node, quiet).toLowerCase();
            case 'is_digit': return /^[0-9]$/.test(this.ev(A[0], node, quiet));
            case 'is_letter': return /^[A-Za-z]$/.test(this.ev(A[0], node, quiet));
            case 'is_upper': return /^[A-Z]$/.test(this.ev(A[0], node, quiet));
            case 'is_lower': return /^[a-z]$/.test(this.ev(A[0], node, quiet));
            case 'substr': { const s = this.ev(A[0], node, quiet), a = this.ev(A[1], node, quiet), n = this.ev(A[2], node, quiet); if (a < 0 || n < 0 || a + n > s.length) throw new RunErr('index', 'substring out of range', node); return s.substr(a, n); }
            case 'fmt': return Number(this.ev(A[0], node, quiet)).toFixed(+A[1].v);
          }
          const fn = this.P.F[e.f];
          const args = A.map(x => this.ev(x, node, quiet));
          const r = this.call(fn, args, node);
          if (this.trace) this.step(node + ':back');
          return r;
        }
      }
      throw new RunErr('internal', 'bad expr ' + e.k);
    }
  }
  function clone(v) { return Array.isArray(v) ? v.map(clone) : v; }
  KA.Interp = Interp;
  KA.run = (prog, stdin, opts = {}) => new Interp(prog, Object.assign({ stdin }, opts)).run();
  KA.traceRun = (prog, stdin, opts = {}) => { const I = new Interp(prog, Object.assign({ stdin, trace: true }, opts)); const r = I.run(); r.trace = I.trace; return r; };
  // wywołanie jednej funkcji (sprawdzarka zadań „napisz funkcję”)
  KA.callFn = (prog, name, args) => { const I = new Interp(prog, { echo: false }); try { const a = clone(args); const v = I.call(prog.F[name], a, null); return { v, args: a, out: I.out }; } catch (e) { if (e instanceof RunErr) return { err: e.message, kind: e.kind, out: I.out }; throw e; } };
  KA.clone = clone;
  KA.defVal = defVal;
  void wrapInt;
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.KA;
