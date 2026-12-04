// Dział 14: Algorytmy tekstowe
const PALI = `func palindrom(s: string) -> bool
    i: int = 0
    j: int = len(s) - 1
    while i < j
        if s[i] != s[j]
            return false
        i += 1
        j -= 1
    return true`;
const ANAGRAM = `func anagramy(a: string, b: string) -> bool
    if len(a) != len(b)
        return false
    licz: int[] = new int[26]
    for i from 0 to len(a) - 1
        licz[ord(a[i]) - ord('a')] += 1
        licz[ord(b[i]) - ord('a')] -= 1
    for k from 0 to 25
        if licz[k] != 0
            return false
    return true`;
const NAIWNY = `func szukaj(t: string, w: string) -> int
    n: int = len(t)
    m: int = len(w)
    for i from 0 to n - m
        j: int = 0
        while j < m and t[i + j] == w[j]
            j += 1
        if j == m
            return i
    return -1`;
const KMP = `func kmp(t: string, w: string) -> int
    m: int = len(w)
    p: int[] = new int[m]
    k: int = 0
    for i from 1 to m - 1
        while k > 0 and w[i] != w[k]
            k = p[k - 1]
        if w[i] == w[k]
            k += 1
        p[i] = k
    ile: int = 0
    k = 0
    for i from 0 to len(t) - 1
        while k > 0 and t[i] != w[k]
            k = p[k - 1]
        if t[i] == w[k]
            k += 1
        if k == m
            ile += 1
            k = p[k - 1]
    return ile`;
const RLE = `func rle(s: string) -> string
    w: string = ""
    i: int = 0
    while i < len(s)
        j: int = i
        while j < len(s) and s[j] == s[i]
            j += 1
        w = w + str(j - i) + s[i]
        i = j
    return w`;
const PESEL = `func pesel_ok(p: string) -> bool
    wagi: int[] = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3]
    s: int = 0
    for i from 0 to 9
        s += (ord(p[i]) - ord('0')) * wagi[i]
    kontrolna: int = (10 - s % 10) % 10
    return kontrolna == ord(p[10]) - ord('0')`;
