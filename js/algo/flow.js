/* ===== KapiAlgo: pseudokod, lista kroków i schemat blokowy (graf + rozmieszczenie) =====
   KA.exprText(e, lg)               – wyrażenie w notacji matematycznej (←, ≠, ≤, mod, div)
   KA.pseudo(prog, lg, opts)        -> { code, map, blanks }   (opts.only = [funkcje], opts.blanks)
   KA.steps(prog, fname, lg)        -> { lines: ['K1: …'], map: { idWęzła: nrLinii } }
   KA.flow(prog, fname, lg)         -> { nodes: [{ id, k, text, x, y, w, h }], edges: [{ pts, label, lab }], w, h, title }
   Rodzaje bloków: start, end, op (prostokąt), io (równoległobok: wczytaj/wypisz), cond (romb), sub (wywołanie),
   ret (zwróć), join (punkt łączenia). Id bloków = id węzłów śladu interpretera, więc animacja podświetla właściwy blok. */
(function (G) {
  'use strict';
  const KA = G.KA;
  const W = {
    pl: { if: 'jeżeli', then: 'to', elif: 'w przeciwnym razie jeżeli', else: 'w przeciwnym razie', while: 'dopóki', do: 'wykonuj', for: 'dla', repeat: 'powtarzaj', ret: 'zwróć', print: 'wypisz', read: 'wczytaj', brk: 'przerwij pętlę', cont: 'przejdź do następnego obrotu pętli', fn: 'funkcja', proc: 'procedura', main: 'program główny', and: 'i', or: 'lub', not: 'nie', yes: 'TAK', no: 'NIE', start: 'START', stop: 'STOP', len: 'długość', newArr: 'nowa tablica', zeros: 'wypełniona zerami', K: 'K', goto: 'przejdź do', ifS: 'Jeżeli', otherwise: 'w przeciwnym razie', readS: 'Wczytaj', printS: 'Wypisz', retS: 'Zwróć', end: 'Zakończ', set: '', call: 'Wywołaj', data: 'Dane', result: 'Wynik' },
    en: { if: 'if', then: 'then', elif: 'else if', else: 'else', while: 'while', do: 'do', for: 'for', repeat: 'repeat', ret: 'return', print: 'print', read: 'read', brk: 'break out of the loop', cont: 'go to the next loop pass', fn: 'function', proc: 'procedure', main: 'main program', and: 'and', or: 'or', not: 'not', yes: 'YES', no: 'NO', start: 'START', stop: 'STOP', len: 'length', newArr: 'new array', zeros: 'filled with zeros', K: 'S', goto: 'go to', ifS: 'If', otherwise: 'otherwise', readS: 'Read', printS: 'Print', retS: 'Return', end: 'Stop', set: '', call: 'Call', data: 'Input', result: 'Output' },
  };
  KA.WORDS = W;
  const FNAME = {
    pl: { ord: 'kod', chr: 'znak', str: 'tekst', to_int: 'liczba', upper: 'wielka', lower: 'mała', is_digit: 'czyCyfra', is_letter: 'czyLitera', is_upper: 'czyWielka', is_lower: 'czyMała', substr: 'fragment', min: 'min', max: 'max' },
    en: { ord: 'code', chr: 'char', str: 'text', to_int: 'number', upper: 'upper', lower: 'lower', is_digit: 'isDigit', is_letter: 'isLetter', is_upper: 'isUpper', is_lower: 'isLower', substr: 'substring', min: 'min', max: 'max' },
  };
  const P = { or: 1, and: 2, not: 3, '==': 4, '!=': 4, '<': 4, '<=': 4, '>': 4, '>=': 4, '+': 5, '-': 5, '*': 6, '/': 6, '%': 6, un: 7, atom: 9 };
  const SYM = { '==': '=', '!=': '≠', '<=': '≤', '>=': '≥', '<': '<', '>': '>', '+': '+', '-': '−', '*': '·' };
  let BL = null; // luki w schemacie (KA.flow z { blanks: true })
  function ex(e, lg, st) {
    const w = W[lg]; if (!st && BL) st = BL;
    const sub = (x, need) => { const [t, p] = ex(x, lg, st); return p < need ? '(' + t + ')' : t; };
    switch (e.k) {
      case 'blank': { const r = ex(e.e, lg, st); if (st && st.blanks) { st.ans.push(r[0]); return ['___', P.atom]; } return r; }
      case 'num': return [e.v.replace('-', '−'), P.atom];
      case 'str': return ['"' + e.v.replace(/\n/g, '\\n') + '"', P.atom];
      case 'chr': return ["'" + e.v + "'", P.atom];
      case 'bool': return [lg === 'pl' ? (e.v ? 'prawda' : 'fałsz') : (e.v ? 'true' : 'false'), P.atom];
      case 'par': return ['(' + ex(e.e, lg, st)[0] + ')', P.atom];
      case 'var': return [e.n, P.atom];
      case 'idx': return [sub(e.o, P.atom) + '[' + ex(e.i, lg, st)[0] + ']', P.atom];
      case 'new': return [`${w.newArr}[${e.dims.map(d => ex(d, lg, st)[0]).join('][')}]`, P.atom];
      case 'arr': return ['[' + e.items.map(x => ex(x, lg, st)[0]).join(', ') + ']', P.atom];
      case 'un': return e.op === 'not' ? [w.not + ' ' + sub(e.e, P.not + 1), P.not] : ['−' + sub(e.e, P.un + 1), P.un];
      case 'bin': {
        let op = e.op; let s;
        if (op === 'and' || op === 'or') s = w[op];
        else if (op === '%') s = 'mod';
        else if (op === '/') s = e.ty === 'double' ? '/' : 'div';
        else s = SYM[op];
        const p = P[op]; const assoc = op === '+' || op === '*' || op === 'and' || op === 'or';
        const l = ex(e.l, lg, st), r = ex(e.r, lg, st);
        return [(l[1] < p ? '(' + l[0] + ')' : l[0]) + ' ' + s + ' ' + ((r[1] < p || (r[1] === p && !assoc)) ? '(' + r[0] + ')' : r[0]), p];
      }
      case 'call': {
        const A = e.a.map(x => ex(x, lg, st)[0]);
        switch (e.f) {
          case 'len': return [w.len + '(' + A[0] + ')', P.atom];
          case 'abs': return ['|' + A[0] + '|', P.atom];
          case 'sqrt': return ['√' + (/^[\w.]+$/.test(A[0]) ? A[0] : '(' + A[0] + ')'), P.atom];
          case 'double': case 'long': return ex(e.a[0], lg, st);
          case 'int': return ['⌊' + A[0] + '⌋', P.atom];
          case 'fmt': return ex(e.a[0], lg, st);
          case 'read_int': case 'read_long': case 'read_double': case 'read_line': return [w.read + '()', P.atom];
        }
        return [(FNAME[lg][e.f] || e.f) + '(' + A.join(', ') + ')', P.atom];
      }
    }
    return ['?', P.atom];
  }
  KA.exprText = (e, lg, st) => ex(e, lg || 'pl', st)[0];
  const isRead = e => e && e.k === 'call' && /^read_/.test(e.f);
  const defText = (t, lg) => (t === 'string' ? '""' : t === 'bool' ? (lg === 'pl' ? 'fałsz' : 'false') : t === 'char' ? "''" : '0');
  // tekst prostej instrukcji (blok schematu / linia pseudokodu)
  function simple(s, lg, st) {
    const w = W[lg]; const E = x => ex(x, lg, st)[0];
    switch (s.k) {
      case 'decl':
        if (isRead(s.init)) return { k: 'io', t: `${w.read} ${s.n}` };
        if (!s.init) return { k: 'op', t: `${s.n} ← ${KA.types.isArr(s.t) ? '[ ]' : defText(s.t, lg)}` };
        if (s.init.k === 'new') return { k: 'op', t: `${s.n} ← ${w.newArr}[${s.init.dims.map(E).join('][')}] (${w.zeros})` };
        return { k: 'op', t: `${s.n} ← ${E(s.init)}` };
      case 'set': {
        const tg = E(s.target);
        if (isRead(s.e)) return { k: 'io', t: `${w.read} ${tg}` };
        if (s.op === '=') return { k: 'op', t: `${tg} ← ${E(s.e)}` };
        const op = s.op[0]; const fake = { k: 'bin', op, l: s.target, r: s.e, ty: s.target.ty === 'double' || s.e.ty === 'double' ? 'double' : s.target.ty };
        return { k: 'op', t: `${tg} ← ${ex(fake, lg, st)[0]}` };
      }
      case 'print': return { k: 'io', t: `${w.print} ${s.a.length ? s.a.map(E).join(', ') : '""'}` };
      case 'call': return { k: 'sub', t: E(s.e) };
      case 'ret': return { k: 'ret', t: s.e ? `${w.ret} ${E(s.e)}` : w.ret };
    }
    return null;
  }
  KA.simpleText = simple;
  const forHead = (s, lg, st) => {
    const E = x => ex(x, lg, st)[0]; const a = E(s.a), b = E(s.b); const stp = s.step ? E(s.step) : '1';
    const num = x => /^−?\d+$/.test(x) ? +x.replace('−', '-') : null;
    const a2 = num(a) !== null && num(stp) !== null ? String(s.down ? num(a) - num(stp) : num(a) + num(stp)).replace('-', '−') : `${a}${s.down ? ' − ' : ' + '}${stp}`;
    return `${s.v} = ${a}, ${a2}, …, ${b}`;
  };
  const forCond = (s, lg, st) => `${s.v} ${s.down ? '≥' : '≤'} ${ex(s.b, lg, st)[0]}`;
  const forInc = (s, lg, st) => `${s.v} ← ${s.v} ${s.down ? '−' : '+'} ${s.step ? ex(s.step, lg, st)[0] : '1'}`;

  /* ---------------- pseudokod ---------------- */
  KA.pseudo = function (prog, lg, opts = {}) {
    const w = W[lg]; const lines = []; const map = {}; const st = { blanks: !!opts.blanks || !!opts.starter, ans: [] };
    const put = (ind, t, id) => { lines.push('    '.repeat(ind) + t); if (id) map[id] = lines.length; };
    const block = (B, ind) => { let any = false; let i = 0; while (i < B.length) { const s = B[i]; if (opts.starter && s.todo) { while (i < B.length && B[i].todo) i++; put(ind, '// TODO'); any = true; continue; } stmt(s, ind); any = true; i++; } if (!any) put(ind, '…'); };
    const cm = c => (c ? '   // ' + c : '');
    function stmt(s, ind) {
      switch (s.k) {
        case 'comment': put(ind, '// ' + s.text, s.id); return;
        case 'if':
          s.branches.forEach((b, k) => { put(ind, `${k ? w.elif : w.if} ${ex(b.c, lg, st)[0]} ${w.then}` + cm(b.cm), k ? s.id + ':' + k : s.id); block(b.body, ind + 1); });
          if (s.els) { put(ind, w.else, s.id + ':else'); block(s.els, ind + 1); }
          return;
        case 'while': put(ind, `${w.while} ${ex(s.c, lg, st)[0]} ${w.do}` + cm(s.cm), s.id); block(s.body, ind + 1); return;
        case 'do': put(ind, w.repeat + cm(s.cm), s.id); block(s.body, ind + 1); put(ind, `${w.while} ${ex(s.c, lg, st)[0]}`, s.id + ':cond'); return;
        case 'for': { put(ind, `${w.for} ${forHead(s, lg, st)} ${w.do}` + cm(s.cm), s.id); map[s.id + ':init'] = lines.length; map[s.id + ':inc'] = lines.length; block(s.body, ind + 1); return; }
        case 'brk': put(ind, w.brk, s.id); return;
        case 'cont': put(ind, w.cont, s.id); return;
      }
      const t = simple(s, lg, st); put(ind, t.t + cm(s.cm), s.id);
    }
    const fs = prog.funcs.filter(f => !opts.only || opts.only.includes(f.name));
    fs.forEach((f, i) => {
      if (i) put(0, '');
      put(0, `${f.ret ? w.fn : w.proc} ${f.name}(${f.params.map(p => p.n).join(', ')})`, f.id + ':start');
      const b0 = lines.length; block(f.body, 1); map[f.id + ':end'] = lines.length; void b0;
    });
    if (!opts.only && prog.main && !prog.main.empty) {
      if (fs.length) { put(0, ''); put(0, w.main + ':', prog.main.id + ':start'); block(prog.main.body, 1); }
      else { map[prog.main.id + ':start'] = 1; block(prog.main.body, 0); }
      map[prog.main.id + ':end'] = lines.length;
    }
    return { code: lines.join('\n'), map, blanks: st.ans };
  };

  /* ---------------- lista kroków ---------------- */
  KA.steps = function (prog, fname, lg) {
    const w = W[lg]; const fn = fname === 'main' || !fname ? prog.main : prog.F[fname];
    const out = []; const map = {}; const labels = {}; // labels: nazwa -> numer kroku
    let n = 0;
    const add = (txt, id) => { n++; out.push({ n, txt }); if (id && map[id] === undefined) map[id] = n; return n; };
    const L = name => ({ ref: name });
    const fix = () => out.map(o => `${w.K}${o.n}: ${typeof o.txt === 'function' ? o.txt() : o.txt}`);
    const ref = r => () => `${w.K}${labels[r.ref]}`;
    let uid = 0;
    function block(B, ctx) { for (const s of B) stmt(s, ctx); }
    function stmt(s, ctx) {
      const E = x => ex(x, lg)[0];
      switch (s.k) {
        case 'comment': return;
        case 'if': {
          const end = 'ifend' + (++uid);
          s.branches.forEach((b, k) => {
            const nextB = 'ifb' + (++uid);
            const thenL = 'ift' + uid;
            const id = k ? s.id + ':' + k : s.id;
            const hasElse = k < s.branches.length - 1 || s.els;
            add(() => `${w.ifS} ${E(b.c)}, ${w.goto} ${ref(L(thenL))()}, ${w.otherwise} ${w.goto} ${ref(L(hasElse ? nextB : end))()}.`, id);
            labels[thenL] = n + 1; block(b.body, ctx);
            if (hasElse) { add(() => `${w.goto[0].toUpperCase() + w.goto.slice(1)} ${ref(L(end))()}.`); labels[nextB] = n + 1; }
          });
          if (s.els) block(s.els, ctx);
          labels[end] = n + 1; return;
        }
        case 'while': {
          const top = 'wt' + (++uid), end = 'we' + uid; labels[top] = n + 1;
          add(() => `${w.ifS} ${E(s.c)}, ${w.goto} ${w.K}${labels[top] + 1}, ${w.otherwise} ${w.goto} ${ref(L(end))()}.`, s.id);
          block(s.body, { brk: end, cont: top }); add(() => `${w.goto[0].toUpperCase() + w.goto.slice(1)} ${ref(L(top))()}.`); labels[end] = n + 1; return;
        }
        case 'for': {
          const top = 'ft' + (++uid), end = 'fe' + uid, inc = 'fi' + uid;
          add(`${s.v} ← ${E(s.a)}.`, s.id + ':init'); labels[top] = n + 1;
          add(() => `${w.ifS} ${forCond(s, lg)}, ${w.goto} ${w.K}${labels[top] + 1}, ${w.otherwise} ${w.goto} ${ref(L(end))()}.`, s.id);
          block(s.body, { brk: end, cont: inc }); labels[inc] = n + 1;
          add(`${forInc(s, lg)}.`, s.id + ':inc'); add(() => `${w.goto[0].toUpperCase() + w.goto.slice(1)} ${ref(L(top))()}.`); labels[end] = n + 1; return;
        }
        case 'do': {
          const top = 'dt' + (++uid), end = 'de' + uid, cond = 'dc' + uid; labels[top] = n + 1; map[s.id] = n + 1;
          block(s.body, { brk: end, cont: cond }); labels[cond] = n + 1;
          add(() => `${w.ifS} ${E(s.c)}, ${w.goto} ${ref(L(top))()}.`, s.id + ':cond'); labels[end] = n + 1; return;
        }
        case 'brk': add(() => `${w.goto[0].toUpperCase() + w.goto.slice(1)} ${ref(L(ctx.brk))()}.`, s.id); return;
        case 'cont': add(() => `${w.goto[0].toUpperCase() + w.goto.slice(1)} ${ref(L(ctx.cont))()}.`, s.id); return;
        case 'ret': add(s.e ? `${w.retS} ${E(s.e)} ${lg === 'pl' ? 'i zakończ' : 'and stop'}.` : `${w.end}.`, s.id); return;
      }
      const t = simple(s, lg);
      const cap = t.k === 'op' ? t.t : t.t[0].toUpperCase() + t.t.slice(1);
      add(t.k === 'sub' ? `${w.call} ${t.t}.` : cap + '.', s.id);
    }
    block(fn.body, {});
    const last = fn.body.filter(x => x.k !== 'comment').slice(-1)[0];
    if (!(last && last.k === 'ret')) add(`${w.end}.`, fn.id + ':end'); else map[fn.id + ':end'] = n;
    // węzły bez kroku (start) -> pierwszy krok
    map[fn.id + ':start'] = 1;
    const head = fn.name === 'main' ? null : `${fn.name}(${fn.params.map(p => p.n).join(', ')})`;
    return { lines: fix(), map, head, data: fn.params.map(p => p.n) };
  };

  /* ---------------- schemat blokowy: rozmieszczenie ---------------- */
  const CW = 7.1, GAP = 22;
  const nodeSize = (k, t) => {
    const tw = Math.max(t.length * CW, 30);
    if (k === 'start' || k === 'end') return { w: Math.max(86, tw + 36), h: 32 };
    if (k === 'cond') return { w: Math.max(110, tw * 1.25 + 46), h: 54 };
    if (k === 'io') return { w: Math.max(110, tw + 54), h: 36 };
    if (k === 'join') return { w: 10, h: 10 };
    return { w: Math.max(96, tw + 30), h: 36 };
  };
  function mk(id, k, t) { const s = nodeSize(k, t); return { id, k, text: t, x: 0, y: 0, w: s.w, h: s.h }; }
  function shift(b, dx, dy) {
    b.nodes.forEach(n => { n.x += dx; n.y += dy; });
    b.edges.forEach(e => { e.pts.forEach(p => { p[0] += dx; p[1] += dy; }); if (e.lab) { e.lab[0] += dx; e.lab[1] += dy; } });
    b.jumps.forEach(j => { j.p[0] += dx; j.p[1] += dy; });
    return b;
  }
  const empty = () => ({ w: 0, h: 0, cx: 0, nodes: [], edges: [], jumps: [], falls: true });
  // pojedynczy blok (x,y w węzłach = środek)
  function single(n) { n.x = n.w / 2; n.y = n.h / 2; return { w: n.w, h: n.h, cx: n.w / 2, nodes: [n], edges: [], jumps: [], falls: true }; }
  function seq(boxes) {
    boxes = boxes.filter(b => b && (b.h > 0 || b.nodes.length));
    if (!boxes.length) return empty();
    const cx = Math.max(...boxes.map(b => b.cx));
    const out = { w: 0, h: 0, cx, nodes: [], edges: [], jumps: [], falls: true };
    let y = 0; let prev = null;
    boxes.forEach(b => {
      if (prev) { if (prev.falls) out.edges.push({ pts: [[cx, y], [cx, y + GAP]] }); y += GAP; }
      shift(b, cx - b.cx, y);
      out.nodes.push(...b.nodes); out.edges.push(...b.edges); out.jumps.push(...b.jumps);
      out.w = Math.max(out.w, cx - b.cx + b.w); y += b.h; prev = b;
    });
    out.h = y; out.falls = prev.falls; return out;
  }
  const bounds = b => {
    let x0 = 0, x1 = b.w; b.nodes.forEach(n => { x0 = Math.min(x0, n.x - n.w / 2); x1 = Math.max(x1, n.x + n.w / 2); }); b.edges.forEach(e => e.pts.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); })); return [x0, x1];
  };
  function normalize(b, x0, x1, h) { shift(b, -x0, 0); b.cx -= x0; b.w = x1 - x0; b.h = h; return b; }
  function layoutBlock(B, lg) {
    return seq(B.filter(s => s.k !== 'comment').map(s => layoutStmt(s, lg)));
  }
  function ifBox(s, k, lg) {
    const w = W[lg];
    const br = s.branches[k];
    const D = mk(k ? s.id + ':' + k : s.id, 'cond', ex(br.c, lg)[0]);
    const T = layoutBlock(br.body, lg);
    const rest = k + 1 < s.branches.length ? ifBox(s, k + 1, lg) : (s.els ? layoutBlock(s.els, lg) : null);
    const E = rest && (rest.nodes.length) ? rest : null;
    const out = { nodes: [D], edges: [], jumps: [], falls: true, cx: 0, w: 0 };
    D.x = 0; D.y = D.h / 2;
    const y0 = D.h + 18;
    const tx = Math.max(D.w / 2 + 22, T.cx + 22);
    const ex2 = E ? -Math.max(D.w / 2 + 22, (E.w - E.cx) + 22) : 0;
    const m = y0 + Math.max(T.h, E ? E.h : 0) + 20;
    // TAK – w prawo
    if (T.nodes.length) {
      shift(T, tx - T.cx, y0); out.nodes.push(...T.nodes); out.edges.push(...T.edges); out.jumps.push(...T.jumps);
      out.edges.push({ pts: [[D.w / 2, D.y], [tx, D.y], [tx, y0]], label: w.yes, lab: [D.w / 2 + 4, D.y - 6] });
      if (T.falls) out.edges.push({ pts: [[tx, y0 + T.h], [tx, m], [0, m]], noArrow: true });
    } else out.edges.push({ pts: [[D.w / 2, D.y], [tx, D.y], [tx, m], [0, m]], label: w.yes, lab: [D.w / 2 + 4, D.y - 6], noArrow: true });
    // NIE – w lewo albo prosto w dół
    if (E) {
      shift(E, ex2 - E.cx, y0); out.nodes.push(...E.nodes); out.edges.push(...E.edges); out.jumps.push(...E.jumps);
      out.edges.push({ pts: [[-D.w / 2, D.y], [ex2, D.y], [ex2, y0]], label: w.no, lab: [-D.w / 2 - 4, D.y - 6], labR: true });
      if (E.falls) out.edges.push({ pts: [[ex2, y0 + E.h], [ex2, m], [0, m]], noArrow: true });
    } else out.edges.push({ pts: [[0, D.h], [0, m]], label: w.no, lab: [6, D.h + 12], noArrow: true });
    out.edges.push({ pts: [[0, m], [0, m + 8]] });
    out.falls = T.falls || !E || E.falls || !T.nodes.length;
    const [x0, x1] = bounds({ nodes: out.nodes, edges: out.edges, w: 0 });
    return normalize(out, x0, x1, m + 8);
  }
  function loopBox(s, lg, kind) {
    const w = W[lg];
    const out = { nodes: [], edges: [], jumps: [], falls: true, cx: 0, w: 0 };
    let y = 0; const top = [];
    let init = null;
    if (kind === 'for') { init = mk(s.id + ':init', 'op', `${s.v} ← ${ex(s.a, lg)[0]}`); init.x = 0; init.y = init.h / 2; out.nodes.push(init); y = init.h; top.push([0, y]); y += 14; }
    const joinY = y + 8;
    const D = mk(s.id, 'cond', kind === 'for' ? forCond(s, lg) : ex(s.c, lg)[0]);
    D.x = 0; D.y = joinY + 12 + D.h / 2; out.nodes.push(D);
    out.edges.push({ pts: [[0, kind === 'for' ? init.h : 0], [0, joinY + 12]] });
    let body = layoutBlock(s.body, lg);
    let incN = null;
    if (kind === 'for') { incN = mk(s.id + ':inc', 'op', forInc(s, lg)); body = seq([body.nodes.length ? body : null, single(incN)]); }
    const by = D.y + D.h / 2 + 20;
    shift(body, -body.cx, by); out.nodes.push(...body.nodes); out.edges.push(...body.edges);
    out.edges.push({ pts: [[0, D.y + D.h / 2], [0, by]], label: w.yes, lab: [6, D.y + D.h / 2 + 12] });
    const [bx0, bx1] = bounds({ nodes: out.nodes, edges: out.edges, w: 0 });
    const xL = bx0 - 22, xR = Math.max(bx1, D.w / 2) + 22;
    const bottom = by + body.h;
    if (body.falls) out.edges.push({ pts: [[0, bottom], [0, bottom + 14], [xL, bottom + 14], [xL, joinY], [0, joinY]] });
    const exitY = bottom + 30;
    out.edges.push({ pts: [[D.w / 2, D.y], [xR, D.y], [xR, exitY], [0, exitY]], label: w.no, lab: [D.w / 2 + 4, D.y - 6], noArrow: true });
    out.edges.push({ pts: [[0, exitY], [0, exitY + 8]] });
    // break / continue z ciała
    body.jumps.forEach(j => {
      if (j.kind === 'brk') out.edges.push({ pts: [[j.p[0], j.p[1]], [j.p[0], j.p[1] + 10], [xR, j.p[1] + 10], [xR, exitY - 1]], noArrow: true });
      else if (j.kind === 'cont') { const ty = kind === 'for' ? incN.y - incN.h / 2 - 6 : joinY; out.edges.push({ pts: [[j.p[0], j.p[1]], [j.p[0], j.p[1] + 10], [xL - 10, j.p[1] + 10], [xL - 10, ty], [0, ty]] }); }
      else out.jumps.push(j);
    });
    const [x0, x1] = bounds({ nodes: out.nodes, edges: out.edges, w: 0 });
    return normalize(out, x0, x1, exitY + 8);
  }
  function doBox(s, lg) {
    const w = W[lg];
    const out = { nodes: [], edges: [], jumps: [], falls: true, cx: 0, w: 0 };
    const J = mk(s.id, 'join', ''); J.x = 0; J.y = 8; out.nodes.push(J);
    const body = layoutBlock(s.body, lg); const by = 30;
    shift(body, -body.cx, by); out.nodes.push(...body.nodes); out.edges.push(...body.edges);
    out.edges.push({ pts: [[0, 0], [0, 3]], noArrow: true }); out.edges.push({ pts: [[0, 13], [0, by]] });
    const D = mk(s.id + ':cond', 'cond', ex(s.c, lg)[0]); D.x = 0; D.y = by + body.h + 20 + D.h / 2; out.nodes.push(D);
    if (body.falls) out.edges.push({ pts: [[0, by + body.h], [0, D.y - D.h / 2]] });
    const [bx0] = bounds({ nodes: out.nodes, edges: out.edges, w: 0 });
    const xL = Math.min(bx0, -D.w / 2) - 22;
    out.edges.push({ pts: [[-D.w / 2, D.y], [xL, D.y], [xL, 8], [-5, 8]], label: w.yes, lab: [-D.w / 2 - 4, D.y - 6], labR: true });
    const exitY = D.y + D.h / 2 + 22;
    out.edges.push({ pts: [[0, D.y + D.h / 2], [0, exitY]], label: w.no, lab: [6, D.y + D.h / 2 + 12] });
    const [, bx1] = bounds({ nodes: out.nodes, edges: out.edges, w: 0 }); const xR = bx1 + 22;
    body.jumps.forEach(j => {
      if (j.kind === 'brk') out.edges.push({ pts: [[j.p[0], j.p[1]], [j.p[0], j.p[1] + 10], [xR, j.p[1] + 10], [xR, exitY - 6], [0, exitY - 6]] });
      else if (j.kind === 'cont') out.edges.push({ pts: [[j.p[0], j.p[1]], [j.p[0], j.p[1] + 10], [xR, j.p[1] + 10], [xR, D.y - D.h / 2 - 8], [0, D.y - D.h / 2 - 8]] });
      else out.jumps.push(j);
    });
    const [x0, x1] = bounds({ nodes: out.nodes, edges: out.edges, w: 0 });
    return normalize(out, x0, x1, exitY);
  }
  function layoutStmt(s, lg) {
    switch (s.k) {
      case 'if': return ifBox(s, 0, lg);
      case 'while': return loopBox(s, lg, 'while');
      case 'for': return loopBox(s, lg, 'for');
      case 'do': return doBox(s, lg);
      case 'brk': case 'cont': { const n = mk(s.id, 'join', ''); const b = single(n); b.falls = false; b.jumps.push({ kind: s.k, p: [n.x, n.y + 5] }); return b; }
      case 'ret': { const t = simple(s, lg); const n = mk(s.id, 'ret', t.t); const b = single(n); b.falls = false; b.jumps.push({ kind: 'ret', p: [n.x + n.w / 2, n.y] }); return b; }
    }
    const t = simple(s, lg); return single(mk(s.id, t.k, t.t));
  }
  KA.flow = function (prog, fname, lg, fo) {
    BL = fo && fo.blanks ? { blanks: true, ans: [] } : null;
    try { return flowInner(prog, fname, lg); } finally { BL = null; }
  };
  function flowInner(prog, fname, lg) {
    lg = lg || 'pl'; const w = W[lg];
    const fn = !fname || fname === 'main' ? prog.main : prog.F[fname];
    const S = mk(fn.id + ':start', 'start', w.start), E = mk(fn.id + ':end', 'end', w.stop);
    const body = layoutBlock(fn.body, lg);
    const all = seq([single(S), body.nodes.length ? body : null]);
    const endB = single(E);
    const res = seq([all, endB]);
    if (!all.falls) { /* koniec osiągany tylko przez "zwróć" */ res.edges = res.edges.filter(e => !(e.pts.length === 2 && e.pts[1][1] === E.y - E.h / 2 && e.pts[0][1] === E.y - E.h / 2 - GAP)); }
    // "zwróć" -> STOP: tor po prawej stronie
    const [x0, x1] = bounds(res);
    const lane = x1 + 18;
    res.jumps.forEach(j => {
      if (j.kind !== 'ret') return;
      res.edges.push({ pts: [[j.p[0], j.p[1]], [lane, j.p[1]], [lane, E.y], [E.x + E.w / 2, E.y]] });
    });
    res.jumps = [];
    const [bx0, bx1] = bounds(res);
    const PAD = 16;
    shift(res, -bx0 + PAD, PAD);
    return { nodes: res.nodes, edges: res.edges, w: bx1 - bx0 + PAD * 2 + 20, h: res.h + PAD * 2, title: fn.name === 'main' ? '' : `${fn.name}(${fn.params.map(p => p.n).join(', ')})` };
    void x0;
  }
  /* ---------------- schemat -> graf wykonania (do schematów układanych przez ucznia) ----------------
     Węzeł: { id, k, s (instrukcja KA) | c (warunek KA), next, yes, no }. Wykonanie: KA.runGraph */
  KA.graph = function (prog, fname) {
    const fn = !fname || fname === 'main' ? prog.main : prog.F[fname];
    const nodes = {}; const add = n => (nodes[n.id] = n);
    const startId = fn.id + ':start', endId = fn.id + ':end';
    add({ id: startId, k: 'start' }); add({ id: endId, k: 'end' });
    // zwraca id pierwszego węzła bloku; tail(cel) podpina wyjścia
    function blockG(B, next, ctx) { let nx = next; for (let i = B.length - 1; i >= 0; i--) { const s = B[i]; if (s.k === 'comment') continue; nx = stmtG(s, nx, ctx); } return nx; }
    function stmtG(s, next, ctx) {
      switch (s.k) {
        case 'if': {
          let elseFirst = s.els ? blockG(s.els, next, ctx) : next;
          for (let k = s.branches.length - 1; k >= 0; k--) { const id = k ? s.id + ':' + k : s.id; add({ id, k: 'cond', c: s.branches[k].c, yes: blockG(s.branches[k].body, next, ctx), no: elseFirst }); elseFirst = id; }
          return elseFirst;
        }
        case 'while': { add({ id: s.id, k: 'cond', c: s.c, no: next }); nodes[s.id].yes = blockG(s.body, s.id, { brk: next, cont: s.id }); return s.id; }
        case 'for': {
          add({ id: s.id + ':inc', k: 'op', s: { k: 'set', target: { k: 'var', n: s.v, ty: 'int' }, op: s.down ? '-=' : '+=', e: s.step || { k: 'num', v: '1', ty: 'int' } }, next: s.id });
          add({ id: s.id, k: 'cond', c: { k: 'bin', op: s.down ? '>=' : '<=', l: { k: 'var', n: s.v, ty: 'int' }, r: s.b, ty: 'bool' }, no: next });
          nodes[s.id].yes = blockG(s.body, s.id + ':inc', { brk: next, cont: s.id + ':inc' });
          add({ id: s.id + ':init', k: 'op', s: { k: 'decl', n: s.v, t: 'int', init: s.a }, next: s.id }); return s.id + ':init';
        }
        case 'do': { add({ id: s.id + ':cond', k: 'cond', c: s.c, no: next }); add({ id: s.id, k: 'join' }); const first = blockG(s.body, s.id + ':cond', { brk: next, cont: s.id + ':cond' }); nodes[s.id].next = first; nodes[s.id + ':cond'].yes = s.id; return s.id; }
        case 'brk': add({ id: s.id, k: 'join', next: ctx.brk }); return s.id;
        case 'cont': add({ id: s.id, k: 'join', next: ctx.cont }); return s.id;
        case 'ret': add({ id: s.id, k: 'ret', s, next: endId }); return s.id;
      }
      const t = simple(s, 'pl'); add({ id: s.id, k: t.k, s, next }); return s.id;
    }
    nodes[startId].next = blockG(fn.body, endId, {});
    return { nodes, start: startId, end: endId, fn };
  };
  // wykonanie grafu (schemat ucznia): nodes[id] = { k, s/c, next/yes/no }; zwraca { out, err }
  KA.runGraph = function (prog, G2, stdin, opts = {}) {
    const I = new KA.Interp(prog, { stdin, maxSteps: opts.maxSteps || 200000 });
    const fr = { fn: G2.fn || prog.main, scopes: [new Map()] }; I.stack.push(fr);
    let id = G2.start; let steps = 0;
    try {
      for (;;) {
        const n = G2.nodes[id]; if (!n) return { out: I.out, err: 'broken', kind: 'graph', at: id };
        if (++steps > (opts.maxSteps || 200000)) return { out: I.out, err: 'Timeout', kind: 'timeout' };
        if (n.k === 'end') return { out: I.out };
        if (n.k === 'cond') { const v = I.ev(n.c, id); const nx = v ? n.yes : n.no; if (nx === undefined) return { out: I.out, err: 'broken', kind: 'graph', at: id }; id = nx; continue; }
        if (n.s) {
          if (n.s.k === 'decl' && fr.scopes[0].has(n.s.n)) { const s2 = { k: 'set', target: { k: 'var', n: n.s.n, ty: n.s.t }, op: '=', e: n.s.init || { k: 'num', v: '0', ty: 'int' }, id: n.s.id }; I.stmt(s2); }
          else if (n.s.k === 'decl') { const sc = fr.scopes; fr.scopes = [sc[0]]; I.stmt(n.s); fr.scopes = sc; }
          else { const r = I.stmt(n.s); if (r && r.v !== undefined && n.k === 'ret') return { out: I.out, ret: r.v }; }
        }
        if (n.next === undefined) return { out: I.out, err: 'broken', kind: 'graph', at: id };
        id = n.next;
      }
    } catch (e) { if (e instanceof KA.RunErr) return { out: I.out, err: e.message, kind: e.kind }; throw e; }
  };
})(typeof window !== 'undefined' ? window : globalThis);
if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.KA;
