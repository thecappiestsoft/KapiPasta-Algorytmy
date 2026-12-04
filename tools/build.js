#!/usr/bin/env node
/* Build & verify KapiPasta - Algorytmy.
   Treść: content/*.js (PL + EN w jednym pliku: T('polski', 'English') albo «polski|English»), algorytmy w KapiAlgo (js/algo).
   Build kompiluje każdy algorytm, uruchamia go interpreterem KA i – po wygenerowaniu kodu – w 4 silnikach (C++, C#, Java,
   Python; te same co w przeglądarce). Każdy język musi wypisać dokładnie to samo. Sprawdza też każde zadanie (wynik quizu,
   luki i ich alternatywy, linia błędu, rozwiązanie i kod startowy, warianty schematów) i zapisuje js/data/course.js
   (dane wspólne dla 4 kursów, odpowiedzi zaplombowane osobno dla każdego kursu).
   Użycie:  node tools/build.js            # sprawdza i zapisuje
            node tools/build.js --check    # tylko sprawdza + czy js/data jest aktualne (CI)
            node tools/build.js --only=05  # tylko wybrane działy (bez zapisu)
            node tools/build.js --fast     # bez silników (tylko interpreter KA) – szybko przy pisaniu treści
            node tools/build.js --real     # dodatkowo prawdziwe g++ i javac (wolno)                        */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const KA = require('../js/algo/ka.js'); require('../js/algo/emit.js'); require('../js/algo/flow.js'); require('../js/algo/svg.js');
const Seal = require('../js/seal.js');
const KCheck = require('../js/check.js');
const R = require('./karun.js');
const CHECK = process.argv.includes('--check');
const FAST = process.argv.includes('--fast');
const ONLY = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7);
const COURSES = ['cpp', 'cs', 'java', 'py'];
const problems = []; let lang = 'pl';
const P = (w, m) => problems.push(`[${lang}] ${w}: ${m}`);
const norm = KCheck.norm;
const clone = o => JSON.parse(JSON.stringify(o));

/* ---------- treść ---------- */
const T = (pl, en) => ({ __t: 1, pl, en: en === undefined ? pl : en });
function load() {
  const sb = { T, console };
  const files = [path.join(ROOT, 'content', '_common.js')].concat(fs.readdirSync(path.join(ROOT, 'content')).filter(f => /^\d.*\.js$/.test(f)).sort().map(f => path.join(ROOT, 'content', f)));
  const src = files.map(f => fs.readFileSync(f, 'utf8') + '\n').join('\n') + '\n;__OUT = { CHAPTERS, KAS };';
  vm.runInNewContext(src, sb, { filename: 'content/*.js' });
  return sb.__OUT;
}
function resolveLang(v, lg) {
  if (v && typeof v === 'object' && v.__t) return resolveLang(v[lg], lg);
  if (typeof v === 'string') return v.replace(/«([^|»]*)\|([^»]*)»/g, (m, a, b) => (lg === 'pl' ? a : b));
  if (Array.isArray(v)) return v.map(x => resolveLang(x, lg));
  if (v && typeof v === 'object') { const o = {}; for (const k in v) o[k] = resolveLang(v[k], lg); return o; }
  return v;
}

