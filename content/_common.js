// Wspólne funkcje treści KapiPasta - Algorytmy (ładowane przed content/*.js).
// Teksty: T('polski', 'English') albo krótko «polski|English». Kod algorytmów: KapiAlgo (KA) – patrz js/algo/ka.js.
// Jeden opis w KA daje kod w C++, C#, Javie i Pythonie, pseudokod, listę kroków, schemat blokowy i animację.
/* eslint-disable no-unused-vars */
const escH = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TABLE = (head, rows) => `<table class="tt"><thead><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const EXAM = html => `<div class="exam">🎓 <b>«Na egzaminie INF.04|At the INF.04 exam»:</b> ${html}</div>`;
const TIP = html => `<div class="tip">💡 ${html}</div>`;
const KEY = html => `<div class="keyidea">🔑 ${html}</div>`;
// wstawki w teorii – renderowane w aplikacji w języku wybranego kursu (kod) albo w języku interfejsu (pseudokod, schemat)
let KAID = 0; const KAS = {};
const reg = (src, o) => { const id = 'k' + (++KAID); KAS[id] = Object.assign({ src }, o || {}); return id; };
const CODE = (src, o = {}) => `<div class="ka-ins" data-ka="${reg(src, o)}" data-as="code"></div>`;            // kod w języku kursu (o.fn: tylko funkcja)
const PSEUDO = (src, o = {}) => `<div class="ka-ins" data-ka="${reg(src, o)}" data-as="pseudo"></div>`;        // pseudokod
const FLOW = (src, o = {}) => `<div class="ka-ins" data-ka="${reg(src, o)}" data-as="flow"></div>`;            // schemat blokowy (o.fn)
const STEPS = (src, o = {}) => `<div class="ka-ins" data-ka="${reg(src, o)}" data-as="steps"></div>`;          // lista kroków (o.fn)
const REPR = (src, o = {}) => `<div class="ka-ins" data-ka="${reg(src, o)}" data-as="tabs"></div>`;            // zakładki: kod / pseudokod / schemat / lista kroków
const PRE = s => '<pre class="plain">' + escH(s) + '</pre>';

/* ---------- przykłady z animacją ----------
   EX(src, { fn: 'funkcja do pokazania', stdin: '5\n', viz: { bars: 't' | cells | grid | graph | tree | stack | queue | text }, cap: 'podpis' }) */
const EX = (src, o = {}) => Object.assign({ ka: src }, o);

/* ---------- zadania ----------
   l = poziom 1 (podstawowe) / 2 (średnie) / 3 (zaawansowane). W quizach pierwsza opcja jest poprawna (aplikacja miesza). */
const QZ = (l, q, opts, why, o = {}) => Object.assign({ t: 'quiz', l, q, opts, a: 0, why }, o);
// co wypisze program (wynik liczony przez build); show: 'code' | 'pseudo' | 'flow' | 'steps'
const OUT = (l, src, wrong, why, o = {}) => Object.assign({ t: 'quiz', kind: 'out', l, ka: src, wrong, why, show: o.show || 'code' }, o);
// jaką wartość zwróci wywołanie (call: 'silnia(4)' w składni KA)
const VAL = (l, src, call, wrong, why, o = {}) => Object.assign({ t: 'quiz', kind: 'val', l, ka: src, call, wrong, why, show: o.show || 'code' }, o);
// luki: w KA __{wyrażenie}__; o.alt = [[alternatywy luki 1 w KA], …]; o.show: 'code' | 'pseudo'
const FILL = (l, q, src, why, o = {}) => Object.assign({ t: 'fill', l, q, ka: src, why, show: o.show || 'code' }, o);
// znajdź błąd: w linii KA zawierającej `find` zamień tę linię na `bad` (z zachowaniem wcięcia); o.stdin – dane
const BUG = (l, src, find, bad, why, o = {}) => Object.assign({ t: 'bug', l, ka: src, find, bad, why }, o);
// napisz funkcję: fn – nazwa, cases – [[argumenty], …] (albo { a: [...], show: indeks parametru }); linie "~" – do napisania
// (bez "~" w funkcji fn: całe ciało do napisania)
const FN = (l, q, src, fn, cases, o = {}) => Object.assign({ t: 'code', kind: 'fn', l, q, ka: src, fn, cases }, o);
// napisz program: stdins – lista danych wejściowych; linie "~" – do napisania (bez "~": cały program główny)
const PROG = (l, q, src, stdins, o = {}) => Object.assign({ t: 'code', kind: 'prog', l, q, ka: src, stdins }, o);
// ułóż w kolejności (zamiana reprezentacji): as – co układasz ('pseudo' | 'steps' | 'code'), from – co widzisz ('flow' | 'steps' | 'pseudo' | 'code' | null)
const ORDER = (l, q, src, as, from, why, o = {}) => Object.assign({ t: 'order', l, q, ka: src, as, from, why }, o);
// dopasuj reprezentację: pokaż `from` programu src, opcje = `to` programu src i wariantów (inne programy KA)
const MATCH = (l, q, src, variants, from, to, why, o = {}) => Object.assign({ t: 'quiz', kind: 'match', l, q, ka: src, variants, from, to, why }, o);
// brakujący blok schematu: w KA luka __{…}__ w jednym bloku; wrong – inne wyrażenia KA; build sprawdza, że zmieniają wynik
const FBLANK = (l, q, src, wrong, why, o = {}) => Object.assign({ t: 'quiz', kind: 'fblank', l, q, ka: src, wrong, why, show: o.show || 'flow' }, o);
// ułóż schemat z klocków: stdins – dane testowe; o.extra – dodatkowe (zbędne) klocki w KA, np. ['s = s + 1']
const BUILD = (l, q, src, stdins, why, o = {}) => Object.assign({ t: 'flow', l, q, ka: src, stdins, why }, o);

/* ---------- działy ---------- */
const CHAPTERS = [];
const CH = ch => { CHAPTERS.push(ch); return ch; };
const LES = (id, title, o) => Object.assign({ id, title, ex: [], tasks: [] }, o);
