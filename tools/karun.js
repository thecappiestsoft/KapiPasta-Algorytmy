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
async function run(lang, files, main, stdin) {
  if (lang === 'py') return py().call('run_script', { files, main, stdin: stdin || '' });
  if (lang === 'cs') { CS = CS || require('./cs.js'); return CS.script(files, main, stdin || ''); }
  if (lang === 'java') { JAVA = JAVA || require('./java.js'); return JAVA.jscript(files, main, stdin || ''); }
  if (lang === 'cpp') { CPP = CPP || require('./cpp.js'); return CPP.cppscript(files, main, stdin || ''); }
  throw new Error('lang ' + lang);
}
function close() { if (PY) PY.close(); }
module.exports = { run, close };