/* ---------- uruchamianie: KA + 4 silniki, wyniki muszą się zgadzać ---------- */
const cacheRun = new Map(); let engineRuns = 0;
const compile = (src, w, opts) => { try { return KA.compile(src, opts); } catch (e) { P(w, 'KA: ' + e.message + '\n' + src.split('\n').map((l, i) => `      ${String(i + 1).padStart(3)}| ${l}`).join('\n')); return null; } };
const stripEcho = s => s; // silniki i KA wypisują wczytane dane tak samo
const noLine = s => String(s || '').replace(/\n\s*at [^\n]*/g, '').replace(/^\s*File "[^"]*", line \d+.*\n?/gm, '').replace(/\s*\(([\w./-]+), line \d+\)/g, ' ($1)').replace(/([\w./-]+\.(?:cs|java|cpp|py))\(\d+,\d+\)/g, '$1').replace(/,?\s*\bline \d+/gi, '').replace(/^Traceback[^\n]*\n/, '').trim();
async function crossRun(prog, src, stdin, w, opts = {}) {
  const key = src + '\u0000' + stdin;
  const ka = KA.run(prog, stdin);
  if (ka.err && ka.kind === 'timeout') { P(w, 'KA timeout'); return ka; }
  if (FAST || cacheRun.has(key)) return Object.assign(ka, { eng: cacheRun.get(key) || {} });
  const eng = {};
  for (const L of COURSES) {
    const e = KA.emit(prog, L); const file = KA.FILE[L];
    let r; try { r = await R.run(L, { [file]: e.code }, file, stdin); } catch (x) { r = { err: 'crash ' + x.message }; }
    engineRuns++;
    if (r.internal) P(w, `${L} internal: ${r.err}`);
    const a = norm(r.out), b = norm(ka.out);
    if (!ka.err && r.err) P(w, `${L} error but KA ok: ${r.err}${r.line ? ' (line ' + r.line + ')' : ''}\n${numbered(e.code)}`);
    else if (ka.err && !r.err && !opts.allowNoErr) P(w, `${L} no error, KA: ${ka.err}`);
    else if (!ka.err && a !== b) P(w, `${L} output differs:\n   KA: ${JSON.stringify(b)}\n   ${L}: ${JSON.stringify(a)}\n${numbered(e.code)}`);
    else if (ka.err && a !== b && !opts.errOutLoose) P(w, `${L} output before the error differs: KA ${JSON.stringify(b)} vs ${JSON.stringify(a)}`);
    eng[L] = { out: r.out, err: r.err, line: r.line, file: r.file, map: e.map };
  }
  cacheRun.set(key, eng);
  return Object.assign(ka, { eng });
}
const numbered = code => code.split('\n').map((l, i) => `      ${String(i + 1).padStart(3)}| ${l}`).join('\n');
async function runCode(L, file, code, stdin) { engineRuns++; return R.run(L, { [file]: code }, file, stdin || ''); }