CH({
  id: 'tekst', icon: { neutral: '🔤', bilety: '🎫', odkrywca: '📜', plywak: '🔤' },
  name: { neutral: T('Algorytmy tekstowe', 'Text algorithms'), bilety: T('Napisy na biletach: algorytmy tekstowe', 'Text on tickets: string algorithms'), odkrywca: T('Odczytywanie starych zwojów: algorytmy tekstowe', 'Reading old scrolls: string algorithms'), plywak: T('Tablica wyników: algorytmy tekstowe', 'The scoreboard: string algorithms') },
  topic: T('palindromy, anagramy, zliczanie znaków, wyszukiwanie wzorca (naiwne, KMP, Boyer–Moore), kompresja RLE, cyfry kontrolne (PESEL, ISBN)', 'palindromes, anagrams, counting characters, pattern search (naive, KMP, Boyer–Moore), RLE compression, check digits (PESEL, ISBN)'),
  lessons: [
    LES('tx-pal', T('Palindromy, anagramy i zliczanie znaków', 'Palindromes, anagrams and counting characters'), {
      theory: T(`<p>Napis to tablica znaków: <code>s[0]</code> to pierwszy znak, <code>s[len(s) − 1]</code> – ostatni. Każdy znak ma kod liczbowy (<code>ord</code>), np. ord('a') = 97, a litery mają kolejne kody.</p>
<p><b>Palindrom</b> czyta się tak samo od przodu i od tyłu (kajak, 12321). Porównujemy znaki dwoma wskaźnikami idącymi do środka:</p>
${REPR(PALI, { fn: 'palindrom' })}
<p><b>Anagramy</b> to słowa z tych samych liter (kotek – tokek). Zliczamy litery w tablicy 26 liczników: dla pierwszego słowa dodajemy, dla drugiego odejmujemy – na końcu wszystkie liczniki muszą być zerami.</p>
${REPR(ANAGRAM, { fn: 'anagramy' })}`,
      `<p>A string is an array of characters: <code>s[0]</code> is the first, <code>s[len(s) − 1]</code> the last. Each character has a numeric code (<code>ord</code>), e.g. ord('a') = 97, and letters have consecutive codes.</p>
<p>A <b>palindrome</b> reads the same forwards and backwards (kayak, 12321). Compare characters with two pointers moving to the middle:</p>
${REPR(PALI, { fn: 'palindrom' })}
<p><b>Anagrams</b> are words made of the same letters (listen – silent). Count letters in 26 counters: add for the first word, subtract for the second – at the end all counters must be zero.</p>
${REPR(ANAGRAM, { fn: 'anagramy' })}`),
      ex: [
        EX(PALI + `

main
    if palindrom("kajak")
        print("tak")
    else
        print("nie")`, { fn: 'palindrom', viz: { text: ['s'], ptr: ['i', 'j'] }, cap: T('Wskaźniki i oraz j zbliżają się do środka.', 'The pointers i and j move towards the middle.') }),
        EX(ANAGRAM + `

main
    if anagramy("kotek", "tokek")
        print("anagramy")
    else
        print("nie")`, { fn: 'anagramy', cap: T('Tablica licz: +1 dla liter pierwszego słowa, −1 dla drugiego.', 'The array licz: +1 for the first word’s letters, −1 for the second’s.') }),
      ],
      tasks: [
        QZ(1, T('Który napis jest palindromem?', 'Which string is a palindrome?'), ['radar', 'rower', 'kapi', 'abca'], T('radar czytany od tyłu to radar.', 'radar backwards is radar.')),
        QZ(1, T('Czy „kotka” i „tokak” są anagramami?', 'Are “kotka” and “tokak” anagrams?'), [T('tak', 'yes'), T('nie – różne długości', 'no – different lengths'), T('nie – inne litery', 'no – different letters'), T('nie da się sprawdzić', 'cannot be checked')], T('Obie mają k, k, o, t, a.', 'Both have k, k, o, t, a.')),
        QZ(2, T('Ile porównań znaków wykona funkcja palindrom dla napisu „kajak”?', 'How many character comparisons does palindrom make for “kajak”?'), ['2', '5', '4', '1'], T('k–k, a–a; potem i = j = 2 i pętla się kończy.', 'k–k, a–a; then i = j = 2 and the loop ends.')),
        VAL(1, PALI, ['palindrom', 'abba'], ['false'], T('a–a, b–b – palindrom.', 'a–a, b–b – a palindrome.')),
        FN(1, T('Napisz funkcję <code>palindrom</code> (dwa wskaźniki).', 'Write <code>palindrom</code> (two pointers).'), PALI, 'palindrom', [['kajak'], ['abba'], ['kapi'], [''], ['a'], ['ab']]),
        FN(1, T('Napisz funkcję <code>ile_razy</code>: ile razy znak c występuje w napisie s.', 'Write <code>ile_razy</code>: how many times c occurs in s.'), `func ile_razy(s: string, c: char) -> int
    k: int = 0
    for i from 0 to len(s) - 1
        if s[i] == c
            k += 1
    return k`, 'ile_razy', [['banana', 'a'], ['kapibara', 'k'], ['', 'x'], ['aaaa', 'b']]),
        FN(2, T('Napisz funkcję <code>odwroc</code>: napis od tyłu (pętlą).', 'Write <code>odwroc</code>: the string reversed (with a loop).'), `func odwroc(s: string) -> string
    w: string = ""
    for i from len(s) - 1 downto 0
        w = w + s[i]
    return w`, 'odwroc', [['kapi'], ['a'], [''], ['Ala ma kota']]),
        FN(2, T('Napisz funkcję <code>anagramy</code> dla słów z małych liter a–z.', 'Write <code>anagramy</code> for words of lowercase a–z.'), ANAGRAM, 'anagramy', [['kotek', 'tokek'], ['abc', 'abd'], ['ab', 'abc'], ['', ''], ['listen', 'silent']]),
        FN(2, T('Napisz funkcję <code>samogloski</code>: liczba samogłosek (a, e, i, o, u, y) w napisie małych liter.', 'Write <code>samogloski</code>: the number of vowels (a, e, i, o, u, y) in a lowercase string.'), `func samogloski(s: string) -> int
    k: int = 0
    for i from 0 to len(s) - 1
        c: char = s[i]
        if c == 'a' or c == 'e' or c == 'i' or c == 'o' or c == 'u' or c == 'y'
            k += 1
    return k`, 'samogloski', [['kapibara'], ['xyz'], [''], ['aeiouy']]),
        FN(3, T('Napisz funkcję <code>palindrom_zdanie</code>: czy napis jest palindromem, jeśli pominąć spacje i wielkość liter (np. „Kobyła ma mały bok” bez polskich znaków: „Kobyla ma maly bok”).', 'Write <code>palindrom_zdanie</code>: is the string a palindrome ignoring spaces and case (e.g. “Never odd or even”).'), `func palindrom_zdanie(s: string) -> bool
    t: string = ""
    for i from 0 to len(s) - 1
        if s[i] != ' '
            t = t + lower(s[i])
    i: int = 0
    j: int = len(t) - 1
    while i < j
        if t[i] != t[j]
            return false
        i += 1
        j -= 1
    return true`, 'palindrom_zdanie', [['Kobyla ma maly bok'], ['Never odd or even'], ['Ala ma kota'], [''], ['A']]),
        FN(3, T('Napisz funkcję <code>najczestsza</code>: najczęstsza litera w napisie małych liter a–z (przy remisie – wcześniejsza w alfabecie).', 'Write <code>najczestsza</code>: the most frequent letter in a lowercase string (a tie – the earlier in the alphabet).'), `func najczestsza(s: string) -> char
    licz: int[] = new int[26]
    for i from 0 to len(s) - 1
        licz[ord(s[i]) - ord('a')] += 1
    b: int = 0
    for k from 1 to 25
        if licz[k] > licz[b]
            b = k
    return chr(ord('a') + b)`, 'najczestsza', [['kapibara'], ['banana'], ['abc'], ['zzzyy']]),
        PROG(2, T('Wczytaj linię tekstu i wypisz liczbę słów (słowa rozdzielone pojedynczymi spacjami; pusta linia = 0).', 'Read a line of text and print the number of words (separated by single spaces; an empty line = 0).'), `main
    s: string = read_line()
    k: int = 0
    for i from 0 to len(s) - 1
        if s[i] != ' ' and (i == 0 or s[i - 1] == ' ')
            k += 1
    print(k)`, ['Ala ma kota\n', 'kapibara\n', '\n', 'to jest test pięciu słów\n']),
        FILL(2, T('Uzupełnij przesuwanie wskaźników w sprawdzaniu palindromu.', 'Fill in moving the pointers in the palindrome check.'), PALI.replace('        i += 1\n        j -= 1', '        i += __{1}__\n        j -= __{1}__') + `

main
    if palindrom("kajak")
        print("tak")
    else
        print("nie")`, T('i idzie w prawo, j w lewo – o jeden znak.', 'i moves right, j left – by one character.')),
        BUG(2, PALI + `

main
    if palindrom("kajak")
        print("tak")
    else
        print("nie")`, '        if s[i] != s[j]', '        if s[i] == s[j]', T('Palindrom psuje RÓŻNICA znaków, a nie ich zgodność.', 'A palindrome is broken by a DIFFERENCE of characters, not a match.')),
      ],
    }),
    LES('tx-wzorzec', T('Wyszukiwanie wzorca: naiwne, KMP, Boyer–Moore', 'Pattern search: naive, KMP, Boyer–Moore'), {
      theory: T(`<p>Szukamy wzorca <i>w</i> (długość m) w tekście <i>t</i> (długość n).</p>
<p><b>Algorytm naiwny</b>: przykładamy wzorzec w każdym miejscu i = 0 … n − m i porównujemy znak po znaku. W najgorszym razie O(n·m).</p>
${REPR(NAIWNY, { fn: 'szukaj' })}
<p><b>KMP (Knutha–Morrisa–Pratta)</b> nigdy nie cofa się w tekście. Najpierw liczy <b>tablicę prefiksową</b> p: p[i] to długość najdłuższego prefiksu wzorca, który jest też sufiksem w[0..i]. Przy niezgodności przesuwa wzorzec od razu o tyle, ile wynika z p. Złożoność O(n + m).</p>
${REPR(KMP, { fn: 'kmp', only: ['code', 'pseudo'] })}
<p><b>Boyer–Moore</b> porównuje wzorzec od końca, a przy niezgodności przeskakuje o wiele pozycji naraz (reguła „złego znaku”) – w praktyce często najszybszy.</p>
${TABLE(['Algorytm', 'Najgorzej', 'Pomysł'], [['naiwny', 'O(n·m)', 'sprawdź każde przesunięcie'], ['KMP', 'O(n + m)', 'tablica prefiksowa, bez cofania w tekście'], ['Boyer–Moore', 'O(n·m), zwykle szybciej', 'porównuj od końca, skacz o wiele znaków']])}`,
      `<p>We search for a pattern <i>w</i> (length m) in a text <i>t</i> (length n).</p>
<p>The <b>naive algorithm</b>: put the pattern at every position i = 0 … n − m and compare character by character. Worst case O(n·m).</p>
${REPR(NAIWNY, { fn: 'szukaj' })}
<p><b>KMP (Knuth–Morris–Pratt)</b> never moves back in the text. First it computes the <b>prefix table</b> p: p[i] is the length of the longest prefix of the pattern that is also a suffix of w[0..i]. On a mismatch it shifts the pattern at once as p tells. Complexity O(n + m).</p>
${REPR(KMP, { fn: 'kmp', only: ['code', 'pseudo'] })}
<p><b>Boyer–Moore</b> compares the pattern from its end and on a mismatch jumps many positions at once (the “bad character” rule) – often the fastest in practice.</p>
${TABLE(['Algorithm', 'Worst case', 'Idea'], [['naive', 'O(n·m)', 'try every shift'], ['KMP', 'O(n + m)', 'a prefix table, no going back in the text'], ['Boyer–Moore', 'O(n·m), usually faster', 'compare from the end, jump many characters']])}`),
      ex: [
        EX(NAIWNY + `

main
    print(szukaj("abrakadabra", "kad"))`, { fn: 'szukaj', viz: { text: ['t', 'w'], ptr: ['i', 'j'] }, cap: T('Wzorzec „kad” przykładany kolejno od i = 0.', 'The pattern “kad” tried from i = 0 on.') }),
        EX(KMP + `

main
    print(kmp("abababab", "abab"))`, { fn: 'kmp', viz: { text: ['t', 'w'], ptr: ['i', 'k'] }, cap: T('KMP liczy wystąpienia „abab” (także nakładające się) – wskaźnik i tylko rośnie.', 'KMP counts “abab” occurrences (overlapping too) – the pointer i only grows.') }),
      ],
      tasks: [
        QZ(1, T('Jaką złożoność ma naiwne wyszukiwanie wzorca w najgorszym przypadku?', 'What is the worst-case complexity of naive pattern search?'), ['O(n·m)', 'O(n + m)', 'O(log n)', 'O(1)'], T('Dla każdego z ok. n przesunięć do m porównań.', 'For each of about n shifts up to m comparisons.')),
        QZ(2, T('Co jest główną zaletą algorytmu KMP?', 'What is the main advantage of KMP?'), [T('nie cofa się w tekście – działa w O(n + m)', 'it never moves back in the text – runs in O(n + m)'), T('nie potrzebuje pamięci', 'it needs no memory'), T('działa tylko na liczbach', 'it only works on numbers'), T('sortuje tekst', 'it sorts the text')], T('Dzięki tablicy prefiksowej.', 'Thanks to the prefix table.')),
        QZ(2, T('Od której strony wzorca porównuje znaki algorytm Boyera–Moore’a?', 'From which end of the pattern does Boyer–Moore compare?'), [T('od końca', 'from the end'), T('od początku', 'from the start'), T('od środka', 'from the middle'), T('losowo', 'randomly')], T('Dzięki temu przy niezgodności może przeskoczyć o wiele pozycji.', 'That lets it jump many positions on a mismatch.')),
        QZ(3, T('Jaka jest tablica prefiksowa KMP dla wzorca „abab”?', 'What is the KMP prefix table for “abab”?'), ['0 0 1 2', '0 1 2 3', '1 2 1 2', '0 0 0 0'], T('„ab” na początku powtarza się: p[2] = 1 („a”), p[3] = 2 („ab”).', '“ab” repeats: p[2] = 1 (“a”), p[3] = 2 (“ab”).')),
        VAL(1, NAIWNY, ['szukaj', 'abrakadabra', 'bra'], ['8', '0', '-1'], T('Pierwsze „bra” zaczyna się na indeksie 1.', 'The first “bra” starts at index 1.')),
        VAL(2, KMP, ['kmp', 'aaaa', 'aa'], ['2', '1', '4'], T('Wystąpienia nakładają się: od 0, 1, 2 – razem 3.', 'Occurrences overlap: at 0, 1, 2 – 3 in total.'), { show: 'pseudo' }),
        FN(1, T('Napisz naiwne wyszukiwanie <code>szukaj</code>: indeks pierwszego wystąpienia wzorca w w tekście t albo −1.', 'Write naive <code>szukaj</code>: the index of the first occurrence of w in t or −1.'), NAIWNY, 'szukaj', [['abrakadabra', 'kad'], ['abrakadabra', 'bra'], ['kapibara', 'xyz'], ['aaa', 'aaaa'], ['abc', 'c']]),
        FN(2, T('Napisz funkcję <code>ile_wystapien</code> (naiwnie, licząc także nakładające się).', 'Write <code>ile_wystapien</code> (naively, counting overlapping ones too).'), `func ile_wystapien(t: string, w: string) -> int
    k: int = 0
    for i from 0 to len(t) - len(w)
        j: int = 0
        while j < len(w) and t[i + j] == w[j]
            j += 1
        if j == len(w)
            k += 1
    return k`, 'ile_wystapien', [['abrakadabra', 'bra'], ['aaaa', 'aa'], ['kapibara', 'x'], ['ab', 'abc']]),
        FN(2, T('Napisz funkcję <code>ostatnie</code>: indeks OSTATNIEGO wystąpienia wzorca albo −1.', 'Write <code>ostatnie</code>: the index of the LAST occurrence or −1.'), `func ostatnie(t: string, w: string) -> int
    for i from len(t) - len(w) downto 0
        j: int = 0
        while j < len(w) and t[i + j] == w[j]
            j += 1
        if j == len(w)
            return i
    return -1`, 'ostatnie', [['abrakadabra', 'bra'], ['abrakadabra', 'kad'], ['kapibara', 'x'], ['ab', 'abc']]),
        FN(3, T('Napisz funkcję <code>kmp</code>: liczba wystąpień wzorca w tekście algorytmem KMP (z tablicą prefiksową).', 'Write <code>kmp</code>: the number of occurrences with KMP (using the prefix table).'), KMP, 'kmp', [['abababab', 'abab'], ['aaaa', 'aa'], ['abrakadabra', 'abra'], ['kapibara', 'x'], ['aabaabaab', 'aab']]),
        FN(3, T('Napisz funkcję <code>najdl_pref_suf</code>: długość najdłuższego właściwego prefiksu napisu, który jest też jego sufiksem (ostatni element tablicy prefiksowej).', 'Write <code>najdl_pref_suf</code>: the length of the longest proper prefix that is also a suffix (the last prefix-table entry).'), `func najdl_pref_suf(w: string) -> int
    m: int = len(w)
    p: int[] = new int[m]
    k: int = 0
    for i from 1 to m - 1
        while k > 0 and w[i] != w[k]
            k = p[k - 1]
        if w[i] == w[k]
            k += 1
        p[i] = k
    return p[m - 1]`, 'najdl_pref_suf', [['abab'], ['aaaa'], ['abcd'], ['abcab'], ['a']]),
        PROG(2, T('Wczytaj tekst i wzorzec (dwie linie) i wypisz wszystkie pozycje wystąpień wzorca, każdą w osobnej linii; gdy nie ma – wypisz „brak”.', 'Read a text and a pattern (two lines) and print all occurrence positions, one per line; if none – print “brak”.'), `main
    t: string = read_line()
    w: string = read_line()
    jest: bool = false
    for i from 0 to len(t) - len(w)
        j: int = 0
        while j < len(w) and t[i + j] == w[j]
            j += 1
        if j == len(w)
            print(i)
            jest = true
    if not jest
        print("brak")`, ['abrakadabra\nbra\n', 'kapibara\nxyz\n', 'aaaa\naa\n']),
        FILL(2, T('Uzupełnij zakres pętli naiwnego wyszukiwania.', 'Fill in the loop range of naive search.'), NAIWNY.replace('    for i from 0 to n - m', '    for i from 0 to __{n - m}__') + `

main
    print(szukaj("abrakadabra", "kad"))`, T('Wzorzec musi się zmieścić: ostatnie przesunięcie to n − m.', 'The pattern must fit: the last shift is n − m.')),
        BUG(3, NAIWNY + `

main
    print(szukaj("abrakadabra", "kad"))`, '        if j == m', '        if j == m - 1', T('Wzorzec pasuje, gdy zgodnych jest wszystkie m znaków.', 'The pattern matches when all m characters agree.')),
      ],
    }),
    LES('tx-kody', T('Kompresja RLE i cyfry kontrolne: PESEL, ISBN, Luhn', 'RLE compression and check digits: PESEL, ISBN, Luhn'), {
      theory: T(`<p><b>RLE</b> (<i>run-length encoding</i>) zastępuje ciąg powtórzeń liczbą i znakiem: <code>AAABBC → 3A2B1C</code>. Działa dobrze dla danych z długimi powtórzeniami (proste obrazy).</p>
${REPR(RLE, { fn: 'rle' })}
<p><b>Cyfra kontrolna</b> wykrywa pomyłki przy przepisywaniu numeru. W numerze <b>PESEL</b> pierwsze 10 cyfr mnożymy przez wagi 1 3 7 9 1 3 7 9 1 3, sumujemy, a cyfra kontrolna to (10 − suma mod 10) mod 10.</p>
${REPR(PESEL, { fn: 'pesel_ok' })}
<p><b>ISBN-10</b>: suma cyfr pomnożonych przez wagi 10, 9, …, 1 musi być podzielna przez 11 (ostatnia „cyfra” X oznacza 10).</p>`,
      `<p><b>RLE</b> (run-length encoding) replaces a run of repeats with a count and the character: <code>AAABBC → 3A2B1C</code>. Works well for data with long runs (simple images).</p>
${REPR(RLE, { fn: 'rle' })}
<p>A <b>check digit</b> detects copying mistakes. In the Polish <b>PESEL</b> number the first 10 digits are multiplied by the weights 1 3 7 9 1 3 7 9 1 3 and summed; the check digit is (10 − sum mod 10) mod 10.</p>
${REPR(PESEL, { fn: 'pesel_ok' })}
<p><b>ISBN-10</b>: the sum of the digits times the weights 10, 9, …, 1 must be divisible by 11 (the last “digit” X means 10).</p>`),
      ex: [
        EX(RLE + `

main
    print(rle("AAABBCDDDD"))`, { fn: 'rle', viz: { text: ['s'], ptr: ['i', 'j'] }, cap: T('j biegnie do końca serii, potem dopisujemy długość serii i znak.', 'j runs to the end of the run, then the run length and the character are appended.') }),
        EX(PESEL + `

main
    if pesel_ok("44051401359")
        print("poprawny")
    else
        print("błędny")`, { fn: 'pesel_ok', cap: T('Suma ważona 101 → cyfra kontrolna (10 − 1) mod 10 = 9.', 'The weighted sum 101 → the check digit (10 − 1) mod 10 = 9.') }),
      ],
      tasks: [
        QZ(1, T('Jak wygląda zapis RLE napisu „WWWWBBW”?', 'What is the RLE of “WWWWBBW”?'), ['4W2B1W', '4W3B', 'W4B2W1', '7W'], T('4 × W, 2 × B, 1 × W.', '4 × W, 2 × B, 1 × W.')),
        QZ(2, T('Dla jakich danych RLE może ZWIĘKSZYĆ rozmiar?', 'For which data can RLE INCREASE the size?'), [T('bez powtórzeń, np. „ABCD”', 'without repeats, e.g. “ABCD”'), T('z długimi seriami', 'with long runs'), T('jednokolorowy obraz', 'a single-colour image'), T('nigdy', 'never')], T('ABCD → 1A1B1C1D – dwa razy dłużej.', 'ABCD → 1A1B1C1D – twice as long.')),
        QZ(2, T('Do czego służy cyfra kontrolna?', 'What is a check digit for?'), [T('do wykrywania pomyłek w numerze', 'to detect mistakes in a number'), T('do szyfrowania', 'for encryption'), T('do sortowania', 'for sorting'), T('do kompresji', 'for compression')], T('Zmiana jednej cyfry zwykle psuje sumę kontrolną.', 'Changing one digit usually breaks the checksum.')),
        VAL(2, RLE, ['rle', 'aabccc'], ['2ab3c', 'a2b1c3', '6'], T('2a, 1b, 3c.', '2a, 1b, 3c.')),
        FN(2, T('Napisz funkcję <code>rle</code> (format: liczba, potem znak).', 'Write <code>rle</code> (format: count, then the character).'), RLE, 'rle', [['AAABBCDDDD'], ['ABC'], [''], ['ZZZZZZZZZZZZ']]),
        FN(3, T('Napisz funkcję <code>rozwin</code>: dekodowanie RLE, gdy liczby są jednocyfrowe (np. 3A2B → AAABB).', 'Write <code>rozwin</code>: RLE decoding with one-digit counts (e.g. 3A2B → AAABB).'), `func rozwin(s: string) -> string
    w: string = ""
    i: int = 0
    while i < len(s)
        k: int = ord(s[i]) - ord('0')
        for j from 1 to k
            w = w + s[i + 1]
        i += 2
    return w`, 'rozwin', [['3A2B'], ['1A1B1C'], [''], ['9Z']]),
        FN(2, T('Napisz funkcję <code>pesel_ok</code>: czy cyfra kontrolna 11-cyfrowego PESEL-u jest poprawna.', 'Write <code>pesel_ok</code>: is the check digit of an 11-digit PESEL correct.'), PESEL, 'pesel_ok', [['44051401359'], ['44051401358'], ['02070803628'], ['90090515836']]),
        FN(3, T('Napisz funkcję <code>isbn10_ok</code>: suma s[i] · (10 − i) dla i = 0..9 podzielna przez 11; ostatni znak może być „X” (= 10).', 'Write <code>isbn10_ok</code>: the sum of s[i] · (10 − i) for i = 0..9 is divisible by 11; the last character may be “X” (= 10).'), `func isbn10_ok(s: string) -> bool
    suma: int = 0
    for i from 0 to 9
        c: int = 10
        if s[i] != 'X'
            c = ord(s[i]) - ord('0')
        suma += c * (10 - i)
    return suma % 11 == 0`, 'isbn10_ok', [['0306406152'], ['0306406153'], ['080442957X'], ['8301130000']]),
        FN(3, T('Napisz funkcję <code>pesel_plec</code>: „K” dla kobiety (przedostatnia cyfra parzysta), „M” dla mężczyzny.', 'Write <code>pesel_plec</code>: “K” for a woman (the second-to-last digit even), “M” for a man.'), `func pesel_plec(p: string) -> char
    if (ord(p[9]) - ord('0')) % 2 == 0
        return 'K'
    return 'M'`, 'pesel_plec', [['44051401359'], ['02070803628'], ['90090515836']]),
        FN(3, T('Napisz funkcję <code>luhn_ok</code>: test Luhna dla numeru karty (od prawej co druga cyfra ×2, jeśli > 9 to −9; suma podzielna przez 10).', 'Write <code>luhn_ok</code>: the Luhn test for a card number (from the right every second digit ×2, if > 9 then −9; the sum divisible by 10).'), `func luhn_ok(s: string) -> bool
    suma: int = 0
    n: int = len(s)
    for i from 0 to n - 1
        c: int = ord(s[n - 1 - i]) - ord('0')
        if i % 2 == 1
            c = c * 2
            if c > 9
                c -= 9
        suma += c
    return suma % 10 == 0`, 'luhn_ok', [['79927398713'], ['79927398710'], ['4539148803436467'], ['0']]),
        PROG(2, T('Wczytaj napis i wypisz, ile ma cyfr, ile liter i ile innych znaków (trzy linie).', 'Read a string and print how many digits, letters and other characters it has (three lines).'), `main
    s: string = read_line()
    c: int = 0
    l: int = 0
    o: int = 0
    for i from 0 to len(s) - 1
        if is_digit(s[i])
            c += 1
        elif is_letter(s[i])
            l += 1
        else
            o += 1
    print(c)
    print(l)
    print(o)`, ['Ala ma 2 koty!\n', '12345\n', '\n']),
        FILL(2, T('Uzupełnij wyliczanie cyfry kontrolnej PESEL.', 'Complete the PESEL check digit.'), PESEL.replace('    kontrolna: int = (10 - s % 10) % 10', '    kontrolna: int = (10 - __{s % 10}__) % 10') + `

main
    if pesel_ok("44051401359")
        print("poprawny")
    else
        print("błędny")`, T('Bierzemy ostatnią cyfrę sumy.', 'Take the last digit of the sum.')),
        BUG(3, RLE + `

main
    print(rle("AAABBC"))`, '        i = j', '        i += 1', T('Po serii przeskakujemy na jej koniec (j), inaczej ta sama seria liczy się wiele razy.', 'After a run jump to its end (j), otherwise the same run is counted many times.')),
      ],
    }),
  ],
});
