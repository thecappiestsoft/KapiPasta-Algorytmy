/* ===== KapiPasta - Algorytmy: widoki lekcji i zadań (nadpisują ogólne widoki z js/app.js) =====
   Algorytmy w danych kursu są zapisane w KapiAlgo (KA); kod w języku kursu, pseudokod, schemat blokowy i lista kroków
   powstają tutaj z tego samego opisu (js/algo/*.js) – dokładnie tak samo jak w tools/build.js, który je sprawdził. */
const KAC = new Map();
function kaProg(src, lenient) { const k = (lenient ? 'L|' : '') + src; if (!KAC.has(k)) { try { KAC.set(k, KA.compile(src, lenient ? { lenient: true } : undefined)); } catch (e) { console.error(e, src); KAC.set(k, null); } } return KAC.get(k); }
const kaFile = () => KA.FILE[S.course];
const LANGHL = { cpp: 'cpp', cs: 'cs', java: 'java', py: 'py' };
function kaCodeOf(src, o = {}) { const p = kaProg(src, o.lenient); if (!p) return { code: '// ?', map: {} }; return KA.emit(p, S.course, o); }
const flowWords = () => (S.lang === 'en' ? 'en' : 'pl');
/* ---------- reprezentacje: kod / pseudokod / schemat / lista kroków ---------- */
function reprHtml(src, as, o = {}) {
  const p = kaProg(src, o.lenient); if (!p) return '<div class="muted">?</div>';
  const fn = o.fn && p.F[o.fn] ? o.fn : null;
  if (as === 'code') { const e = KA.emit(p, S.course, fn ? { mode: 'funcs', only: [fn], blanks: o.blanks } : { blanks: o.blanks }); return codeBlock(e.code, { title: kaFile(), cls: o.cls || '' }); }
  if (as === 'pseudo') { const e = KA.pseudo(p, flowWords(), fn ? { only: [fn], blanks: o.blanks } : { blanks: o.blanks }); return `<div class="code pseudo ${o.cls || ''}"><div class="code-head">📝 <span>${tr('r_pseudo')}</span></div><div class="code-body"><div class="gutter">${e.code.split('\n').map((_, i) => `<div>${i + 1}</div>`).join('')}</div><div class="lines">${e.code.split('\n').map((l, i) => `<div class="ln" data-ln="${i}">${pseudoHl(l) || ' '}</div>`).join('')}</div></div></div>`; }
  if (as === 'flow') { const F = KA.flow(p, fn || 'main', flowWords(), { blanks: o.blanks }); return `<div class="flowbox ${o.cls || ''}">${KA.flowSVG(F)}</div>`; }
  if (as === 'steps') { const st = KA.steps(p, fn || 'main', flowWords()); return `<div class="stepsbox ${o.cls || ''}">${st.head ? `<div class="sh">${esc(st.head)}:</div>` : ''}${st.lines.map(l => `<div>${stepHl(l)}</div>`).join('')}</div>`; }
  if (as === 'tabs') {
    const id = 'rt' + Math.random().toString(36).slice(2, 8); const cur = V.rtab || 'code';
    const tabs = [['code', '💻 ' + CINFO[S.course].name], ['pseudo', '📝 ' + tr('r_pseudo')], ['flow', '🔷 ' + tr('r_flow')], ['steps', '🔢 ' + tr('r_steps')]];
    return `<div class="rtabs" id="${id}"><div class="ap-tabs">${tabs.map(([k, n]) => `<button class="${cur === k ? 'on' : ''}" data-act="rtab" data-a="${k}">${n}</button>`).join('')}</div>${tabs.map(([k]) => `<div class="rpane" data-pane="${k}" ${k === cur ? '' : 'hidden'}>${reprHtml(src, k, o)}</div>`).join('')}</div>`;
  }
  return '';
}
const PKW = /\b(jeżeli|to|w przeciwnym razie|dopóki|wykonuj|dla|powtarzaj|zwróć|wypisz|wczytaj|funkcja|procedura|program główny|przerwij pętlę|if|then|else|while|do|for|repeat|return|print|read|function|procedure|main program|mod|div|i|lub|nie|and|or|not)\b/g;
function pseudoHl(l) { const e = esc(l); if (/^\s*\/\//.test(l)) return `<span class="c">${e}</span>`; return e.replace(/(&quot;[^&]*&quot;|"[^"]*")/g, '<span class="s">$1</span>').replace(PKW, '<span class="k">$1</span>').replace(/←/g, '<b class="arr">←</b>'); }
function stepHl(l) { return esc(l).replace(/^([KS]\d+:)/, '<b class="kn">$1</b>').replace(/\b([KS]\d+)\b/g, '<b class="kr">$1</b>'); }
function fillInserts(root) {
  (root || document).querySelectorAll('.ka-ins[data-ka]').forEach(el => { if (el.dataset.done) return; const k = kasOf(el.dataset.ka); if (!k) return; el.innerHTML = reprHtml(k.src, el.dataset.as, { fn: k.fn }); el.dataset.done = '1'; });
}
/* ---------- lekcja ---------- */
function lessonView() {
  const C = course(), ch = C[V.ci], L = ch && ch.lessons[V.li]; if (!L) { V.view = 'welcome'; return welcomeView(); }
  const ts = stageTasks(L), lp = lessonProg(L);
  const head = `<div class="crumb">// ${esc(chName(ch))} › ${esc(fname(V.ci, V.li, L))}</div><h1>${chIcon(ch)} ${W().les} ${V.ci + 1}.${V.li + 1}: ${esc(L.title)}</h1>
<div class="lesson-nav"><button class="${V.phase === 'theory' ? 'on' : ''}" data-act="phase" data-a="theory">📖 ${tr('theory')}</button><button class="${V.phase !== 'theory' ? 'on' : ''}" data-act="phase" data-a="tasks">🧩 ${tr('tasks')} (${lp.d}/${lp.n})</button></div>`;
  if (V.phase === 'theory') {
    let h = `<div class="readme">${L.theory}</div>`;
    if (L.more) h += S.stage >= 2 ? `<div class="readme more"><b>${tr('more')}</b>${L.more}</div>` : `<details class="readme more"><summary>${tr('more')}</summary>${L.more}</details>`;
    (L.ex || []).forEach((ex, i) => {
      h += `<h3>🎬 ${tr('animTitle')} ${i + 1}${ex.title ? ': ' + esc(ex.title) : ''}</h3>`;
      if (ex.cap) h += `<div class="excap">${capy({ size: 54 })}<div class="bubble">${ex.cap}</div></div>`;
      h += `<div class="algo-player" data-ex="${i}"></div><div class="row-btns"><button class="btn sm ghost" data-act="tryka" data-a="${i}">✏️ ${tr('tryIt')}</button></div>`;
    });
    h += `<div class="row-btns"><button class="btn pri" data-act="phase" data-a="tasks">${tr('toTasks', { n: ts.length })}</button></div>`;
    return `<div class="doc">${head}${h}</div>`;
  }
  if (V.phase === 'done') return `<div class="doc">${head}${doneView(L)}</div>`;
  if (!ts.length) return `<div class="doc">${head}<p class="muted">—</p></div>`;
  if (V.ti >= ts.length || V.ti < 0) V.ti = 0;
  const t = ts[V.ti];
  const dots = ts.map((x, i) => { const d = S.done[x.id]; return `<i class="${d && d.ok ? 'ok' : d && d.tries ? 'fail' : ''} ${i === V.ti ? 'cur' : ''}" data-act="gotask" data-a="${i}" title="${i + 1}"></i>`; }).join('');
  return `<div class="doc">${head}<div class="tprog">${dots}</div>${taskView(t, ts)}</div>`;
}
const TICO2 = t => ({ quiz: { out: '🖥️', val: '🔁', match: '🔀', fblank: '🔷' }[t.kind] || '❓', fill: '✍️', bug: '🐞', code: t.kind === 'prog' ? '📄' : '🛠️', order: '🔢', flow: '🧩' }[t.t]);
function typeChip(t) { const k = t.t === 'quiz' ? (t.kind ? 't_' + t.kind : 't_quizGen') : t.t === 'code' ? 't_' + t.kind : 't_' + t.t; return `<span class="chip acc">${TICO2(t)} ${tr(k)}</span>`; }
// kod startowy zadania „napisz” w języku kursu
function startCode(t) { if (!t._start) { const p = kaProg(t.start, true); t._start = p ? KA.emit(p, S.course, t.kind === 'fn' ? { mode: 'funcs' } : {}).code : ''; } return t._start; }
function curSrc(t) { const d = S.drafts[t.id]; return typeof d === 'string' ? d : startCode(t); }
function fileOfTask() { return kaFile(); }
function caseText(t, c) { const f = t.fnsig; return `${f.name}(${c.args.map((a, i) => argText(a, f.params[i].t)).join(', ')})`; }
function argText(v, t) { if (Array.isArray(v)) return '[' + v.map(x => argText(x, t.replace(/\[\]$/, ''))).join(', ') + ']'; if (t === 'string') return JSON.stringify(v); if (t === 'char') return "'" + v + "'"; return String(v); }
function stdinLabel(s) { return s.trim() ? s.trim().split('\n').join(' ⏎ ') : '—'; }
function taskView(t, ts) {
  const A = V.ans[t.id] || (V.ans[t.id] = {});
  const done = S.done[t.id] && S.done[t.id].ok;
  let h = `<div class="task"><div class="qh">${typeChip(t)}<span class="chip">${tr('q', { i: V.ti + 1, n: ts.length })}</span><span class="chip">${'●'.repeat(t.l)}${'○'.repeat(3 - t.l)}</span>${done ? `<span class="chip" style="color:var(--ok)">✔</span>${taskSec(t.id) ? `<span class="chip" title="${esc(tr('timeSpent'))}">⏱ ${fmtDur(taskSec(t.id))}</span>` : ''}` : `<span class="chip ttimer" id="ttimer" data-id="${t.id}" title="${esc(tr('timeLive'))}">⏱ ${fmtDur(liveSec(t.id))}</span>${awayOf(t.id).n ? `<span class="chip" id="tawaychip" title="${esc(tr('awayLive'))}">👀 ${awayOf(t.id).n}</span>` : ''}`}</div><div class="qt">${t.q || ''}</div>`;
  const lock = A.right;
  if (t.t === 'quiz') {
    if (t.kind === 'out' || t.kind === 'val' || (!t.kind && t.ka)) h += reprHtml(t.ka, t.show, { fn: t.kind === 'val' ? t.fn || t.call[0] : t.fn });
    if (t.kind === 'fblank') h += reprHtml(t.ka, t.show, { blanks: true, fn: t.fn });
    if (t.kind === 'match') h += `<div class="ctx-h">${tr('matchFrom_' + t.from)}</div>` + reprHtml(t.ka, t.from, { fn: t.fn });
    const rnd = seeded(t.id), order = t.opts.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    if (t.kind === 'match') {
      h += `<div class="ctx-h">${tr('matchTo_' + t.to)}</div><div class="mopts ${t.to === 'flow' ? 'flows' : ''}">${order.map((oi, k) => { const cls = (A.right || done) && isRightOpt(t, oi) ? 'right' : (A.wrong || []).includes(oi) ? 'wrong' : '';
        return `<button class="mopt ${cls}" data-act="quiz" data-a="${oi}" ${lock ? 'disabled' : ''}><span class="lt">${'ABCD'[k]}</span>${reprHtml(t.opts[oi], t.to, { cls: 'mini', fn: t.fn })}</button>`; }).join('')}</div>`;
    } else {
      const multi = t.opts.some(o => String(o).includes('\n'));
      h += `<div class="opts ${multi || t.kind === 'out' ? 'mono' : ''}">${order.map((oi, k) => { const cls = (A.right || done) && isRightOpt(t, oi) ? 'right' : (A.wrong || []).includes(oi) ? 'wrong' : '';
        return `<button class="opt ${cls}" data-act="quiz" data-a="${oi}" ${lock ? 'disabled' : ''}><span class="lt">${'ABCD'[k]}</span>${multi || t.kind === 'out' ? `<pre>${esc(t.opts[oi]) || '<i class="muted">(' + tr('emptyOut') + ')</i>'}</pre>` : t.kind === 'fblank' ? `<code>${esc(t.opts[oi])}</code>` : esc(t.opts[oi])}</button>`; }).join('')}</div>`;
    }
  } else if (t.t === 'fill') {
    const p = kaProg(t.ka);
    let src;
    if (t.show === 'pseudo') src = KA.pseudo(p, flowWords(), { blanks: true }).code; else src = KA.emit(p, S.course, { blanks: true }).code;
    const parts = src.split('___'); let html = '';
    parts.forEach((part, i) => { html += t.show === 'pseudo' ? part.split('\n').map(pseudoHl).join('\n') : hl(part, S.course); if (i < parts.length - 1) { const v = A.vals ? A.vals[i] : ''; const w = Math.max(3, t.answ || 3) + 1;
      html += `<input class="blank ${A.res ? (A.res[i] ? 'okb' : 'badb') : ''}" data-blank="${i}" style="width:${w + 1}ch" value="${esc(v || '')}" autocapitalize="off" autocomplete="off" spellcheck="false" ${A.right ? 'disabled' : ''}>`; } });
    const lines = html.split('\n');
    h += `<div class="code ${t.show === 'pseudo' ? 'pseudo' : ''}"><div class="code-head">${t.show === 'pseudo' ? '📝' : fileIco(kaFile())} <span>${t.show === 'pseudo' ? tr('r_pseudo') : kaFile()}</span></div><div class="code-body"><div class="gutter">${lines.map((_, i) => `<div>${i + 1}</div>`).join('')}</div><div class="lines">${lines.map(l => `<div class="ln">${l || ' '}</div>`).join('')}</div></div></div>`;
    if (!A.right) h += `<div class="row-btns"><button class="btn pri" data-act="checkfill">${tr('check')}</button>${(S.done[t.id] && S.done[t.id].tries >= 2) ? `<button class="btn ghost" data-act="revealfill">${tr('showAns')}</button>` : ''}</div>`;
  } else if (t.t === 'bug') {
    if (t.stdin) h += `<div class="muted" style="font-size:13px">⌨ ${tr('inputData')}: <code>${esc(stdinLabel(t.stdin))}</code></div>`;
    if (t.err) h += `<div class="pybox e">${tr('exTalks')}<br><code>${esc(t.err)}</code></div>`;
    else h += `<div class="pybox l">${tr('logicBug')}<br>${tr('prints')} <code>${esc(t.got || '').replace(/\n/g, ' ⏎ ') || '—'}</code>${t.expect !== undefined ? `<br>${tr('shouldPrint')} <code>${esc(t.expect).replace(/\n/g, ' ⏎ ')}</code>` : ''}</div>`;
    h += `<div class="muted" style="font-size:13px;margin-top:8px">${tr('clickLine', { f: esc(kaFile()) })}</div>`;
    const e = kaCodeOf(t.ka); const back = {}; for (const k in e.map) if (back[e.map[k]] === undefined && !/:(start|end|init|inc|else)$/.test(k)) back[e.map[k]] = k;
    t._lineNode = back;
    h += codeBlock(e.code, { title: kaFile(), cls: 'bug' }).replace(/<div class="ln" data-ln="(\d+)">/g, (m, n) => { const node = back[+n + 1]; const right = A.right && node && Seal.h(t.id, node) === t.lh; return `<div class="ln ${right ? 'right' : (A.wrong || []).includes(+n) ? 'wrong' : ''}" data-ln="${n}" data-act="${A.right ? '' : 'bugline'}" data-a="${n}">`; });
  } else if (t.t === 'code') {
    const src = curSrc(t);
    if (t.kind === 'fn') h += `<div class="cases"><b>${tr('casesFn')}</b> ${t.cases.map(c => `<code>${esc(caseText(t, c))}</code>`).join(' ')}</div>`;
    else h += `<div class="cases"><b>${tr('casesProg')}</b> ${t.stdins.map(s => `<code>${esc(stdinLabel(s))}</code>`).join(' ')}</div>`;
    h += `<div class="code"><div class="code-head">${fileIco(kaFile())} <span>${esc(t.kind === 'fn' ? tr('fnOnly', { f: kaFile() }) : kaFile())}</span><span class="chip acc">✏️ ${tr('yourFile')}</span><span class="sp"></span><button class="btn sm ghost" data-act="resetcode">${tr('reset')}</button></div>${editorHtml('ed', src, 10, LANGHL[S.course])}</div>`;
    if (t.kind === 'prog') h += `<label class="lbl">⌨ ${tr('stdin')}</label><textarea class="inp" id="tin" rows="2" placeholder="${esc(tr('stdinPh'))}">${esc(A.stdin !== undefined ? A.stdin : t.stdins[0])}</textarea>`;
    h += `<div class="row-btns"><button class="btn" data-act="runcode" style="color:var(--ok)" ${A.busy ? 'disabled' : ''}>▶ ${tr(t.kind === 'fn' ? 'runFnTests' : 'runProg')}</button><button class="btn pri" data-act="checkcode" ${A.busy ? 'disabled' : ''}>${A.busy ? '⏳ ' + tr('checking') : tr('check')}</button>${t.hint ? `<button class="btn ghost" data-act="hint">${tr('hint')}</button>` : ''}${((S.done[t.id] && S.done[t.id].tries >= 2) || done) ? `<button class="btn ghost" data-act="showsol">${tr('showSol')}</button>` : ''}</div>`;
    if (A.hint) h += `<div class="pybox l">💡 ${t.hint}</div>`;
    if (A.busy) h += busyWin();
    else if (A.run) h += consoleWin(A.run, { main: kaFile() });
    if (A.chk) h += resultView(t, A.chk);
    if (A.sol) { const p = kaProg(sec(t).sol); if (p) h += `<h3>${tr('solution')}</h3>` + codeBlock(KA.emit(p, S.course, t.kind === 'fn' ? { mode: 'funcs' } : {}).code, { title: kaFile() }); }
  } else if (t.t === 'order') {
    if (t.from) h += `<div class="ctx-h">${tr('matchFrom_' + t.from)}</div>` + reprHtml(t.ka, t.from, { fn: t.fn });
    const lines = orderState(t, A);
    h += `<div class="ctx-h">${tr('orderAs_' + t.as)}</div><ol class="olist ${t.as}" data-ol="1">${lines.map((l, i) => `<li draggable="${!lock}" data-oi="${i}" class="${A.res ? (A.right ? 'okl' : '') : ''}"><span class="grip">⋮⋮</span>${t.as === 'steps' ? `<b class="kn">${S.lang === 'en' ? 'S' : 'K'}${i + 1}:</b> ${stepHl(l.replace(/^[KS]\d+:\s*/, ''))}` : `<code>${pseudoHl(l)}</code>`}${lock ? '' : `<span class="ob"><button data-act="ordmv" data-a="${i}|-1" aria-label="up">▲</button><button data-act="ordmv" data-a="${i}|1" aria-label="down">▼</button></span>`}</li>`).join('')}</ol>`;
    if (!lock) h += `<div class="row-btns"><button class="btn pri" data-act="checkorder">${tr('check')}</button></div>`;
  } else if (t.t === 'flow') {
    h += `<div class="muted" style="font-size:13px">${tr('flowHelp')}</div><div class="cases"><b>${tr('casesProg')}</b> ${t.stdins.map(s => `<code>${esc(stdinLabel(s))}</code>`).join(' ')}</div>`;
    h += `<div class="fbuild" id="fbuild"></div>`;
    if (!lock) h += `<div class="row-btns"><button class="btn pri" data-act="checkflow">${tr('check')}</button><button class="btn ghost" data-act="resetflow">${tr('reset')}</button></div>`;
    if (A.fchk) h += A.fchk;
  }
  if (A.right || (done && A.showDone)) h += feedback(t, A);
  else if (A.badMsg) h += `<div class="fb badf"><div class="big">🙈 ${A.badMsg}</div>${tr('retry')}</div>`;
  if (done && !A.right) h += `<div class="row-btns"><button class="btn pri" data-act="nexttask">${V.ti === ts.length - 1 ? tr('finish') : tr('next')}</button></div>`;
  return h + '</div>';
}
function resultView(t, chk) {
  let h = '<div class="tests">';
  if (chk.msg) h += `<div class="trow badt">❌ ${esc(chk.msg)}</div>`;
  if (chk.err) h += `<div class="trow badt">💥 ${esc(chk.err)}${chk.line && !chk.inHarness ? ` <small>(${tr('lineN', { n: chk.line })})</small>` : ''}</div>`;
  (chk.cases || []).forEach((c, i) => {
    const what = t.kind === 'fn' ? `<code>${esc(caseText(t, c.c))}</code>` : `⌨ <code>${esc(stdinLabel(c.stdin))}</code>`;
    if (c.ok) h += `<div class="trow okt">✅ ${tr('caseN', { i: i + 1 })}: ${what}</div>`;
    else if (t.kind === 'fn') h += `<div class="trow badt">❌ ${tr('caseN', { i: i + 1 })}: ${what} → ${tr('expected')} <code>${esc(c.want)}</code>, ${tr('got')} <code>${esc(c.got === undefined ? '—' : c.got)}</code></div>`;
    else h += `<div class="trow badt">❌ ${tr('caseN', { i: i + 1 })}: ${what}<div class="diff"><div><small>${tr('expected')}</small><pre>${esc(c.want)}</pre></div><div><small>${tr('got')}</small><pre>${esc(c.err ? (c.got || '') + '\n' + c.err : c.got)}</pre></div></div></div>`;
  });
  if (chk.ok) h += `<div class="trow okt">✅ ${tr('allOk')}</div>`;
  return h + '</div>';
}
function keysBar(lang) { const k = lang === 'cpp' ? ['⇥', '{', '}', '(', ')', ';', '[', ']', '=', '"', "'", '<', '>', '<<', '>>', '%', '&&', '||'] : lang === 'py' ? ['⇥', ':', '(', ')', '[', ']', '=', '"', "'", '<', '>', '%', '//', '#', 'range(', 'len('] : lang === 'java' ? ['⇥', '{', '}', '(', ')', ';', '[', ']', '=', '"', "'", '<', '>', '%', '&&', '||', '.length'] : ['⇥', '{', '}', '(', ')', ';', '[', ']', '=', '"', "'", '<', '>', '%', '&&', '||', '.Length']; return `<div class="keys">${k.map(x => `<button data-key="${esc(x)}">${esc(x)}</button>`).join('')}</div>`; }
/* ---------- ułóż w kolejności ---------- */
function orderState(t, A) {
  if (!A.order) {
    const p = kaProg(t.ka); const ls = KCheck.orderLines(KA, p, t.as, flowWords(), t.fn);
    const d = S.drafts[t.id]; if (Array.isArray(d) && d.length === ls.length && d.slice().sort().join('\n') === ls.slice().sort().join('\n')) A.order = d.slice();
    else { const rnd = seeded(t.id + '/ord'); const a = ls.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } if (a.join('\n') === ls.join('\n')) a.reverse(); A.order = a; }
  }
  return A.order;
}
function checkOrder() { const t = curTask(), A = V.ans[t.id]; const ok = Seal.h(t.id, A.order.join('\n')) === t.ah; A.res = true; if (ok) { A.badMsg = null; good(t, A); } else bad(t, A, tr('orderBad')); renderMain(); }
/* ---------- schemat z klocków ---------- */
const FB = { drag: null };
function fbState(t) {
  const A = V.ans[t.id]; if (A.fb) return A.fb;
  const p = kaProg(t.ka); const G = KA.graph(p, t.fn); const F = KA.flow(p, t.fn || 'main', flowWords());
  const nodes = F.nodes.filter(n => n.k !== 'start' && n.k !== 'end');
  const d = S.drafts[t.id];
  const st = { pos: {}, edges: {}, sel: null };
  const W2 = 640; const sNode = F.nodes.find(n => n.k === 'start'), eNode = F.nodes.find(n => n.k === 'end');
  st.pos[sNode.id] = [W2 / 2, 30]; st.pos[eNode.id] = [W2 / 2, 120 + nodes.length * 58];
  const rnd = seeded(t.id + '/fb'); const order = nodes.map(n => n.id); for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  order.forEach((id, i) => { st.pos[id] = [i % 2 ? 470 : 170, 100 + i * 58]; });
  if (d && typeof d === 'object' && d.pos) { Object.assign(st.pos, d.pos); st.edges = d.edges || {}; }
  st.F = F; st.G = G; st.ids = [sNode.id, eNode.id].concat(order); st.byId = {}; F.nodes.forEach(n => { st.byId[n.id] = n; });
  st.H = Math.max(...Object.values(st.pos).map(p => p[1])) + 60;
  A.fb = st; return st;
}
function fbSave(t) { const st = V.ans[t.id].fb; S.drafts[t.id] = { pos: st.pos, edges: st.edges }; saveSoon(); }
function fbPorts(n) { if (n.k === 'end') return []; if (n.k === 'cond') return [['yes', n.w / 2, 0], ['no', -n.w / 2, 0]]; return [['next', 0, n.h / 2]]; }
function fbDraw() {
  const t = curTask(); const host = document.getElementById('fbuild'); if (!t || !host) return; const st = fbState(t); const A = V.ans[t.id];
  const W2 = 680, H = Math.max(st.H, ...Object.values(st.pos).map(p => p[1] + 60));
  let edges = '';
  for (const [from, outs] of Object.entries(st.edges)) for (const [port, to] of Object.entries(outs)) {
    const a = st.byId[from], b = st.byId[to]; if (!a || !b) continue;
    const [ax, ay] = st.pos[from]; const pp = fbPorts(a).find(x => x[0] === port) || ['next', 0, a.h / 2];
    const x1 = ax + pp[1], y1 = ay + pp[2]; const [bx, by] = st.pos[to]; const x2 = bx, y2 = by - b.h / 2;
    let d;
    if (port === 'next' && y2 > y1 + 26) d = `M${x1},${y1} L${x1},${y1 + 13} L${x2},${y1 + 13} L${x2},${y2}`;
    else if (port !== 'next') { const ox = x1 + (port === 'yes' ? 22 : -22); d = y2 > y1 + 10 ? `M${x1},${y1} L${ox},${y1} L${ox},${y2 - 12} L${x2},${y2 - 12} L${x2},${y2}` : `M${x1},${y1} L${ox},${y1} L${ox},${y2 - 14} L${x2},${y2 - 14} L${x2},${y2}`; }
    else { const side = Math.min(x1, x2) - Math.max(a.w, b.w) / 2 - 24; d = `M${x1},${y1} L${x1},${y1 + 12} L${side},${y1 + 12} L${side},${y2 - 12} L${x2},${y2 - 12} L${x2},${y2}`; }
    edges += `<path class="fb-edge user" d="${d}" marker-end="url(#fbArrow)" data-edel="${esc(from)}|${port}"/>${port !== 'next' ? `<text class="fb-lab" x="${x1 + (port === 'yes' ? 4 : -4)}" y="${y1 - 6}" text-anchor="${port === 'yes' ? 'start' : 'end'}">${port === 'yes' ? tr('yesW') : tr('noW')}</text>` : ''}`;
  }
  let nodes = '';
  for (const id of st.ids) {
    const n = Object.assign({}, st.byId[id]); const [x, y] = st.pos[id]; n.x = x; n.y = y;
    const sel = st.sel && st.sel.id === id;
    nodes += `<g class="fbn" data-fbid="${esc(id)}">${KA.flowSVG({ nodes: [n], edges: [], w: 0, h: 0 }).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/<defs>.*?<\/defs>/, '')}</g>`;
    fbPorts(n).forEach(([port, dx, dy]) => { const has = st.edges[id] && st.edges[id][port]; nodes += `<circle class="fport ${has ? 'has' : ''} ${sel && st.sel.port === port ? 'sel' : ''} p-${port}" cx="${x + dx}" cy="${y + dy}" r="7" data-port="${esc(id)}|${port}"><title>${port === 'yes' ? tr('yesW') : port === 'no' ? tr('noW') : '→'}</title></circle>`; });
  }
  host.innerHTML = `<svg class="flowsvg fbsvg ${A.right ? 'lock' : ''}" viewBox="0 0 ${W2} ${H}" width="${W2}" height="${H}"><defs><marker id="fbArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" class="fb-arrow"/></marker></defs>${edges}${nodes}</svg>${st.sel ? `<div class="fbhint">👉 ${tr('flowPickTarget')}</div>` : ''}`;
}
function fbEvents() {
  const host = document.getElementById('fbuild'); if (!host || host.dataset.wired) return; host.dataset.wired = '1';
  const pt = (e, svg) => { const r = svg.getBoundingClientRect(); const vb = svg.viewBox.baseVal; return [(e.clientX - r.left) * vb.width / r.width, (e.clientY - r.top) * vb.height / r.height]; };
  host.addEventListener('pointerdown', e => {
    const t = curTask(); if (!t || t.t !== 'flow' || V.ans[t.id].right) return; const st = fbState(t); const svg = host.querySelector('svg');
    const port = e.target.closest('[data-port]'); if (port) { const [id, p] = port.dataset.port.split('|'); st.sel = st.sel && st.sel.id === id && st.sel.port === p ? null : { id, port: p }; fbDraw(); e.preventDefault(); return; }
    const ed = e.target.closest('[data-edel]'); if (ed) { const [id, p] = ed.dataset.edel.split('|'); delete st.edges[id][p]; fbSave(t); fbDraw(); return; }
    const g = e.target.closest('[data-fbid]'); if (!g) { if (st.sel) { st.sel = null; fbDraw(); } return; }
    const id = g.dataset.fbid;
    if (st.sel && st.sel.id !== id) { (st.edges[st.sel.id] = st.edges[st.sel.id] || {})[st.sel.port] = id; st.sel = null; fbSave(t); beep('click'); fbDraw(); return; }
    const [mx, my] = pt(e, svg); FB.drag = { id, dx: mx - st.pos[id][0], dy: my - st.pos[id][1], moved: false, svg }; host.setPointerCapture && host.setPointerCapture(e.pointerId); e.preventDefault();
  });
  host.addEventListener('pointermove', e => { if (!FB.drag) return; const t = curTask(); const st = fbState(t); const [mx, my] = pt(e, FB.drag.svg); st.pos[FB.drag.id] = [Math.max(40, Math.min(640, mx - FB.drag.dx)), Math.max(20, my - FB.drag.dy)]; FB.drag.moved = true; fbDraw(); FB.drag.svg = host.querySelector('svg'); });
  host.addEventListener('pointerup', () => { if (!FB.drag) return; const t = curTask(); if (FB.drag.moved) fbSave(t); FB.drag = null; });
}
function checkFlow() {
  const t = curTask(), A = V.ans[t.id]; const st = fbState(t); const p = kaProg(t.ka);
  const nodes = {}; for (const [id, n] of Object.entries(st.G.nodes)) { nodes[id] = Object.assign({}, n); delete nodes[id].next; delete nodes[id].yes; delete nodes[id].no; const e = st.edges[id] || {}; if (n.k === 'cond') { nodes[id].yes = e.yes; nodes[id].no = e.no; } else if (n.k !== 'end') nodes[id].next = e.next; }
  const missing = st.ids.filter(id => { const n = st.byId[id]; if (n.k === 'end') return false; const e = st.edges[id] || {}; return n.k === 'cond' ? !(e.yes && e.no) : !e.next; });
  let html = '<div class="tests">'; let ok = true;
  if (missing.length) { ok = false; html += `<div class="trow badt">🔌 ${tr('flowMissing', { n: missing.length })}</div>`; }
  else t.stdins.forEach((si, i) => {
    const want = KA.run(p, si); const got = KA.runGraph(p, { nodes, start: st.G.start, end: st.G.end, fn: st.G.fn }, si);
    const good2 = !got.err && got.out === want.out; if (!good2) ok = false;
    html += good2 ? `<div class="trow okt">✅ ${tr('caseN', { i: i + 1 })}: ⌨ <code>${esc(stdinLabel(si))}</code></div>` : `<div class="trow badt">❌ ${tr('caseN', { i: i + 1 })}: ⌨ <code>${esc(stdinLabel(si))}</code>${got.err ? ' – ' + esc(got.kind === 'timeout' ? tr('flowLoop') : got.kind === 'graph' ? tr('flowBroken') : got.err) : ''}<div class="diff"><div><small>${tr('expected')}</small><pre>${esc(want.out)}</pre></div><div><small>${tr('got')}</small><pre>${esc(got.out)}</pre></div></div></div>`;
  });
  A.fchk = html + '</div>';
  if (ok) { A.badMsg = null; good(t, A); } else bad(t, A, tr('flowBad'));
  renderMain();
}
/* ---------- uruchamianie i sprawdzanie kodu ---------- */
async function codeRun() {
  const t = curTask(); if (!t || t.t !== 'code' || !engine()) return; const A = V.ans[t.id];
  syncEditor(); const src = curSrc(t); A.busy = true; A.chk = null; renderMain(); S.codeRuns++;
  if (t.kind === 'fn') { const chk = await KCheck.fnTask(KA, t, src, S.course, E, null, S.lang); A.run = Object.assign({}, chk.run, { out: chk.run.out }); A.chk = null; A.cases = chk; }
  else { const si = (document.getElementById('tin') || {}).value; if (si !== undefined) A.stdin = si; A.run = await E.script({ [kaFile()]: src }, kaFile(), A.stdin !== undefined ? A.stdin : t.stdins[0]); }
  A.busy = false; renderMain();
}
async function codeCheck() {
  const t = curTask(); if (!t || !engine()) return; const A = V.ans[t.id];
  syncEditor(); const src = curSrc(t);
  A.busy = true; A.chk = null; A.run = null; renderMain();
  try {
    const exp = sec(t).exp;
    const chk = t.kind === 'fn' ? await KCheck.fnTask(KA, t, src, S.course, E, exp, S.lang) : await KCheck.progTask(t, src, S.course, E, exp, kaFile());
    A.busy = false; A.chk = chk;
    if (chk.ok) { A.badMsg = null; S.proofs = S.proofs || {}; S.proofs[t.id] = src; good(t, A); A.praise = tr('allOk') + ' ' + A.praise; } else bad(t, A, chk.msg || (chk.err ? tr('codeErr') : tr('codeBad', { n: (chk.cases || []).filter(c => !c.ok).length })));
  } catch (e) { A.busy = false; A.chk = { ok: false, msg: String(e.message || e) }; }
  renderMain();
}
function runExample() { }
/* ---------- plac zabaw: własny program ---------- */
const SB_SAMPLE = () => `func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a

main
    a: int = read_int()
    b: int = read_int()
    print(${S.lang === 'pl' ? '"NWD ="' : '"GCD ="'}, nwd(a, b))`;
function sandboxView() {
  if (SB.code === undefined || SB.lang !== S.course) { SB.code = (S.sb || {})[S.course] || KA.emit(KA.compile(SB_SAMPLE()), S.course).code; SB.lang = S.course; if (SB.stdin === undefined) SB.stdin = '48\n18\n'; }
  return `<div class="doc"><div class="crumb">// ${tr('sandbox')}</div><h1>🏖️ ${tr('sbTitle')}</h1><p class="muted">${tr('sbDesc')}</p>
<div class="code"><div class="code-head">${fileIco(kaFile())} <span>${esc(kaFile())}</span><span class="sp"></span><button class="btn sm ghost" data-act="sbreset2">${tr('reset')}</button></div>${editorHtml('ed', SB.code, 14, LANGHL[S.course])}</div>
<label class="lbl">⌨ ${tr('stdin')}</label><textarea class="inp" id="sbin" rows="2" placeholder="${esc(tr('stdinPh'))}">${esc(SB.stdin || '')}</textarea>
<div class="row-btns"><button class="btn pri" data-act="sbrun" style="color:#fff">▶ ${tr('runProg')}</button></div>
${SB.busy ? busyWin() : ''}${SB.out ? consoleWin(SB.out, { main: kaFile() }) : ''}
${sbAnimHtml()}</div>`;
}
async function sbRun() { if (!engine()) return; syncEditor(); SB.busy = true; S.sbRuns++; checkBadges(); save(); renderMain(); SB.out = await E.script({ [kaFile()]: SB.code }, kaFile(), SB.stdin || ''); SB.busy = false; renderMain(); }
function sbTests() { return sbRun(); }
function syncEditor() {
  const ed = document.getElementById('ed'); if (!ed) return;
  if (V.view === 'sandbox') { SB.code = ed.value; S.sb = S.sb || {}; S.sb[S.course] = ed.value; const si = document.getElementById('sbin'); if (si) SB.stdin = si.value; saveSoon(); return; }
  const t = curTask(); if (!t || t.t !== 'code') return;
  S.drafts[t.id] = ed.value; const ti = document.getElementById('tin'); if (ti) V.ans[t.id].stdin = ti.value; saveSoon();
}
/* ---------- odpowiedzi ---------- */
function bugAnswer(n) { const t = curTask(), A = V.ans[t.id]; const node = (t._lineNode || {})[n + 1]; if (node && Seal.h(t.id, node) === t.lh) { A.badMsg = null; good(t, A); } else { A.wrong = (A.wrong || []).concat(n); bad(t, A); } renderMain(); }
/* ---------- animacja przykładu z własnymi danymi ---------- */
const EXSRC = {}; // klucz przykładu → źródło ze zmienionymi danymi (na czas sesji)
function mountEx(el, ex, key) {
  KA.mountPlayer(el, { src: EXSRC[key] || ex.ka, origSrc: ex.ka, onSrc: s => { if (s) EXSRC[key] = s; else delete EXSRC[key]; }, fn: ex.fn, stdin: ex.stdin || '', viz: ex.viz, L: S.course, Lname: CINFO[S.course].name, lg: flowWords(), hl: (c, l) => hl(c, l), tab: ex.tab || V.ptab || 'code', speed: V.pspeed || 1, openData: !!EXSRC[key] || V.view === 'sandbox' });
}
function sbAnimEx() { if (!SB.anim) return null; const [ci, li, i] = SB.anim.split(':').map(Number); const L = ((course()[ci] || {}).lessons || [])[li]; return L && L.ex && L.ex[i]; }
function sbAnimHtml() {
  const C = course(); let opts = '';
  C.forEach((ch, ci) => { let g = ''; ch.lessons.forEach((L, li) => (L.ex || []).forEach((ex, i) => { const k = `${ci}:${li}:${i}`; const cap = String(ex.title || ex.cap || '').replace(/<[^>]+>/g, '').slice(0, 70); g += `<option value="${k}" ${SB.anim === k ? 'selected' : ''}>${ci + 1}.${li + 1} ${esc(L.title)}${cap ? ' – ' + esc(cap) : ''}</option>`; })); if (g) opts += `<optgroup label="${ci + 1}. ${esc(chName(ch))}">${g}</optgroup>`; });
  return `<h2>🎬 ${tr('sbAnim')}</h2><p class="muted">${tr('sbAnimD')}</p><select class="inp" id="sbanim"><option value="">— ${tr('sbAnimPick')} —</option>${opts}</select>${sbAnimEx() ? `<div class="algo-player" data-sbex="1"></div>` : ''}`;
}
document.addEventListener('change', e => { if (e.target && e.target.id === 'sbanim') { SB.anim = e.target.value || null; renderMain(); } });
/* ---------- po wyrenderowaniu ---------- */
function afterRender() {
  { const t = V.view === 'lesson' && V.phase === 'tasks' && !document.hidden ? curTask() : null; const id = t ? t.id : null; if (id !== TT.id || !id) timeTick(id); }
  if (window.KA && KA.disposePlayers) KA.disposePlayers();
  fillInserts(document);
  if (V.view === 'lesson' && V.phase === 'theory') {
    const L = course()[V.ci].lessons[V.li];
    document.querySelectorAll('.algo-player[data-ex]').forEach(el => { const ex = L.ex[+el.dataset.ex]; if (!ex || el.dataset.player) return; mountEx(el, ex, `${S.course}:${L.id}:${el.dataset.ex}`); });
  }
  if (V.view === 'sandbox') { const el = document.querySelector('.algo-player[data-sbex]'); const ex = sbAnimEx(); if (el && ex && !el.dataset.player) mountEx(el, ex, 'sb:' + SB.anim); }
  if (V.view === 'lesson' && V.phase === 'tasks') { const t = curTask(); if (t && t.t === 'flow') { fbDraw(); fbEvents(); } if (t && t.t === 'order') orderDnD(); }
}
function orderDnD() {
  const ol = document.querySelector('[data-ol]'); if (!ol || ol.dataset.wired) return; ol.dataset.wired = '1'; let from = null;
  ol.addEventListener('dragstart', e => { const li = e.target.closest('li'); if (!li) return; from = +li.dataset.oi; e.dataTransfer.effectAllowed = 'move'; li.classList.add('drag'); });
  ol.addEventListener('dragover', e => { e.preventDefault(); });
  ol.addEventListener('drop', e => { e.preventDefault(); const li = e.target.closest('li'); if (!li || from === null) return; const to = +li.dataset.oi; ordMove(from, to - from); from = null; });
}
function ordMove(i, d) { const t = curTask(); const A = V.ans[t.id]; const a = A.order; const j = Math.max(0, Math.min(a.length - 1, i + d)); const [x] = a.splice(i, 1); a.splice(j, 0, x); S.drafts[t.id] = a.slice(); A.res = null; saveSoon(); renderMain(); }
/* ---------- zdarzenia specyficzne dla Algorytmów ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return; const a = el.dataset.a;
  switch (el.dataset.act) {
    case 'rtab': { V.rtab = a; const box = el.closest('.rtabs'); box.querySelectorAll('[data-act="rtab"]').forEach(b => b.classList.toggle('on', b === el)); box.querySelectorAll('.rpane').forEach(p => { p.hidden = p.dataset.pane !== a; }); break; }
    case 'tryka': { const L = course()[V.ci].lessons[V.li]; const ex = L.ex[+a]; try { SB.code = KA.emit(KA.compile(ex.ka), S.course).code; SB.lang = S.course; SB.stdin = ex.stdin || ''; SB.out = null; SB.anim = `${V.ci}:${V.li}:${a}`; } catch (x) { } go('sandbox'); break; }
    case 'ordmv': { const [i, d] = a.split('|').map(Number); ordMove(i, d); break; }
    case 'checkorder': checkOrder(); break;
    case 'checkflow': checkFlow(); break;
    case 'resetflow': { const t = curTask(); delete S.drafts[t.id]; V.ans[t.id].fb = null; V.ans[t.id].fchk = null; save(); renderMain(); break; }
    case 'sbreset2': SB.code = KA.emit(KA.compile(SB_SAMPLE()), S.course).code; if (S.sb) delete S.sb[S.course]; SB.out = null; save(); renderMain(); break;
  }
});
