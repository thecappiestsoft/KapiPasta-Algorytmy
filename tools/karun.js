// Uruchamianie kodu w 4 silnikach (te same co w przeglądarce) – dla tools/build.js i testów.
// run(lang, files, main, stdin) -> Promise<{ out, err?, line?, file? }>
const path = require('path'), cp = require('child_process');
let CS = null, JAVA = null, CPP = null, PY = null;
function py() {
  if (PY) return PY;
  const srv = cp.spawn(process.env.PYTHON || 'python3', [path.join(__dirname, 'pyserver.py')], { stdio: ['pipe', 'pipe', 'inherit'] });
  let buf = '', seq = 0; const waiting = {};
  srv.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); if (!line.trim()) continue; const m = JSON.parse(line); const w = waiting[m.id]; if (w) { delete waiting[m.id]; w(m.r); } } });
  PY = { call: (fn, args) => new Promise(res => { const id = ++seq; waiting[id] = res; srv.stdin.write(JSON.stringify({ id, fn, args }) + '\n'); }), close: () => srv.stdin.end() };
  return PY;
}
// Każdy silnik (KapiSharp, KapiJava, KapiC++) we własnym kontekście vm – mają wspólne pliki i globalny stan (CS.*),
// więc w jednym kontekście uruchomienie C++ zmieniałoby zachowanie C# i odwrotnie (w przeglądarce działa tylko jeden kurs naraz).
const fs = require('fs'), vm = require('vm');
const ENG = path.join(__dirname, '..', 'js', 'engines');
const BASE = ['cs/lexer.js', 'cs/parser.js', 'cs/runtime.js', 'cs/builtins.js', 'cs/check.js', 'cs/mstest.js'];
function isolated(files) {
  const ctx = vm.createContext({ console, setTimeout, clearTimeout, TextEncoder, TextDecoder });
  for (const f of files) { const p = path.join(ENG, f); vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: p }); }
  return ctx.CS;
}
// KARUN_SHARED=1 – wszystkie silniki w jednym kontekście, w tej samej kolejności co w index.html (jak w przeglądarce)
let SHARED = null;
if (process.env.KARUN_SHARED) { SHARED = isolated(BASE.concat(['java/jtrans.js', 'java/jruntime.js', 'java/junit.js', 'cpp/ctrans.js', 'cpp/cemit.js', 'cpp/cproject.js', 'cpp/cruntime.js', 'cpp/cstd.js', 'cpp/cpptest.js'])); SHARED.cppDet = true; CS = JAVA = CPP = SHARED; }
async function run(lang, files, main, stdin) {
  if (lang === 'py') return py().call('run_script', { files, main, stdin: stdin || '' });
  if (lang === 'cs') { CS = CS || isolated(BASE); return CS.script(files, main, stdin || ''); }
  if (lang === 'java') { JAVA = JAVA || isolated(BASE.concat(['java/jtrans.js', 'java/jruntime.js', 'java/junit.js'])); return JAVA.jscript(files, main, stdin || ''); }
  if (lang === 'cpp') { if (!CPP) { CPP = isolated(BASE.concat(['cpp/ctrans.js', 'cpp/cemit.js', 'cpp/cproject.js', 'cpp/cruntime.js', 'cpp/cstd.js', 'cpp/cpptest.js'])); CPP.cppDet = true; } return CPP.cppscript(files, main, stdin || ''); }
  throw new Error('lang ' + lang);
}
function close() { if (PY) PY.close(); }
module.exports = { run, close };
