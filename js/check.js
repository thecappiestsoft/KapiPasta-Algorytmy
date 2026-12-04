/* ===== KapiCheck (Algorytmy): sprawdzanie zadań – ten sam kod w przeglądarce (js/app.js) i w tools/build.js =====
   E = silnik języka: { script(files, main, stdin) -> { out, err?, file?, line? } }                                  */
(function (G) {
  'use strict';
  const norm = s => String(s === undefined || s === null ? '' : s).replace(/\r/g, '').split('\n').map(l => l.replace(/\s+$/, '')).join('\n').replace(/\n+$/, '');
  const T = (pl, en, lg) => (lg === 'en' ? en : pl);
  // linie do ułożenia (zadania „ułóż w kolejności”)
  function orderLines(KA, prog, as, lg, fn) {
    if (as === 'steps') return KA.steps(prog, fn || 'main', lg).lines.map(l => l.replace(/^[A-Z]\d+:\s*/, ''));
    if (as === 'pseudo') return KA.pseudo(prog, lg, fn ? { only: [fn] } : {}).code.split('\n').filter(l => l.trim());
    return [];
  }
  // „napisz funkcję”: kod ucznia + ukryty program wywołujący; exp – oczekiwane wyjście (linia na przypadek)
  async function fnTask(KA, t, src, L, E, exp, lg) {
    const fake = { F: { [t.fnsig.name]: t.fnsig } };
    const f = KA.checkFile(fake, t.fnsig.name, t.cases, L, src);
    const r = await E.script({ [f.file]: f.code }, f.file, '');
    const res = { ok: false, run: r, cases: [], off: f.off, file: f.file };
    if (r.internal) { res.msg = r.err; return res; }
    const got = norm(r.out).split('\n'), want = norm(exp).split('\n');
    t.cases.forEach((c, i) => res.cases.push({ ok: !r.err && got[i] === want[i], got: got[i], want: want[i], c }));
    if (r.err) { res.err = r.err; res.line = r.line && r.line > f.off ? r.line - f.off : null; res.inHarness = r.line && (r.line <= f.off || r.line > f.off + src.split('\n').length); return res; }
    res.ok = res.cases.every(x => x.ok); return res;
  }
  // „napisz program”: uruchom dla każdego zestawu danych, porównaj z oczekiwanym wyjściem
  async function progTask(t, src, L, E, exp, file) {
    const res = { ok: true, cases: [] };
    for (let i = 0; i < t.stdins.length; i++) {
      const r = await E.script({ [file]: src }, file, t.stdins[i]);
      const ok = !r.err && !r.internal && norm(r.out) === norm(exp[i]);
      res.cases.push({ ok, got: r.out, want: exp[i], err: r.err, line: r.line, stdin: t.stdins[i] });
      if (!ok) { res.ok = false; if (r.err) break; }
    }
    return res;
  }
  const api = { norm, orderLines, fnTask, progTask, T };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else G.KCheck = api;
})(typeof window !== 'undefined' ? window : globalThis);
