/* ===== KapiAlgo: odtwarzacz algorytmu krok po kroku (animacje w teorii) =====
   KA.mountPlayer(el, { src, fn, stdin, viz, L: 'cs', lg: 'pl', hl: (code, lang) => html, words }) – buduje widżet w el.
   Ślad wykonania pochodzi z interpretera KA (ten sam algorytm, z którego powstał kod w 4 językach), więc podświetlana
   linia kodu, blok schematu, krok listy i stan zmiennych zawsze się zgadzają.
   viz: { bars: ['t'] – tablice jako słupki, ptr: ['i','j'] – wskaźniki pod komórkami, grid: 'sito' – siatka (sito),
          graph: { m: 'g', dist: 'd', vis: 'odw', names: 'ABC…' }, tree: { key, left, right, root }, stack: { a, top },
          queue: { a, head, tail }, text: ['s'] – napisy jako komórki }                                              */
(function (G) {
  'use strict';
  const KA = G.KA;
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const PL = {
    pl: { code: 'Kod', pseudo: 'Pseudokod', flow: 'Schemat blokowy', steps: 'Lista kroków', vars: 'Zmienne', stack: 'Stos wywołań', out: 'Wyjście (konsola)', input: 'Dane wejściowe', rerun: 'Uruchom z tymi danymi', speed: 'Szybkość', step: 'krok', of: 'z', play: 'Odtwórz', pause: 'Pauza', next: 'Następny krok', prev: 'Poprzedni krok', start: 'Od początku', end: 'Na koniec', done: 'Koniec algorytmu', err: 'Błąd', data: 'Dane algorytmu', none: '—', cut: 'Animacja pokazuje tylko początek – algorytm wykonał bardzo dużo kroków.', ret: 'zwraca', calls: 'wywołuje', dedit: 'Dane przykładu – zmień je i uruchom algorytm ponownie', apply: 'Uruchom z nowymi danymi', restore: 'Przywróć dane z przykładu', badData: 'Tych danych nie da się użyć', dHint: 'Tablice zapisuj w nawiasach [ ], napisy w cudzysłowie " ".' },
    en: { code: 'Code', pseudo: 'Pseudocode', flow: 'Flowchart', steps: 'List of steps', vars: 'Variables', stack: 'Call stack', out: 'Output (console)', input: 'Input data', rerun: 'Run with this input', speed: 'Speed', step: 'step', of: 'of', play: 'Play', pause: 'Pause', next: 'Next step', prev: 'Previous step', start: 'From the start', end: 'To the end', done: 'End of the algorithm', err: 'Error', data: 'Algorithm data', none: '—', cut: 'The animation shows only the beginning – the algorithm made very many steps.', ret: 'returns', calls: 'calls', dedit: 'Example data – change it and run the algorithm again', apply: 'Run with the new data', restore: 'Restore the example data', badData: 'This data cannot be used', dHint: 'Write arrays in brackets [ ], strings in quotes " ".' },
  };
  const SPEEDS = [0.25, 0.5, 1, 1.5, 2, 3, 4];
  const players = {}; let pid = 0;
  const baseId = n => String(n).replace(/:back$/, '');
  const fnOf = n => { const m = /^f_(\w+):/.exec(n); return m ? m[1] : null; };
  function show(v, t) {
    if (Array.isArray(v)) return '[' + v.map(x => show(x)).join(', ') + ']';
    if (typeof v === 'string') return t === 'char' || v.length === 1 && t !== 'string' ? "'" + v + "'" : '"' + v + '"';
    if (typeof v === 'boolean') return v ? 'true' : 'false';
    if (typeof v === 'number') return Number.isInteger(v) && t !== 'double' ? String(v) : String(+v.toFixed(4));
    return v === undefined ? '?' : String(v);
  }

  /* ---------- dane przykładu do edycji: literały w main (deklaracje i argumenty wywołań funkcji) ---------- */
  function isLit(x) {
    x = x.trim(); if (!x) return false;
    if (/^-?\d+(\.\d+)?$/.test(x) || /^(true|false)$/.test(x) || /^'(\\.|[^'\\])'$/.test(x) || /^"(\\.|[^"\\])*"$/.test(x)) return true;
    if (x[0] !== '[' || x[x.length - 1] !== ']') return false;
    const rest = x.replace(/"(\\.|[^"\\])*"/g, '0').replace(/'(\\.|[^'\\])'/g, '0').replace(/\b(true|false)\b/g, '0');
    return /^[\[\]\s,\-\d.]*$/.test(rest);
  }
  function splitArgs(str) { // podział po przecinkach najwyższego poziomu, z pozycjami
    const out = []; let d = 0, q = null, st = 0;
    for (let i = 0; i <= str.length; i++) {
      const c = str[i];
      if (q) { if (c === '\\') i++; else if (c === q) q = null; continue; }
      if (c === '"' || c === "'") { q = c; continue; }
      if (c === '(' || c === '[') d++; else if (c === ')' || c === ']') d--;
      else if ((c === ',' && d === 0) || i === str.length) { out.push([st, i]); st = i + 1; }
    }
    return out;
  }
  KA.dataFields = function (src) {
    const lines = src.split('\n'); const fns = {};
    lines.forEach(l => { const m = /^func (\w+)\(([^)]*)\)/.exec(l); if (m) fns[m[1]] = m[2].split(',').map(p => p.split(':')[0].trim()).filter(Boolean); });
    const mi = lines.findIndex(l => /^main\s*$/.test(l)); if (mi < 0) return [];
    const F = [];
    for (let i = mi + 1; i < lines.length; i++) {
      const l = lines[i]; if (/^\S/.test(l)) break;
      if (!/^    \S/.test(l)) continue;
      const dm = /^    (\w+): ([^=]+?) = (.+)$/.exec(l);
      if (dm && isLit(dm[3])) { const st = l.length - dm[3].length; F.push({ line: i, s: st, e: l.length, label: dm[1], v: dm[3].trim() }); continue; }
      const re = /\b(\w+)\(/g; let m;
      while ((m = re.exec(l))) {
        if (!fns[m[1]]) continue;
        let d = 1, j = m.index + m[0].length, q = null;
        for (; j < l.length && d; j++) { const c = l[j]; if (q) { if (c === '\\') j++; else if (c === q) q = null; continue; } if (c === '"' || c === "'") q = c; else if (c === '(') d++; else if (c === ')') d--; }
        const a0 = m.index + m[0].length, inner = l.slice(a0, j - 1);
        splitArgs(inner).forEach(([x, y], k) => { const raw = inner.slice(x, y); if (isLit(raw)) { const lead = raw.length - raw.trimStart().length; F.push({ line: i, s: a0 + x + lead, e: a0 + x + lead + raw.trim().length, label: m[1] + ': ' + (fns[m[1]][k] || '#' + (k + 1)), v: raw.trim() }); } });
      }
    }
    return F;
  };
  KA.withData = function (src, F, vals) {
    const lines = src.split('\n');
    F.map((f, i) => [f, vals[i]]).sort((a, b) => a[0].line - b[0].line || b[0].s - a[0].s).forEach(([f, v]) => { const l = lines[f.line]; lines[f.line] = l.slice(0, f.s) + String(v).trim() + l.slice(f.e); });
    return lines.join('\n');
  };
  KA.mountPlayer = function (el, o) {
    const id = 'kp' + (++pid); const W = PL[o.lg] || PL.pl;
    const P = { id, o, W, el, k: 0, timer: null, speed: o.speed || 1, tab: o.tab || 'code', stdin: o.stdin || '' };
    players[id] = P; el.dataset.player = id;
    build(P); return P;
  };
  KA.stopPlayers = () => { Object.values(players).forEach(P => { clearInterval(P.timer); P.timer = null; }); };
  KA.disposePlayers = () => { for (const k in players) { clearInterval(players[k].timer); if (!document.body.contains(players[k].el)) delete players[k]; } };
  function build(P) {
    const o = P.o; const W = P.W;
    try { P.prog = KA.compile(o.src); } catch (e) { P.el.innerHTML = `<div class="ap-err">${esc(e.message)}</div>`; return; }
    run(P);
    P.code = KA.emit(P.prog, o.L); P.pseudo = KA.pseudo(P.prog, o.lg);
    P.flows = {}; P.stepsL = {};
    const reads = /read_/.test(o.src);
    P.fields = KA.dataFields(o.src);
    const tabs = [['code', W.code + ' · ' + (o.Lname || o.L)], ['pseudo', W.pseudo], ['flow', W.flow], ['steps', W.steps]];
    P.el.innerHTML = `<div class="ap">
<div class="ap-bar">
 <button class="pbtn ghost" data-pa="start" title="${W.start}">⏮</button><button class="pbtn ghost" data-pa="prev" title="${W.prev}">◀</button>
 <button class="pbtn" data-pa="play" title="${W.play}">▶</button><button class="pbtn ghost" data-pa="next" title="${W.next}">▶|</button><button class="pbtn ghost" data-pa="end" title="${W.end}">⏭</button>
 <span class="ap-st" data-pr="st"></span>
 <label class="ap-speed">🐢 <input type="range" min="0" max="${SPEEDS.length - 1}" step="1" value="${SPEEDS.indexOf(P.speed) < 0 ? 2 : SPEEDS.indexOf(P.speed)}" data-pr="speed" aria-label="${W.speed}"> 🐇 <b data-pr="spv">${P.speed}×</b></label>
</div>
${P.fields.length ? `<details class="ap-in ap-dedit" ${o.openData ? 'open' : ''}><summary>✏️ ${W.dedit}</summary><div class="ap-fields">${P.fields.map((f, i) => (f.v.length > 28 ? `<label class="wide"><span>${esc(f.label)}</span><textarea class="inp sm" data-pf="${i}" rows="${Math.min(6, 1 + Math.floor(f.v.length / 90))}" spellcheck="false">${esc(f.v)}</textarea></label>` : `<label><span>${esc(f.label)}</span><input class="inp sm" data-pf="${i}" value="${esc(f.v)}" spellcheck="false"></label>`)).join('')}</div><div class="muted" style="font-size:12px">${W.dHint}</div><div class="row-btns"><button class="btn sm pri" data-pa="apply">↻ ${W.apply}</button>${o.origSrc && o.origSrc !== o.src ? `<button class="btn sm ghost" data-pa="restore">↺ ${W.restore}</button>` : ''}<span class="bad" data-pr="derr"></span></div></details>` : ''}
${reads ? `<div class="ap-in"><label>⌨ ${W.input}</label><textarea rows="2" data-pr="stdin" spellcheck="false">${esc(P.stdin)}</textarea><button class="btn sm" data-pa="rerun">↻ ${W.rerun}</button></div>` : ''}
<div class="ap-tabs">${tabs.map(([k, n]) => `<button class="${P.tab === k ? 'on' : ''}" data-pt="${k}">${n}</button>`).join('')}</div>
<div class="ap-grid"><div class="ap-view" data-pr="view"></div><div class="ap-side"><div class="ap-box"><div class="ap-h">🧮 ${W.vars}</div><div data-pr="vars"></div></div><div class="ap-box"><div class="ap-h">📚 ${W.stack}</div><div data-pr="stack"></div></div></div></div>
<div class="ap-box ap-data" data-pr="databox"><div class="ap-h">📊 ${W.data}</div><div data-pr="data"></div></div>
<div class="ap-box"><div class="ap-h">🖥️ ${W.out}</div><pre class="ap-out" data-pr="out"></pre></div>
${P.trace && P.trace.cut ? `<div class="muted" style="font-size:12px">${W.cut}</div>` : ''}
</div>`;
    P.$ = k => P.el.querySelector(`[data-pr="${k}"]`);
    const root = P.el.firstElementChild;
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-pa],[data-pt]'); if (!b || !root.contains(b)) return;
      if (b.dataset.pt) { P.tab = b.dataset.pt; P.el.querySelectorAll('[data-pt]').forEach(x => x.classList.toggle('on', x === b)); renderView(P); update(P); return; }
      act(P, b.dataset.pa);
    });
    root.addEventListener('input', e => {
      if (e.target.dataset.pr === 'speed') { P.speed = SPEEDS[+e.target.value]; P.$('spv').textContent = P.speed + '×'; if (P.timer) { pause(P); play(P); } }
      if (e.target.dataset.pr === 'stdin') P.stdin = e.target.value;
    });
    renderView(P); update(P);
  }
  function run(P) {
    const r = KA.traceRun(P.prog, P.stdin, { maxTrace: 6000 });
    P.res = r; P.trace = r.trace; P.k = 0;
  }
  function act(P, a) {
    const n = P.trace.length;
    if (a === 'play') { if (P.timer) pause(P); else { if (P.k >= n - 1) P.k = 0; play(P); } return; }
    pause(P);
    if (a === 'next') P.k = Math.min(n - 1, P.k + 1);
    if (a === 'prev') P.k = Math.max(0, P.k - 1);
    if (a === 'start') P.k = 0;
    if (a === 'end') P.k = n - 1;
    if (a === 'rerun') { run(P); renderView(P); }
    if (a === 'apply' || a === 'restore') { setData(P, a); return; }
    update(P);
  }
  function setData(P, a) {
    const o = P.o; const orig = o.origSrc || o.src;
    let src = orig;
    if (a === 'apply') {
      const vals = P.fields.map((f, i) => { const inp = P.el.querySelector(`[data-pf="${i}"]`); return inp ? inp.value : f.v; });
      src = KA.withData(o.src, P.fields, vals);
      let err = null;
      try { const pr = KA.compile(src); const r = KA.traceRun(pr, P.stdin, { maxTrace: 10 }); if (r.err && r.trace.length <= 1) err = r.err; } catch (e) { err = e.message; }
      if (err) { const d = P.$('derr'); if (d) d.textContent = '⚠ ' + P.W.badData + ': ' + String(err).replace(/\s*\(KA line \d+\)/g, ''); return; }
    }
    P.o = Object.assign({}, o, { src, origSrc: orig, openData: true, tab: P.tab, speed: P.speed });
    if (o.onSrc) o.onSrc(src === orig ? null : src);
    build(P);
  }
  function play(P) {
    const b = P.el.querySelector('[data-pa="play"]'); if (b) { b.textContent = '⏸'; b.title = P.W.pause; }
    P.timer = setInterval(() => {
      if (!document.body.contains(P.el)) { pause(P); return; }
      if (P.k >= P.trace.length - 1) { pause(P); return; }
      P.k++; update(P);
    }, Math.max(60, 900 / P.speed));
  }
  function pause(P) { clearInterval(P.timer); P.timer = null; const b = P.el.querySelector('[data-pa="play"]'); if (b) { b.textContent = '▶'; b.title = P.W.play; } }
  function curFn(P) { const s = P.trace[P.k]; if (!s) return P.o.fn || 'main'; const top = s.st[s.st.length - 1]; return top ? top.f : (P.o.fn || 'main'); }
  function flowOf(P, f) { if (!P.flows[f]) { try { P.flows[f] = KA.flow(P.prog, f, P.o.lg); } catch (e) { P.flows[f] = null; } } return P.flows[f]; }
  function stepsOf(P, f) { if (!P.stepsL[f]) P.stepsL[f] = KA.steps(P.prog, f, P.o.lg); return P.stepsL[f]; }
  function renderView(P) {
    const v = P.$('view'); if (!v) return; const hl = P.o.hl || (c => esc(c));
    if (P.tab === 'code' || P.tab === 'pseudo') {
      const code = P.tab === 'code' ? P.code.code : P.pseudo.code;
      const lines = (P.tab === 'code' ? hl(code, P.o.L) : esc(code)).split('\n');
      v.innerHTML = `<div class="ap-code ${P.tab}">${lines.map((l, i) => `<div class="ln" data-ln="${i + 1}"><i>${i + 1}</i>${l || ' '}</div>`).join('')}</div>`;
      P.viewFn = null;
    } else { v.innerHTML = ''; P.viewFn = null; }
  }
  function update(P) {
    const s = P.trace[P.k]; const W = P.W; if (!s) return;
    const n = P.trace.length; const last = P.k === n - 1;
    P.$('st').innerHTML = `${W.step} <b>${P.k + 1}</b> ${W.of} ${n}${last ? ` · <span class="${P.res.err ? 'bad' : 'ok'}">${P.res.err ? '⚠ ' + W.err + ': ' + esc(P.res.err) : '✔ ' + W.done}</span>` : ''}`;
    const node = baseId(s.n); const v = P.$('view');
    // widok: kod / pseudokod – podświetlona linia
    if (P.tab === 'code' || P.tab === 'pseudo') {
      const map = P.tab === 'code' ? P.code.map : P.pseudo.map; const ln = map[node];
      v.querySelectorAll('.ln.cur').forEach(x => x.classList.remove('cur'));
      if (ln) { const e = v.querySelector(`.ln[data-ln="${ln}"]`); if (e) { e.classList.add('cur'); scrollInto(v, e); } }
    } else if (P.tab === 'flow') {
      const f = fnOf(node) || curFn(P);
      if (P.viewFn !== f) { const F = flowOf(P, f); v.innerHTML = F ? `<div class="ap-flow">${KA.flowSVG(F)}</div>` : ''; P.viewFn = f; }
      v.querySelectorAll('.fb.hl').forEach(x => x.classList.remove('hl'));
      const e = v.querySelector(`.fb[data-node="${CSS.escape(node)}"]`); if (e) { e.classList.add('hl'); scrollInto(v, e); }
    } else {
      const f = fnOf(node) || curFn(P); const st = stepsOf(P, f);
      if (P.viewFn !== f) { v.innerHTML = `<div class="ap-code steps">${st.head ? `<div class="ap-sh">${esc(st.head)}:</div>` : ''}${st.lines.map((l, i) => `<div class="ln" data-ln="${i + 1}">${esc(l)}</div>`).join('')}</div>`; P.viewFn = f; }
      v.querySelectorAll('.ln.cur').forEach(x => x.classList.remove('cur'));
      const k = st.map[node]; if (k) { const e = v.querySelector(`.ln[data-ln="${k}"]`); if (e) { e.classList.add('cur'); scrollInto(v, e); } }
    }
    // zmienne bieżącej funkcji
    const top = s.st[s.st.length - 1] || { vars: {} }; const prev = P.trace[P.k - 1]; const ptop = prev && prev.st.length === s.st.length ? prev.st[prev.st.length - 1] : null;
    const names = Object.keys(top.vars);
    P.$('vars').innerHTML = names.length ? `<table class="ap-vars">${names.map(k => { const x = top.vars[k]; const ch = ptop && ptop.f === top.f && (!ptop.vars[k] || JSON.stringify(ptop.vars[k].v) !== JSON.stringify(x.v)); return `<tr class="${ch ? 'chg' : ''}"><td>${esc(k)}</td><td>${esc(show(x.v, x.t))}</td></tr>`; }).join('')}</table>` : `<span class="muted">${W.none}</span>`;
    P.$('stack').innerHTML = s.st.slice().reverse().map((fr, i) => `<div class="ap-fr ${i === 0 ? 'top' : ''}">${esc(fr.f)}(${Object.entries(fr.vars).slice(0, (P.prog.F[fr.f] || { params: [] }).params.length).map(([k, x]) => esc(k + '=' + show(x.v, x.t))).join(', ')})</div>`).join('') + (s.ret !== undefined ? `<div class="ap-ret">↩ ${W.ret} ${esc(show(s.ret))}</div>` : '');
    P.$('out').textContent = P.res.out.slice(0, s.out) || '';
    // dane: tablice, napisy, graf, drzewo, stos, kolejka
    const html = dataView(P, s, top);
    P.$('databox').style.display = html ? '' : 'none'; P.$('data').innerHTML = html;
  }
  function scrollInto(box, e) { const bt = box.getBoundingClientRect(), et = e.getBoundingClientRect(); if (et.top < bt.top || et.bottom > bt.bottom) box.scrollTop += (et.top - bt.top) - box.clientHeight / 3; if (et.left < bt.left || et.right > bt.right) box.scrollLeft += (et.left - bt.left) - box.clientWidth / 3; }
  // zmienne widoczne do wizualizacji: bieżąca funkcja + tablice z niższych ramek (tablice przekazane do funkcji to te same obiekty)
  function dataView(P, s, top) {
    const vz = P.o.viz || {}; const acc = s.acc || []; let h = '';
    const frames = s.st; const all = {}; frames.forEach(fr => Object.entries(fr.vars).forEach(([k, x]) => { all[k] = x; }));
    Object.entries(top.vars).forEach(([k, x]) => { all[k] = x; });
    const ptrs = vz.ptr || ['i', 'j', 'k', 'lewy', 'prawy', 'srodek', 'lo', 'hi', 'mid', 'p', 'q', 'l', 'r', 'min_i', 'poz', 'w'];
    const intVar = n => all[n] && (all[n].t === 'int') ? all[n].v : null;
    const touched = (name, i) => acc.filter(a => a.a === name && a.i[0] === i);
    if (vz.graph) return graphView(all, vz.graph, acc);
    if (vz.tree) h += treeView(all, vz.tree);
    if (vz.stack) { const a = all[vz.stack.a]; const top2 = intVar(vz.stack.top); if (a) h += `<div class="ap-stk">${a.v.map((x, i) => i < (top2 === null ? a.v.length : top2) ? `<div class="${i === top2 - 1 ? 'top' : ''}">${esc(show(x))}</div>` : '').reverse().join('')}<div class="lbl">${esc(vz.stack.a)} · ${esc(vz.stack.top)} = ${top2}</div></div>`; }
    if (vz.queue) { const a = all[vz.queue.a]; const hd = intVar(vz.queue.head), tl = intVar(vz.queue.tail); if (a) h += `<div class="ap-q">${a.v.map((x, i) => `<div class="${i >= hd && i < tl ? 'in' : 'out'} ${i === hd ? 'hd' : ''} ${i === tl - 1 ? 'tl' : ''}"><b>${esc(show(x))}</b><small>${i}</small></div>`).join('')}<div class="lbl">${esc(vz.queue.head)} = ${hd}, ${esc(vz.queue.tail)} = ${tl}</div></div>`; }
    const skip = new Set([vz.stack && vz.stack.a, vz.queue && vz.queue.a, vz.tree && vz.tree.key, vz.tree && vz.tree.left, vz.tree && vz.tree.right].filter(Boolean));
    const seen = new Set();
    for (const [name, x] of Object.entries(all)) {
      if (skip.has(name)) continue;
      const arr = Array.isArray(x.v) ? x.v : (x.t === 'string' && (vz.text || []).includes(name) ? x.v.split('') : null);
      if (!arr) continue; if (Array.isArray(x.v) && seen.has(x.v)) continue; seen.add(x.v);
      if (Array.isArray(arr[0])) { h += matrixView(name, arr, acc); continue; }
      const isBars = (vz.bars || []).includes(name) && arr.every(v => typeof v === 'number');
      const isGrid = vz.grid === name;
      const pmap = {}; ptrs.forEach(p => { const v2 = intVar(p); if (v2 !== null && v2 >= 0 && v2 <= arr.length && p !== name) (pmap[v2] = pmap[v2] || []).push(p); });
      const mx = Math.max(1, ...arr.map(v => (typeof v === 'number' ? Math.abs(v) : 0)));
      const cells = arr.map((v, i) => {
        const t = touched(name, i); const cls = t.some(a => a.w) ? 'w' : t.length ? 'r' : '';
        if (isGrid) return `<div class="gcell ${v === true || v === 1 ? 'on' : v === false || v === 0 ? 'off' : ''} ${cls}"><b>${i}</b></div>`;
        if (isBars) return `<div class="bar ${cls}"><span style="height:${Math.round(8 + 92 * Math.abs(v) / mx)}%"></span><b>${esc(show(v))}</b><small>${i}</small><em>${(pmap[i] || []).join(' ')}</em></div>`;
        return `<div class="cell ${cls}"><b>${esc(show(v, x.t.replace('[]', '')))}</b><small>${i}</small><em>${(pmap[i] || []).join(' ')}</em></div>`;
      }).join('');
      const tailPtr = pmap[arr.length] ? `<div class="cell ghost"><b></b><small>${arr.length}</small><em>${pmap[arr.length].join(' ')}</em></div>` : '';
      h += `<div class="ap-arr"><div class="ap-an">${esc(name)}</div><div class="${isBars ? 'bars' : isGrid ? 'grid' : 'cells'}">${cells}${isBars ? '' : tailPtr}</div></div>`;
    }
    return h;
  }
  function matrixView(name, m, acc) {
    const t = (i, j) => acc.filter(a => a.a === name && a.i[0] === i && a.i[1] === j);
    return `<div class="ap-arr"><div class="ap-an">${esc(name)}</div><table class="ap-mx"><tr><th></th>${m[0].map((_, j) => `<th>${j}</th>`).join('')}</tr>${m.map((r, i) => `<tr><th>${i}</th>${r.map((v, j) => { const a = t(i, j); return `<td class="${a.some(x => x.w) ? 'w' : a.length ? 'r' : ''}">${esc(show(v))}</td>`; }).join('')}</tr>`).join('')}</table></div>`;
  }
  function graphView(all, g, acc) {
    const M = all[g.m]; if (!M) return ''; const m = M.v; const n = m.length; const R = 110, cx = 150, cy = 135;
    const pos = i => [cx + R * Math.cos(-Math.PI / 2 + 2 * Math.PI * i / n), cy + R * Math.sin(-Math.PI / 2 + 2 * Math.PI * i / n)];
    const names = g.names || 'ABCDEFGHIJKLMNOP';
    const vis = g.vis && all[g.vis] ? all[g.vis].v : null; const dist = g.dist && all[g.dist] ? all[g.dist].v : null;
    const cur = g.cur && all[g.cur] ? all[g.cur].v : null;
    const used = new Set(acc.filter(a => a.a === g.m).map(a => a.i.join(',')));
    let e = ''; const weighted = g.weights === true || (g.weights !== false && m.some(r => r.some(x => typeof x === 'number' && x > 1)));
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if (!m[i][j] || (j < i && m[j][i] === m[i][j] && !g.directed)) continue;
      const [x1, y1] = pos(i), [x2, y2] = pos(j); const on = used.has(i + ',' + j) || used.has(j + ',' + i);
      e += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ge ${on ? 'on' : ''}"/>${weighted ? `<text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 - 3}" class="gw">${m[i][j]}</text>` : ''}`;
    }
    const nodes = m.map((_, i) => { const [x, y] = pos(i); const v = vis && (vis[i] === true || vis[i] === 1); return `<g class="gn ${v ? 'vis' : ''} ${cur === i ? 'cur' : ''}"><circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y + 5}">${names[i] || i}</text>${dist ? `<text x="${x}" y="${y + 32}" class="gd">${dist[i] >= 1000000 ? '∞' : dist[i]}</text>` : ''}</g>`; }).join('');
    return `<svg class="ap-graph" viewBox="0 0 300 290" width="300" height="290">${e}${nodes}</svg>` + Object.entries(all).filter(([k, x]) => Array.isArray(x.v) && !Array.isArray(x.v[0]) && k !== g.m).map(([k, x]) => `<div class="ap-arr"><div class="ap-an">${esc(k)}</div><div class="cells">${x.v.map((v, i) => `<div class="cell"><b>${v >= 1000000 ? '∞' : esc(show(v))}</b><small>${names[i] || i}</small></div>`).join('')}</div></div>`).join('');
  }
  function treeView(all, t) {
    const K = all[t.key], Lf = all[t.left], Rt = all[t.right]; const root = all[t.root] ? all[t.root].v : 0; if (!K || !Lf || !Rt) return '';
    const pts = []; let maxD = 0;
    const place = (i, d, x0, x1) => { if (i < 0 || i >= K.v.length || d > 8) return; pts.push({ i, d, x: (x0 + x1) / 2 }); maxD = Math.max(maxD, d); place(Lf.v[i], d + 1, x0, (x0 + x1) / 2); place(Rt.v[i], d + 1, (x0 + x1) / 2, x1); };
    place(root, 0, 0, 320);
    const P2 = {}; pts.forEach(p => { P2[p.i] = p; });
    const cur = t.cur && all[t.cur] ? all[t.cur].v : null;
    const lines = pts.map(p => [Lf.v[p.i], Rt.v[p.i]].filter(c => P2[c]).map(c => `<line x1="${p.x}" y1="${p.d * 52 + 22}" x2="${P2[c].x}" y2="${P2[c].d * 52 + 22}" class="ge"/>`).join('')).join('');
    const nodes = pts.map(p => `<g class="gn ${cur === p.i ? 'cur' : ''}"><circle cx="${p.x}" cy="${p.d * 52 + 22}" r="16"/><text x="${p.x}" y="${p.d * 52 + 27}">${esc(show(K.v[p.i]))}</text></g>`).join('');
    return `<svg class="ap-graph" viewBox="0 0 320 ${maxD * 52 + 48}" width="320" height="${maxD * 52 + 48}">${lines}${nodes}</svg>`;
  }
})(typeof window !== 'undefined' ? window : globalThis);