/* ---------- pomocnicze ---------- */
function shuffleSeeded(arr, seed) { const a = arr.slice(); let x = 0; for (const ch of seed) x = (Math.imul(x ^ ch.charCodeAt(0), 16777619) + 0x9e3779b9) >>> 0; for (let i = a.length - 1; i > 0; i--) { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; const j = x % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
// linia KA -> id węzła (instrukcja, elif, warunek do…while)
function lineNodes(prog) {
  const m = {};
  prog.funcs.concat([prog.main]).forEach(f => KA.walk(f.body, s => { if (m[s.ln] === undefined) m[s.ln] = s.id; (s.branches || []).forEach((b, k) => { if (k && b.ln) m[b.ln] = s.id + ':' + k; }); if (s.k === 'do') m[s.cLn] = s.id + ':cond'; }));
  return m;
}
// kod startowy: linie "~" (albo całe ciało funkcji fn / całego main) -> "# TODO"
function starterSrc(src, fnName) {
  let lines = src.split('\n');
  const hasMark = lines.some(l => /^\s*~/.test(l));
  if (!hasMark) {
    // zaznacz ciało funkcji fn (albo main)
    const hi = lines.findIndex(l => (fnName === 'main' ? /^main\s*(#.*)?$/.test(l) : new RegExp('^func\\s+' + fnName + '\\s*\\(').test(l)));
    if (hi < 0) throw new Error('starter: no ' + fnName);
    for (let i = hi + 1; i < lines.length && (lines[i].trim() === '' || /^\s/.test(lines[i])); i++) if (lines[i].trim()) lines[i] = lines[i].replace(/^(\s*)/, '$1~');
  }
  const out = []; let prevTodo = false;
  for (const l of lines) {
    const m = /^(\s*)~\s?(.*)$/.exec(l);
    if (m) { if (!prevTodo) out.push(m[1] + '# TODO'); prevTodo = true; continue; }
    if (l.trim()) prevTodo = false; out.push(l);
  }
  return out.join('\n');
}
const cleanSrc = src => src.split('\n').map(l => l.replace(/^(\s*)~\s?/, '$1')).join('\n');
const sealFor = (cid, id, lg, obj) => Seal.seal(cid + ':' + id + '/' + lg, obj);

/* ---------- zadania ---------- */
let ntask = 0;
async function buildTask(t, id, w) {
  const o = { t: t.t, l: t.l, id };
  if (![1, 2, 3].includes(t.l)) P(w, 'bad level');
  if (t.kind) o.kind = t.kind;
  if (t.q) o.q = t.q;
  const sec = {}; if (t.why) sec.why = t.why; else if (t.t !== 'code') P(w, 'missing why');
  const hashes = {}; // cid -> { ah | ansh | lh }
  const perCourse = (f) => { const r = {}; COURSES.forEach(cid => { r[cid] = f(cid, cid + ':' + id); }); return r; };
  switch (t.t) {
    case 'quiz': {
      if (!t.kind) {
        if (new Set(t.opts.map(String)).size !== t.opts.length) P(w, 'duplicate opts');
        o.opts = shuffleSeeded(t.opts, id); o.ah = perCourse((cid, tid) => Seal.h(tid, t.opts[0]));
        if (t.show && t.ka) { o.ka = t.ka; o.show = t.show; const p = compile(t.ka, w); void p; }
        break;
      }
      const prog = compile(cleanSrc(t.ka), w); if (!prog) break;
      o.ka = cleanSrc(t.ka); o.show = t.show; if (t.fn) o.fn = t.fn;
      if (t.kind === 'out') {
        const stdin = t.stdin || ''; o.stdin = stdin;
        const r = await crossRun(prog, o.ka, stdin, w); if (r.err) { P(w, 'out program error: ' + r.err); break; }
        const shown = norm(KA.run(prog, stdin, { echo: false }).out);
        const opts = [shown].concat(t.wrong.map(x => norm(String(x))));
        if (new Set(opts).size !== opts.length) P(w, 'a wrong option equals the right one / duplicates: ' + JSON.stringify(opts));
        o.opts = shuffleSeeded(opts, id); o.ah = perCourse((cid, tid) => Seal.h(tid, shown));
        if (!o.q) o.q = stdin ? T2('Co wypisze program dla danych wejściowych: {d}?', 'What will the program print for the input: {d}?', { d: stdin.trim().split('\n').join(', ') }) : T2('Co wypisze program?', 'What will the program print?');
      } else if (t.kind === 'val') {
        const [fn, ...args] = t.call; const f = prog.F[fn]; if (!f) { P(w, 'val: no function ' + fn); break; }
        const r = KA.callFn(prog, fn, args); if (r.err) { P(w, 'val error ' + r.err); break; }
        const v = KA.showVal(r.v, f.ret);
        if (!FAST) await verifyHarness(prog, fn, [{ args }], w);
        const opts = [v].concat(t.wrong.map(String));
        if (new Set(opts).size !== opts.length) P(w, 'val: duplicate options ' + JSON.stringify(opts));
        o.opts = shuffleSeeded(opts, id); o.ah = perCourse((cid, tid) => Seal.h(tid, v)); o.call = t.call; o.fn = o.fn || fn;
        if (!o.q) o.q = T2('Jaką wartość zwróci wywołanie {c}?', 'What value does the call {c} return?', { c: `<code>${fn}(${args.map(a => JSON.stringify(a)).join(', ')})</code>` });
      } else if (t.kind === 'match') {
        const vs = [o.ka].concat(t.variants.map(cleanSrc));
        const progs = vs.map((s, i) => compile(s, w + ' variant ' + i)); if (progs.some(p => !p)) break;
        if (new Set(vs).size !== vs.length) P(w, 'match: duplicate variants');
        const stdins = t.stdins || [t.stdin || ''];
        progs.slice(1).forEach((p, i) => { const same = stdins.every(si => { const a = KA.run(progs[0], si, { maxSteps: 200000 }), b = KA.run(p, si, { maxSteps: 200000 }); return a.out === b.out && a.err === b.err; }); if (same && !t.sameOk) P(w, `match: variant ${i + 1} behaves the same as the right program`); });
        o.opts = shuffleSeeded(vs, id); o.ah = perCourse((cid, tid) => Seal.h(tid, vs[0])); o.from = t.from; o.to = t.to; o.stdin = t.stdin; delete o.show;
      } else if (t.kind === 'fblank') {
        const stdins = t.stdins || [t.stdin || ''];
        const exprs = []; KA.walk(prog.main.body.concat(...prog.funcs.map(f => f.body)), s => KA.stmtExprs(s).forEach(e => KA.walkE(e, x => { if (x.k === 'blank') exprs.push(x); })));
        if (exprs.length !== 1) { P(w, 'fblank needs exactly one __{…}__'); break; }
        const m = /__\{(.*?)\}__/.exec(o.ka); const right = m[1];
        const base = stdins.map(si => KA.run(prog, si, { maxSteps: 200000 }));
        const texts = [KA.exprText(exprs[0].e, lang)];
        for (const wr of t.wrong) {
          const vsrc = o.ka.replace(/__\{(.*?)\}__/, '__{' + wr + '}__'); const vp = compile(vsrc, w + ' wrong ' + wr); if (!vp) continue;
          const same = stdins.every((si, i) => { const r2 = KA.run(vp, si, { maxSteps: 200000 }); return r2.out === base[i].out && r2.err === base[i].err; });
          if (same) P(w, `fblank: wrong option "${wr}" gives the same result`);
          const ex2 = []; KA.walk(vp.main.body.concat(...vp.funcs.map(f => f.body)), s => KA.stmtExprs(s).forEach(e => KA.walkE(e, x => { if (x.k === 'blank') ex2.push(x); })));
          texts.push(KA.exprText(ex2[0].e, lang));
        }
        void right;
        if (new Set(texts).size !== texts.length) P(w, 'fblank: options look the same: ' + JSON.stringify(texts));
        o.opts = shuffleSeeded(texts, id); o.ah = perCourse((cid, tid) => Seal.h(tid, texts[0])); o.stdin = t.stdin || '';
        if (!FAST) await crossRun(prog, o.ka, stdins[0], w);
      }
      break;
    }
    case 'fill': {
      const prog = compile(cleanSrc(t.ka), w); if (!prog) break;
      o.ka = cleanSrc(t.ka); o.show = t.show; if (t.fn) o.fn = t.fn;
      const stdins = t.stdins || [t.stdin || ''];
      if (o.show === 'code') for (const si of stdins) await crossRun(prog, o.ka, si, w);
      const nb = (o.ka.match(/__\{/g) || []).length; if (!nb) { P(w, 'fill without blanks'); break; }
      const alts = t.alt || [];
      // warianty KA z alternatywami – muszą dawać ten sam wynik
      const blanksOf = s => { const r = []; const re = /__\{(.*?)\}__/g; let m; while ((m = re.exec(s))) r.push(m[1]); return r; };
      const base = stdins.map(si => KA.run(prog, si));
      const variants = []; // [indeks luki, src]
      alts.forEach((list, i) => (list || []).forEach(a => {
        let k = -1; const vs = o.ka.replace(/__\{(.*?)\}__/g, (m0, e) => (++k === i ? '__{' + a + '}__' : m0)); const vp = compile(vs, w + ' alt ' + a); if (!vp) return;
        stdins.forEach((si, j) => { const r2 = KA.run(vp, si); if (r2.out !== base[j].out) P(w, `alternative "${a}" for blank ${i + 1} changes the output`); });
        variants.push([i, vp]);
      }));
      void blanksOf;
      const answers = cid => {
        const get = p => (o.show === 'pseudo' ? KA.pseudo(p, lang, { blanks: true }).blanks : KA.emit(p, cid, { blanks: true }).blanks);
        const main = get(prog); const acc = main.map(x => [x]);
        variants.forEach(([i, vp]) => { const b = get(vp)[i]; if (!acc[i].includes(b)) acc[i].push(b); });
        return acc;
      };
      o.ansh = perCourse((cid, tid) => answers(cid).map((v, i) => v.map(x => Seal.h(tid + '#' + i, Seal.nrm(x)))));
      o.answ = Math.max(...COURSES.map(cid => Math.max(...answers(cid).map(v => Math.max(...v.map(x => x.length))))));
      o.sec = perCourse(cid => ({ ans: answers(cid) }));
      o.stdin = t.stdin || '';
      break;
    }
    case 'bug': {
      const good = compile(cleanSrc(t.ka), w); if (!good) break;
      const lines = cleanSrc(t.ka).split('\n'); const li = lines.findIndex(l => l.includes(t.find)); if (li < 0) { P(w, 'bug: find not found: ' + t.find); break; }
      const ind = /^\s*/.exec(lines[li])[0]; const badLines = lines.slice(); badLines[li] = ind + t.bad.trim();
      const bsrc = badLines.join('\n'); const bad = compile(bsrc, w + ' (buggy)'); if (!bad) break;
      const node = lineNodes(bad)[li + 1]; if (!node) { P(w, 'bug: no statement on that line'); break; }
      const stdin = t.stdin || ''; o.stdin = stdin; o.ka = bsrc;
      const rb = await crossRun(bad, bsrc, stdin, w + ' (buggy)', { errOutLoose: true });
      const rg = await crossRun(good, cleanSrc(t.ka), stdin, w + ' (fixed)');
      if (rg.err) P(w, 'bug: fixed program fails: ' + rg.err);
      if (rb.err) {
        o.err = {};
        if (rb.node !== node && !t.cause) P(w, `bug: KA error at ${rb.node}, expected ${node}`);
        for (const L of COURSES) {
          const e = (rb.eng || {})[L]; if (!e) continue;
          if (!e.err) { P(w, `bug: ${L} does not fail`); continue; }
          const want = e.map[node]; if (e.line && want && e.line !== want && !t.cause) P(w, `bug: ${L} error at line ${e.line}, bug line ${want}: ${e.err}`);
          o.err[L] = noLine(e.err);
        }
        if (FAST) COURSES.forEach(L => { o.err[L] = rb.err; });
      } else {
        o.got = norm(KA.run(bad, stdin, { echo: false }).out);
        if (o.got === norm(KA.run(good, stdin, { echo: false }).out)) P(w, 'bug: buggy program prints the same as the fixed one');
      }
      o.lh = perCourse((cid, tid) => Seal.h(tid, node));
      o.sec = perCourse(cid => { const e = KA.emit(good, cid); const ln = e.map[node]; return { fix: (e.code.split('\n')[ln - 1] || '').trim() }; });
      if (!o.q) o.q = rb.err ? T2('Program zatrzymuje się z błędem. Kliknij linię z błędem.', 'The program stops with an error. Click the line with the bug.') : T2('Program działa, ale daje zły wynik. Kliknij linię z błędem.', 'The program runs but gives a wrong result. Click the line with the bug.');
      if (!rb.err) o.expect = norm(KA.run(good, stdin, { echo: false }).out);
      break;
    }
    case 'code': {
      const full = cleanSrc(t.ka); const prog = compile(full, w); if (!prog) break;
      const fn = t.kind === 'fn' ? t.fn : 'main';
      let st; try { st = starterSrc(t.ka, fn); } catch (e) { P(w, e.message); break; }
      const sp = compile(st, w + ' (starter)', { lenient: true }); if (!sp) break;
      o.start = st; sec.sol = full; if (t.hint) o.hint = t.hint;
      if (t.kind === 'fn') {
        const f = prog.F[fn]; if (!f) { P(w, 'fn: no function ' + fn); break; }
        const cases = t.cases.map(c => (Array.isArray(c) ? { args: c } : { args: c.a, show: c.show }));
        let exp; try { exp = KA.expectOut(prog, fn, cases); } catch (e) { P(w, e.message); break; }
        if (exp.split('\n').length - 1 !== cases.length) P(w, 'fn: the function prints something (one line per case expected)');
        sec.exp = exp; o.fnsig = { name: fn, params: f.params, ret: f.ret }; o.cases = cases;
        { let passes = true; try { passes = KA.expectOut(sp, fn, cases) === exp; } catch (e) { passes = false; } if (passes) P(w, 'fn: starter code already passes'); }
        if (!FAST) await verifyHarness(prog, fn, cases, w, sp);
      } else {
        const exp = []; for (const si of t.stdins) { const r = await crossRun(prog, full, si, w); if (r.err) P(w, 'prog: solution error ' + r.err); exp.push(norm(r.out)); }
        sec.exp = exp; o.stdins = t.stdins;
        const fin = t.stdins.every(si => { const r = KA.run(sp, si, { maxSteps: 200000 }); return r.kind !== 'timeout' && r.kind !== 'stack'; });
        if (!FAST && fin) {
          for (const L of COURSES) {
            const code = KA.emit(sp, L).code; let pass = true;
            for (let i = 0; i < t.stdins.length; i++) { const r = await runCode(L, KA.FILE[L], code, t.stdins[i]); if (r.internal) P(w, `${L} starter internal: ${r.err}`); if (r.err || norm(r.out) !== exp[i]) { pass = false; break; } }
            if (pass) P(w, `prog: starter already passes in ${L}`);
          }
        }
      }
      break;
    }
    case 'order': {
      const prog = compile(cleanSrc(t.ka), w); if (!prog) break;
      o.ka = cleanSrc(t.ka); o.as = t.as; o.from = t.from; if (t.fn) o.fn = t.fn;
      const ls = KCheck.orderLines(KA, prog, t.as, lang, t.fn);
      if (ls.length < 3) P(w, 'order: too few lines');
      if (new Set(ls).size !== ls.length && t.as !== 'code') { /* duplikaty są dozwolone – porównujemy teksty */ }
      o.ah = perCourse((cid, tid) => Seal.h(tid, ls.join('\n')));
      break;
    }
    case 'flow': {
      const prog = compile(cleanSrc(t.ka), w); if (!prog) break;
      o.ka = cleanSrc(t.ka); o.stdins = t.stdins; if (t.fn) o.fn = t.fn;
      const G = KA.graph(prog, t.fn);
      if (Object.values(G.nodes).some(n => n.k === 'join')) P(w, 'flow build: do…while/break/continue not supported in building tasks');
      for (const si of t.stdins) { const a = KA.runGraph(prog, G, si), b = KA.run(prog, si); if (a.out !== b.out || !!a.err !== !!b.err) P(w, 'flow graph run differs from KA run'); if (!FAST) await crossRun(prog, o.ka, si, w); }
      o.extra = t.extra || [];
      break;
    }
    default: P(w, 'unknown type ' + t.t);
  }
  // pieczęcie per kurs
  const ps = o.sec || {}; delete o.sec;
  o.x = {}; COURSES.forEach(cid => { o.x[cid] = sealFor(cid, id, lang, Object.assign({}, sec, ps[cid] || {})); });
  return o;
}
function T2(pl, en, p = {}) { let s = lang === 'pl' ? pl : en; for (const k in p) s = s.replace('{' + k + '}', p[k]); return s; }
// czy kod startowy kończy się (pętla bez ciała = nieskończona – nie uruchamiamy go w silnikach, Python nie ma limitu)
function finite(sp, fn, cases) { for (const c of cases) { const I = new KA.Interp(sp, { echo: false, maxSteps: 200000 }); try { I.call(sp.F[fn], KA.clone(c.args), null); } catch (e) { if (e instanceof KA.RunErr && (e.kind === 'timeout' || e.kind === 'stack')) return false; } } return true; }
async function verifyHarness(prog, fn, cases, w, starterProg) {
  const exp = KA.expectOut(prog, fn, cases);
  for (const L of COURSES) {
    const sol = KA.emit(prog, L, { mode: 'funcs' }).code;
    const f = KA.checkFile(prog, fn, cases, L, sol);
    const r = await runCode(L, f.file, f.code, '');
    if (r.internal) P(w, `${L} harness internal: ${r.err}`);
    if (r.err || norm(r.out) !== norm(exp)) P(w, `${L} harness: ${r.err || ''}\n   expected ${JSON.stringify(exp)}\n   got ${JSON.stringify(r.out)}\n${numbered(f.code)}`);
    if (starterProg && finite(starterProg, fn, cases)) {
      const st = KA.emit(starterProg, L, { mode: 'funcs' }).code; const f2 = KA.checkFile(prog, fn, cases, L, st);
      const r2 = await runCode(L, f2.file, f2.code, '');
      if (r2.internal) P(w, `${L} starter internal: ${r2.err}`);
      if (!r2.err && norm(r2.out) === norm(exp)) P(w, `${L}: starter code already passes`);
      if (r2.err && /CS\d|error|Error/.test(r2.err) && r2.etype !== 'runtime' && /expected|syntax|Syntax|cannot|undefined|not declared/i.test(r2.err)) P(w, `${L}: starter does not compile: ${r2.err}\n${numbered(f2.code)}`);
    }
  }
}

/* ---------- główna pętla ---------- */
(async () => {
  const t0 = Date.now();
  const base = load();
  let chs = base.CHAPTERS;
  if (ONLY) chs = chs.filter((c, i) => ONLY.split(',').some(x => c.id === x || String(i + 1).padStart(2, '0') === x));
  const out = {}; const kasOut = {};
  for (const lg of ['pl', 'en']) {
    lang = lg; const C = resolveLang(clone(chs), lg); const KASr = resolveLang(clone(base.KAS), lg);
    // wstawki teorii
    for (const [k, v] of Object.entries(KASr)) { const p = compile(cleanSrc(v.src), 'theory ' + k); if (p && v.run !== false && !p.main.empty && (v.stdin || !/read_/.test(v.src))) { const r = KA.run(p, v.stdin || ''); if (r.err && !v.allowErr) P('theory ' + k, 'error ' + r.err); } v.src = cleanSrc(v.src); }
    kasOut[lg] = KASr;
    const ids = new Set();
    for (const [ci, ch] of C.entries()) {
      const cnt = [0, 0, 0];
      for (const L of ch.lessons) {
        if (ids.has(L.id)) P(L.id, 'duplicate lesson id'); ids.add(L.id);
        for (const [i, ex] of (L.ex || []).entries()) {
          const w = `${L.id} ex${i}`; const p = compile(cleanSrc(ex.ka), w); if (!p) continue; ex.ka = cleanSrc(ex.ka);
          const tr = KA.traceRun(p, ex.stdin || '', { maxTrace: 6000 }); if (tr.err && !ex.allowErr) P(w, 'example error: ' + tr.err); if (tr.trace.cut) P(w, `example trace too long (>${6000} steps) – make the data smaller`);
          if (ex.fn && !p.F[ex.fn]) P(w, 'example fn not found ' + ex.fn);
          await crossRun(p, ex.ka, ex.stdin || '', w, { allowNoErr: ex.allowErr });
        }
        const tasks = [];
        for (const [j, t] of L.tasks.entries()) {
          ntask++; cnt[t.l - 1]++;
          const w = `${L.id} t${j} (${t.t}${t.kind ? '/' + t.kind : ''})`;
          try { tasks.push(await buildTask(t, `${L.id}-${j}`, w)); } catch (e) { P(w, 'crashed: ' + (e.stack || e)); }
        }
        L.tasks = tasks;
      }
      if (lg === 'pl') stats.push(`${String(ci + 1).padStart(2, '0')} ${ch.id}: ${ch.lessons.length} lessons, tasks ${cnt.join('/')} = ${cnt[0] + cnt[1] + cnt[2]}`);
      const tot = cnt[0] + cnt[1] + cnt[2]; if (tot < 30 && !ONLY && lg === 'pl') P(ch.id, `only ${tot} tasks`);
    }
    out[lg] = C;
  }
  R.close();
  console.log(stats.join('\n') + `\n${ntask / 2} tasks · engine runs: ${engineRuns} · ${Math.round((Date.now() - t0) / 1000)} s`);
  if (problems.length) { console.log(`\n${problems.length} problem(s):`); problems.slice(0, 200).forEach(p => console.log(' - ' + p)); process.exit(1); }
  const eng = '// GENERATED by tools/build.js from python/kapitest.py – do not edit by hand\nwindow.KT_PY = ' + JSON.stringify(fs.readFileSync(path.join(ROOT, 'python', 'kapitest.py'), 'utf8')) + ';\n';
  const js = '// GENERATED by tools/build.js – do not edit by hand. Edit content/*.js and run: node tools/build.js\nwindow.COURSE = ' + JSON.stringify(out) + ';\nwindow.KAS = ' + JSON.stringify(kasOut) + ';\n';
  const cur = p => { try { return fs.readFileSync(path.join(ROOT, 'js', 'data', p), 'utf8'); } catch (e) { return ''; } };
  if (CHECK) { if (!ONLY && cur('course.js') !== js) { console.log('js/data/course.js is not up to date – run: node tools/build.js'); process.exit(1); } console.log('OK'); }
  else if (!ONLY && !FAST) { fs.mkdirSync(path.join(ROOT, 'js', 'data'), { recursive: true }); fs.writeFileSync(path.join(ROOT, 'js', 'data', 'course.js'), js); fs.writeFileSync(path.join(ROOT, 'js', 'data', 'engines.js'), eng); console.log('written js/data/course.js', Math.round(js.length / 1024) + ' KB'); }
  else console.log('OK (nothing written)');
  process.exit(0);
})();
const stats = [];
