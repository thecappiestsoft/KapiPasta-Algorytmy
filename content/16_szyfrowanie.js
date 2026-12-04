// Dział 16: Szyfrowanie
const CEZAR = `func cezar(s: string, k: int) -> string
    w: string = ""
    for i from 0 to len(s) - 1
        c: char = s[i]
        if c >= 'A' and c <= 'Z'
            c = chr((ord(c) - ord('A') + k) % 26 + ord('A'))
        w = w + c
    return w`;
const GADERYPOLUKI = `func gaderypoluki(s: string) -> string
    klucz: string = "GADERYPOLUKI"
    w: string = ""
    for i from 0 to len(s) - 1
        c: char = s[i]
        for j from 0 to len(klucz) - 1
            if klucz[j] == s[i]
                if j % 2 == 0
                    c = klucz[j + 1]
                else
                    c = klucz[j - 1]
        w = w + c
    return w`;
const PLOT = `func plotkowy(s: string, k: int) -> string
    w: string = ""
    okres: int = 2 * (k - 1)
    for r from 0 to k - 1
        for i from 0 to len(s) - 1
            p: int = i % okres
            if p == r or p == okres - r
                w = w + s[i]
    return w`;
const KOLUMNY = `func kolumnowy(s: string, k: int) -> string
    w: string = ""
    for kol from 0 to k - 1
        i: int = kol
        while i < len(s)
            w = w + s[i]
            i += k
    return w`;
const VIGENERE = `func vigenere(s: string, klucz: string) -> string
    w: string = ""
    for i from 0 to len(s) - 1
        p: int = ord(klucz[i % len(klucz)]) - ord('A')
        w = w + chr((ord(s[i]) - ord('A') + p) % 26 + ord('A'))
    return w`;
const CMAIN = (call) => `

main
    print(${call})`;
