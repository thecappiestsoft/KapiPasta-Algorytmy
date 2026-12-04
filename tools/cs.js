// Ładuje KapiSharp w Node (te same pliki co w przeglądarce). Pliki ładujemy tylko raz – KapiC++ i KapiJava korzystają
// z tych samych klas (CS.StackOverflow, CS.Timeout…), więc ponowne wczytanie podmieniłoby im klasy błędów.
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..', 'js', 'engines', 'cs');
const FILES = ['lexer.js', 'parser.js', 'runtime.js', 'builtins.js', 'check.js', 'mstest.js'];
if (!globalThis.CS || !globalThis.CS.mstest) for (const f of FILES) { const p = path.join(dir, f); vm.runInThisContext(fs.readFileSync(p, 'utf8'), { filename: p }); }
module.exports = globalThis.CS;
module.exports.FILES = FILES;