CH({
  id: 'szyfry', icon: { neutral: '🔐', bilety: '🔏', odkrywca: '🗝️', plywak: '🔐' },
  name: { neutral: T('Szyfrowanie', 'Encryption'), bilety: T('Tajne kody biletów: szyfrowanie', 'Secret ticket codes: encryption'), odkrywca: T('Tajemnicze inskrypcje: szyfrowanie', 'Mysterious inscriptions: encryption'), plywak: T('Tajna taktyka trenera: szyfrowanie', 'The coach’s secret tactics: encryption') },
  topic: T('szyfry podstawieniowe (Cezar, GADERYPOLUKI, Atbash, Vigenère), szyfry przestawieniowe (płotkowy, kolumnowy), łamanie szyfru Cezara, kryptografia klucza symetrycznego i asymetrycznego', 'substitution ciphers (Caesar, GADERYPOLUKI, Atbash, Vigenère), transposition ciphers (rail fence, columnar), breaking Caesar, symmetric and asymmetric keys'),
  lessons: [
    LES('sz-cezar', T('Szyfr Cezara, Atbash, GADERYPOLUKI', 'Caesar, Atbash, GADERYPOLUKI'), {
      theory: T(`<p><b>Szyfr podstawieniowy</b> zamienia każdą literę na inną. <b>Szyfr Cezara</b> przesuwa litery w alfabecie o k pozycji (dla k = 3: A → D, B → E, …, Z → C). Alfabet „zawija się” dzięki reszcie z dzielenia przez 26:</p>
${REPR(CEZAR, { fn: 'cezar' })}
<p>Odszyfrowanie to przesunięcie o 26 − k. Szyfr Cezara łatwo złamać: wystarczy sprawdzić 25 kluczy (<b>atak siłowy</b>) albo porównać częstość liter.</p>
<p><b>GADERYPOLUKI</b> – harcerski szyfr: litery w parach GA-DE-RY-PO-LU-KI zamieniają się miejscami (G ↔ A, D ↔ E…), pozostałe zostają. Szyfrowanie i odszyfrowanie to ta sama operacja!</p>
${REPR(GADERYPOLUKI, { fn: 'gaderypoluki', only: ['code', 'pseudo'] })}
${KEY('Klucz to tajna informacja potrzebna do odszyfrowania. W szyfrze Cezara kluczem jest przesunięcie k.')}`,
      `<p>A <b>substitution cipher</b> replaces every letter with another. The <b>Caesar cipher</b> shifts letters by k positions (for k = 3: A → D, B → E, …, Z → C). The alphabet “wraps around” thanks to the remainder mod 26:</p>
${REPR(CEZAR, { fn: 'cezar' })}
<p>Decryption is a shift by 26 − k. Caesar is easy to break: try all 25 keys (<b>brute force</b>) or compare letter frequencies.</p>
<p><b>GADERYPOLUKI</b> – a Polish scouts’ cipher: letters in the pairs GA-DE-RY-PO-LU-KI swap places (G ↔ A, D ↔ E…), others stay. Encryption and decryption are the same operation!</p>
${REPR(GADERYPOLUKI, { fn: 'gaderypoluki', only: ['code', 'pseudo'] })}
${KEY('The key is the secret needed to decrypt. In the Caesar cipher the key is the shift k.')}`),
      ex: [
        EX(CEZAR + CMAIN('cezar("KAPIBARA", 3)'), { fn: 'cezar', viz: { text: ['s', 'w'], ptr: ['i'] }, cap: T('Każda litera przesuwa się o 3 – Z zawinęłoby się na C.', 'Every letter shifts by 3 – Z would wrap to C.') }),
        EX(GADERYPOLUKI + CMAIN('gaderypoluki("SZYFR HARCERSKI")'), { fn: 'gaderypoluki', viz: { text: ['s', 'klucz', 'w'], ptr: ['i', 'j'] }, cap: T('Litery z klucza zamieniają się z sąsiadem w parze.', 'Letters from the key swap with their pair neighbour.') }),
      ],
      tasks: [
        QZ(1, T('Co da szyfr Cezara z k = 3 dla słowa „ALA”?', 'What does Caesar with k = 3 give for “ALA”?'), ['DOD', 'BMB', 'XIX', 'ALA'], T('A → D, L → O.', 'A → D, L → O.')),
        QZ(1, T('Jak odszyfrować tekst zaszyfrowany Cezarem z kluczem k?', 'How to decrypt a Caesar text with key k?'), [T('przesunąć o 26 − k (czyli o −k)', 'shift by 26 − k (i.e. by −k)'), T('przesunąć jeszcze raz o k', 'shift by k again'), T('odwrócić napis', 'reverse the string'), T('nie da się', 'it cannot be done')], T('Przesunięcie w drugą stronę.', 'Shift the other way.')),
        QZ(2, T('Ile różnych kluczy ma sens w szyfrze Cezara (dla 26 liter)?', 'How many meaningful keys does Caesar have (26 letters)?'), ['25', '26', '2', T('nieskończenie wiele', 'infinitely many')], T('Klucz 0 (i 26) nic nie zmienia.', 'Key 0 (and 26) changes nothing.')),
        QZ(2, T('Co da GADERYPOLUKI dla słowa „KOT”?', 'What does GADERYPOLUKI give for “KOT”?'), ['IPT', 'KOT', 'IOT', 'KPT'], T('K ↔ I, O ↔ P, T bez zmian.', 'K ↔ I, O ↔ P, T unchanged.')),
        VAL(1, CEZAR, ['cezar', 'XYZ', 3], ['[\\]', 'UVW', 'BCD'], T('X → A, Y → B, Z → C – zawinięcie.', 'X → A, Y → B, Z → C – wrap-around.')),
        FN(1, T('Napisz funkcję <code>cezar</code>(s, k): wielkie litery A–Z przesuń o k (0 ≤ k < 26), inne znaki zostaw.', 'Write <code>cezar</code>(s, k): shift uppercase A–Z by k (0 ≤ k < 26), leave other characters.'), CEZAR, 'cezar', [['KAPIBARA', 3], ['XYZ', 3], ['ALA MA KOTA', 13], ['ABC', 0], ['', 5]]),
        FN(2, T('Napisz funkcję <code>odszyfruj</code>(s, k): odwrotność szyfru Cezara.', 'Write <code>odszyfruj</code>(s, k): the inverse of Caesar.'), `func odszyfruj(s: string, k: int) -> string
    w: string = ""
    for i from 0 to len(s) - 1
        c: char = s[i]
        if c >= 'A' and c <= 'Z'
            c = chr((ord(c) - ord('A') + 26 - k) % 26 + ord('A'))
        w = w + c
    return w`, 'odszyfruj', [['NDSLEDUD', 3], ['ABC', 3], ['NYN ZN XBGN', 13], ['ABC', 0]]),
        FN(2, T('Napisz funkcję <code>atbash</code>: A ↔ Z, B ↔ Y, C ↔ X, … (inne znaki bez zmian).', 'Write <code>atbash</code>: A ↔ Z, B ↔ Y, C ↔ X, … (other characters unchanged).'), `func atbash(s: string) -> string
    w: string = ""
    for i from 0 to len(s) - 1
        c: char = s[i]
        if c >= 'A' and c <= 'Z'
            c = chr(ord('Z') - (ord(c) - ord('A')))
        w = w + c
    return w`, 'atbash', [['ABC'], ['KAPIBARA'], ['HELLO WORLD'], ['']]),
        FN(2, T('Napisz funkcję <code>gaderypoluki</code> (wielkie litery; pary GA DE RY PO LU KI).', 'Write <code>gaderypoluki</code> (uppercase; pairs GA DE RY PO LU KI).'), GADERYPOLUKI, 'gaderypoluki', [['KOT'], ['SZYFR HARCERSKI'], ['ABC'], ['']]),
        FN(3, T('Napisz funkcję <code>cezar_male</code>: jak cezar, ale przesuwa też małe litery a–z (w obrębie małych).', 'Write <code>cezar_male</code>: like cezar but also shifts lowercase a–z (within lowercase).'), `func cezar_male(s: string, k: int) -> string
    w: string = ""
    for i from 0 to len(s) - 1
        c: char = s[i]
        if c >= 'A' and c <= 'Z'
            c = chr((ord(c) - ord('A') + k) % 26 + ord('A'))
        elif c >= 'a' and c <= 'z'
            c = chr((ord(c) - ord('a') + k) % 26 + ord('a'))
        w = w + c
    return w`, 'cezar_male', [['Kapibara', 3], ['xyz XYZ', 3], ['Ala ma kota!', 13]]),
        FN(3, T('Napisz funkcję <code>zlam_cezara</code>: znajdź klucz k (0–25), dla którego odszyfrowany tekst zawiera najwięcej liter E (przy remisie – najmniejsze k).', 'Write <code>zlam_cezara</code>: find the key k (0–25) for which the decrypted text has the most E letters (a tie – the smallest k).'), `func zlam_cezara(s: string) -> int
    best: int = 0
    bestIle: int = -1
    for k from 0 to 25
        ile: int = 0
        for i from 0 to len(s) - 1
            c: char = s[i]
            if c >= 'A' and c <= 'Z'
                if (ord(c) - ord('A') + 26 - k) % 26 == 4
                    ile += 1
        if ile > bestIle
            bestIle = ile
            best = k
    return best`, 'zlam_cezara', [['HHH'], ['WHHQDJHU'], ['RBBEEE'], ['ABC']]),
        PROG(2, T('Wczytaj klucz k (pierwsza linia) i tekst (druga linia) – wypisz tekst zaszyfrowany Cezarem (wielkie litery).', 'Read the key k (first line) and a text (second line) – print the text encrypted with Caesar (uppercase letters).'), `main
    k: int = read_int()
    s: string = read_line()
    w: string = ""
    for i from 0 to len(s) - 1
        c: char = s[i]
        if c >= 'A' and c <= 'Z'
            c = chr((ord(c) - ord('A') + k) % 26 + ord('A'))
        w = w + c
    print(w)`, ['3\nKAPIBARA\n', '13\nALA MA KOTA\n', '25\nABC XYZ\n']),
        FILL(2, T('Uzupełnij wzór przesunięcia w szyfrze Cezara.', 'Complete the Caesar shift formula.'), CEZAR.replace("            c = chr((ord(c) - ord('A') + k) % 26 + ord('A'))", "            c = chr((ord(c) - ord('A') + k) % __{26}__ + ord('A'))") + CMAIN('cezar("XYZ", 3)'), T('Alfabet ma 26 liter – reszta z dzielenia przez 26 zawija go.', 'The alphabet has 26 letters – mod 26 wraps it.')),
        BUG(2, CEZAR + CMAIN('cezar("XYZ", 3)'), "            c = chr((ord(c) - ord('A') + k) % 26 + ord('A'))", "            c = chr((ord(c) + k) % 26 + ord('A'))", T('Najpierw trzeba odjąć kod A, by litery miały numery 0–25.', 'First subtract the code of A so letters are numbered 0–25.')),
      ],
    }),
    LES('sz-przest', T('Szyfry przestawieniowe: płotkowy i kolumnowy', 'Transposition ciphers: rail fence and columnar'), {
      theory: T(`<p><b>Szyfr przestawieniowy</b> nie zmienia liter, tylko ich <b>kolejność</b>.</p>
<p><b>Szyfr płotkowy</b> (<i>rail fence</i>) zapisuje tekst zygzakiem w k wierszach, a potem odczytuje wiersz po wierszu. Dla k = 3 tekst „KAPIBARA” wygląda tak:</p>
<pre>K . . . B . . .
. A . I . A . A
. . P . . . R .</pre>
<p>→ <b>KB</b> + <b>AIAA</b> + <b>PR</b> = KBAIAAPR. Znak na pozycji i trafia do wiersza zależnego od i mod 2(k − 1).</p>
${REPR(PLOT, { fn: 'plotkowy', only: ['code', 'pseudo'] })}
<p><b>Szyfr kolumnowy</b>: tekst zapisujemy wierszami w tabeli o k kolumnach i odczytujemy kolumnami.</p>
${REPR(KOLUMNY, { fn: 'kolumnowy' })}`,
      `<p>A <b>transposition cipher</b> does not change letters, only their <b>order</b>.</p>
<p>The <b>rail fence cipher</b> writes the text in a zigzag over k rows and reads it row by row. For k = 3 the text “KAPIBARA” looks like:</p>
<pre>K . . . B . . .
. A . I . A . A
. . P . . . R .</pre>
<p>→ <b>KB</b> + <b>AIAA</b> + <b>PR</b> = KBAIAAPR. The character at position i goes to a row depending on i mod 2(k − 1).</p>
${REPR(PLOT, { fn: 'plotkowy', only: ['code', 'pseudo'] })}
<p>The <b>columnar cipher</b>: write the text row by row in a table of k columns and read it column by column.</p>
${REPR(KOLUMNY, { fn: 'kolumnowy' })}`),
      ex: [
        EX(PLOT + CMAIN('plotkowy("KAPIBARA", 3)'), { fn: 'plotkowy', viz: { text: ['s', 'w'], ptr: ['i', 'r'] }, cap: T('Dla każdego wiersza r zbieramy znaki, które na zygzaku leżą w tym wierszu.', 'For each row r collect the characters lying on that row of the zigzag.') }),
        EX(KOLUMNY + CMAIN('kolumnowy("ALAMAKOTA", 3)'), { fn: 'kolumnowy', viz: { text: ['s', 'w'], ptr: ['i', 'kol'] }, cap: T('ALA / MAK / OTA czytane kolumnami: AMO LAT AKA.', 'ALA / MAK / OTA read by columns: AMO LAT AKA.') }),
      ],
      tasks: [
        QZ(1, T('Czym szyfr przestawieniowy różni się od podstawieniowego?', 'How does a transposition cipher differ from a substitution one?'), [T('zmienia kolejność liter, a nie same litery', 'it changes the order of letters, not the letters'), T('zmienia litery na cyfry', 'it changes letters into digits'), T('nie ma klucza', 'it has no key'), T('działa tylko na liczbach', 'it only works on numbers')], T('Zaszyfrowany tekst ma te same litery w innej kolejności.', 'The ciphertext has the same letters in a different order.')),
        QZ(2, T('Wynik szyfru kolumnowego dla „ABCDEF” i k = 2?', 'The columnar cipher of “ABCDEF” with k = 2?'), ['ACEBDF', 'ABCDEF', 'FEDCBA', 'BADCFE'], T('AB / CD / EF → kolumny ACE i BDF.', 'AB / CD / EF → columns ACE and BDF.')),
        QZ(2, T('Wynik szyfru płotkowego dla „ABCDEF” i k = 2?', 'The rail fence of “ABCDEF” with k = 2?'), ['ACEBDF', 'ABCDEF', 'AFBECD', 'BDFACE'], T('Dla 2 wierszy: parzyste pozycje, potem nieparzyste.', 'For 2 rows: even positions, then odd.')),
        QZ(3, T('Analiza częstości liter pomaga złamać…', 'Letter frequency analysis helps break…'), [T('szyfry podstawieniowe jednoalfabetowe (np. Cezara)', 'monoalphabetic substitution ciphers (e.g. Caesar)'), T('szyfry przestawieniowe', 'transposition ciphers'), T('każdy szyfr natychmiast', 'any cipher instantly'), T('tylko szyfr Vigenère’a', 'only Vigenère')], T('W przestawieniowym częstości liter się nie zmieniają, więc nic nie zdradzają o kluczu.', 'In transposition the frequencies do not change, so they tell nothing about the key.')),
        VAL(2, KOLUMNY, ['kolumnowy', 'ALAMAKOTA', 3], ['ALAMAKOTA', 'AMOLAT', 'ATOKAMALA'], T('ALA / MAK / OTA → AMO + LAT + AKA = AMOLATAKA.', 'ALA / MAK / OTA → AMO + LAT + AKA = AMOLATAKA.')),
        FN(2, T('Napisz szyfr kolumnowy <code>kolumnowy</code>(s, k).', 'Write the columnar cipher <code>kolumnowy</code>(s, k).'), KOLUMNY, 'kolumnowy', [['ALAMAKOTA', 3], ['ABCDEF', 2], ['KAPIBARA', 3], ['ABC', 1]]),
        FN(3, T('Napisz szyfr płotkowy <code>plotkowy</code>(s, k) dla k ≥ 2.', 'Write the rail fence <code>plotkowy</code>(s, k) for k ≥ 2.'), PLOT, 'plotkowy', [['KAPIBARA', 3], ['ABCDEF', 2], ['WEAREDISCOVERED', 3], ['AB', 4]]),
        FN(2, T('Napisz funkcję <code>zamien_pary</code>: zamień miejscami znaki w kolejnych parach (ABCDE → BADCE).', 'Write <code>zamien_pary</code>: swap characters in consecutive pairs (ABCDE → BADCE).'), `func zamien_pary(s: string) -> string
    w: string = ""
    i: int = 0
    while i + 1 < len(s)
        w = w + s[i + 1] + s[i]
        i += 2
    if i < len(s)
        w = w + s[i]
    return w`, 'zamien_pary', [['ABCDE'], ['KAPIBARA'], ['A'], ['']]),
        FN(3, T('Napisz funkcję <code>kolumnowy_odszyfruj</code>(s, k) dla tekstu, którego długość dzieli się przez k.', 'Write <code>kolumnowy_odszyfruj</code>(s, k) for a text whose length is divisible by k.'), `func kolumnowy_odszyfruj(s: string, k: int) -> string
    w: string = ""
    r: int = len(s) / k
    for wiersz from 0 to r - 1
        for kol from 0 to k - 1
            w = w + s[kol * r + wiersz]
    return w`, 'kolumnowy_odszyfruj', [['AMOLATAKA', 3], ['ACEBDF', 2], ['ABCD', 1], ['ABCD', 4]]),
        ORDER(2, T('Ułóż szyfr kolumnowy.', 'Put the columnar cipher in order.'), KOLUMNY, 'pseudo', 'code', T('Dla każdej kolumny idziemy co k znaków.', 'For each column step by k characters.'), { fn: 'kolumnowy' }),
        FILL(3, T('Uzupełnij warunek przynależności znaku do wiersza r w szyfrze płotkowym.', 'Complete the row-membership condition of the rail fence.'), PLOT.replace('            if p == r or p == okres - r', '            if p == r or p == __{okres - r}__') + CMAIN('plotkowy("KAPIBARA", 3)'), T('Na zygzaku w dół mamy p = r, w górę p = okres − r.', 'Going down the zigzag p = r, going up p = period − r.')),
        BUG(2, KOLUMNY + CMAIN('kolumnowy("ALAMAKOTA", 3)'), '            i += k', '            i += 1', T('W tej samej kolumnie kolejny znak jest k pozycji dalej.', 'In the same column the next character is k positions further.')),
      ],
    }),
    LES('sz-vigenere', T('Szyfr Vigenère’a, klucze i funkcje skrótu', 'Vigenère, keys and hash functions'), {
      theory: T(`<p><b>Szyfr Vigenère’a</b> to wiele szyfrów Cezara naraz: klucz jest słowem, a i-ta litera tekstu przesuwa się o numer litery klucza (A = 0, B = 1, …). Klucz powtarzamy w kółko.</p>
${TABLE(['Tekst', 'K', 'A', 'P', 'I'], [['Klucz', 'L', 'O', 'S', 'L'], ['Przesunięcie', '11', '14', '18', '11'], ['Szyfr', 'V', 'O', 'H', 'T']])}
${REPR(VIGENERE, { fn: 'vigenere' })}
<p>Ta sama litera tekstu może dać różne litery szyfru – analiza częstości nie działa wprost.</p>
<p><b>Współcześnie</b>:</p>
<ul><li><b>szyfrowanie symetryczne</b> (np. AES) – ten sam klucz szyfruje i odszyfrowuje; szybkie, ale trzeba bezpiecznie przekazać klucz,</li><li><b>szyfrowanie asymetryczne</b> (np. RSA) – klucz publiczny szyfruje, a tylko prywatny odszyfrowuje; używane np. w HTTPS i podpisach cyfrowych,</li><li><b>funkcje skrótu</b> (np. SHA-256) – jednokierunkowe; przechowuje się nimi hasła.</li></ul>`,
      `<p>The <b>Vigenère cipher</b> is many Caesar ciphers at once: the key is a word and the i-th letter of the text shifts by the number of the key letter (A = 0, B = 1, …). The key repeats.</p>
${TABLE(['Text', 'K', 'A', 'P', 'I'], [['Key', 'L', 'O', 'S', 'L'], ['Shift', '11', '14', '18', '11'], ['Cipher', 'V', 'O', 'H', 'T']])}
${REPR(VIGENERE, { fn: 'vigenere' })}
<p>The same plaintext letter can become different cipher letters – frequency analysis does not work directly.</p>
<p><b>Today</b>:</p>
<ul><li><b>symmetric encryption</b> (e.g. AES) – the same key encrypts and decrypts; fast, but the key must be shared safely,</li><li><b>asymmetric encryption</b> (e.g. RSA) – the public key encrypts, only the private key decrypts; used e.g. in HTTPS and digital signatures,</li><li><b>hash functions</b> (e.g. SHA-256) – one-way; used to store passwords.</li></ul>`),
      ex: [
        EX(VIGENERE + CMAIN('vigenere("KAPIBARA", "LOS")'), { fn: 'vigenere', viz: { text: ['s', 'klucz', 'w'], ptr: ['i'] }, cap: T('Klucz LOS powtarza się: L O S L O S L O.', 'The key LOS repeats: L O S L O S L O.') }),
      ],
      tasks: [
        QZ(1, T('W szyfrowaniu asymetrycznym tekst szyfrujemy kluczem…', 'In asymmetric encryption the text is encrypted with the…'), [T('publicznym odbiorcy', 'recipient’s public key'), T('prywatnym odbiorcy', 'recipient’s private key'), T('wspólnym, tajnym', 'shared secret key'), T('bez klucza', 'no key')], T('Odszyfrować może tylko właściciel klucza prywatnego.', 'Only the private key owner can decrypt.')),
        QZ(2, T('Jak bezpiecznie przechowywać hasła w bazie danych?', 'How to store passwords safely in a database?'), [T('jako skróty (hash) z solą', 'as salted hashes'), T('zwykłym tekstem', 'as plain text'), T('szyfrem Cezara', 'with Caesar'), T('odwrócone', 'reversed')], T('Skrótu nie da się „odszyfrować”.', 'A hash cannot be “decrypted”.')),
        QZ(2, T('Co da szyfr Vigenère’a dla „AAA” z kluczem „BC”?', 'What does Vigenère give for “AAA” with key “BC”?'), ['BCB', 'BBB', 'CCC', 'ABC'], T('Przesunięcia 1, 2, 1.', 'Shifts 1, 2, 1.')),
        QZ(3, T('Dlaczego Vigenère jest trudniejszy do złamania niż Cezar?', 'Why is Vigenère harder to break than Caesar?'), [T('ta sama litera tekstu może dać różne litery szyfru', 'the same plaintext letter can map to different cipher letters'), T('używa cyfr', 'it uses digits'), T('zmienia długość tekstu', 'it changes the text length'), T('nie ma klucza', 'it has no key')], T('Częstości liter się „rozmywają”.', 'Letter frequencies get “blurred”.')),
        VAL(2, VIGENERE, ['vigenere', 'KAPI', 'LOS'], ['KAPI', 'LOSL', 'VOHU'], T('K+L = V, A+O = O, P+S = H, I+L = T.', 'K+L = V, A+O = O, P+S = H, I+L = T.')),
        FN(2, T('Napisz funkcję <code>vigenere</code>(s, klucz) dla wielkich liter A–Z (bez spacji).', 'Write <code>vigenere</code>(s, klucz) for uppercase A–Z (no spaces).'), VIGENERE, 'vigenere', [['KAPIBARA', 'LOS'], ['AAA', 'BC'], ['ATTACKATDAWN', 'LEMON'], ['XYZ', 'A']]),
        FN(3, T('Napisz funkcję <code>vigenere_odszyfruj</code>(s, klucz).', 'Write <code>vigenere_odszyfruj</code>(s, klucz).'), `func vigenere_odszyfruj(s: string, klucz: string) -> string
    w: string = ""
    for i from 0 to len(s) - 1
        p: int = ord(klucz[i % len(klucz)]) - ord('A')
        w = w + chr((ord(s[i]) - ord('A') + 26 - p) % 26 + ord('A'))
    return w`, 'vigenere_odszyfruj', [['VOHTPSCO', 'LOS'], ['BCB', 'BC'], ['LXFOPVEFRNHR', 'LEMON'], ['XYZ', 'A']]),
        FN(3, T('Napisz funkcję <code>skrot</code>: prosty skrót napisu – h = 0, dla każdego znaku h = (h · 31 + kod znaku) mod 1 000 007.', 'Write <code>skrot</code>: a simple string hash – h = 0, for each character h = (h · 31 + code) mod 1 000 007.'), `func skrot(s: string) -> int
    h: long = 0
    for i from 0 to len(s) - 1
        h = (h * 31 + ord(s[i])) % 1000007
    return int(h)`, 'skrot', [['kapibara'], ['a'], [''], ['haslo123']]),
        PROG(3, T('Wczytaj klucz i tekst (dwie linie, wielkie litery bez spacji) i wypisz tekst zaszyfrowany Vigenère’em.', 'Read a key and a text (two lines, uppercase without spaces) and print the Vigenère ciphertext.'), `main
    klucz: string = read_line()
    s: string = read_line()
    w: string = ""
    for i from 0 to len(s) - 1
        p: int = ord(klucz[i % len(klucz)]) - ord('A')
        w = w + chr((ord(s[i]) - ord('A') + p) % 26 + ord('A'))
    print(w)`, ['LOS\nKAPIBARA\n', 'LEMON\nATTACKATDAWN\n', 'A\nXYZ\n']),
        FILL(2, T('Uzupełnij powtarzanie klucza.', 'Complete repeating the key.'), VIGENERE.replace("        p: int = ord(klucz[i % len(klucz)]) - ord('A')", "        p: int = ord(klucz[__{i % len(klucz)}__]) - ord('A')") + CMAIN('vigenere("KAPIBARA", "LOS")'), T('Reszta z dzielenia przez długość klucza „zawija” go.', 'The remainder mod the key length wraps it.')),
        BUG(3, VIGENERE + CMAIN('vigenere("KAPIBARA", "LOS")'), "        p: int = ord(klucz[i % len(klucz)]) - ord('A')", "        p: int = ord(klucz[i % len(klucz)])", T('Przesunięcie to numer litery klucza (A = 0), a nie jej kod.', 'The shift is the key letter’s number (A = 0), not its code.')),
      ],
    }),
  ],
});
