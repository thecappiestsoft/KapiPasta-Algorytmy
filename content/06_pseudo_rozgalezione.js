// Dział 6: Pseudokod – algorytmy rozgałęzione
const SORT3 = `main
    a: int = read_int()
    b: int = read_int()
    c: int = read_int()
    x: int = 0
    if a > b
        x = a
        a = b
        b = x
    if b > c
        x = b
        b = c
        c = x
    if a > b
        x = a
        a = b
        b = x
    print(a, b, c)`;
const PORA = `func pora_roku(m: int) -> int
    if m == 12 or m <= 2
        return 1
    elif m <= 5
        return 2
    elif m <= 8
        return 3
    else
        return 4`;
CH({
  id: 'pseudo-rozg', icon: { neutral: '🔀', bilety: '🚦', odkrywca: '🧭', plywak: '🏊' },
  name: { neutral: T('Pseudokod: algorytmy rozgałęzione', 'Pseudocode: branching algorithms'), bilety: T('Rozjazdy na torach: pseudokod z warunkami', 'Railway junctions: pseudocode with conditions'), odkrywca: T('W lewo czy w prawo? Pseudokod z warunkami', 'Left or right? Pseudocode with conditions'), plywak: T('Który styl? Pseudokod z warunkami', 'Which stroke? Pseudocode with conditions') },
  topic: T('jeżeli … to … w przeciwnym razie, zagnieżdżanie, porządkowanie trzech liczb, znaki, równanie kwadratowe', 'if … then … else, nesting, ordering three numbers, characters, the quadratic equation'),
  lessons: [
    LES('pr-jezeli', T('Jeżeli–to–w przeciwnym razie: przedziały, najbliższa liczba', 'If–then–else: ranges, the nearest number'), {
      theory: T(`<p>W pseudokodzie rozgałęzienie zapisujemy tak:</p>
<pre class="plain">jeżeli warunek to
    instrukcje, gdy prawda
w przeciwnym razie
    instrukcje, gdy fałsz</pre>
<p>Przykład: <b>uporządkowanie trzech liczb</b> rosnąco – trzy porównania z zamianą (to mini-sortowanie bąbelkowe!).</p>
${REPR(SORT3)}
${KEY('Po pierwszych dwóch porównaniach największa liczba jest już w c. Trzecie porównanie ustawia a i b.')}`,
      `<p>In pseudocode a branch is written like this:</p>
<pre class="plain">if condition then
    instructions when true
else
    instructions when false</pre>
<p>Example: <b>ordering three numbers</b> ascending – three comparisons with a swap (a tiny bubble sort!).</p>
${REPR(SORT3)}
${KEY('After the first two comparisons the largest number is already in c. The third comparison orders a and b.')}`),
      ex: [
        EX(SORT3, { stdin: '9\n4\n6\n', tab: 'pseudo', viz: {}, cap: T('Trzy czasy pływaków: 9, 4, 6 – ułóżmy je od najlepszego.', 'Three swimmers’ times: 9, 4, 6 – let us order them from the best.') }),
      ],
      tasks: [
        QZ(1, T('Co wykona się, gdy warunek w „jeżeli … to … w przeciwnym razie” jest fałszywy?', 'What runs when the condition in “if … then … else” is false?'), [T('instrukcje po „w przeciwnym razie”', 'the instructions after “else”'), T('instrukcje po „to”', 'the instructions after “then”'), T('obie części', 'both parts'), T('nic – algorytm się kończy', 'nothing – the algorithm stops')], T('Gałąź „w przeciwnym razie” to gałąź NIE.', 'The “else” branch is the NO branch.')),
        QZ(2, T('Ile porównań wystarczy, by uporządkować trzy liczby (w najgorszym razie)?', 'How many comparisons are enough to order three numbers (in the worst case)?'), ['3', '1', '2', '6'], T('Trzy porównania z zamianami, jak w teorii.', 'Three comparisons with swaps, as in the theory.')),
        OUT(1, SORT3.replace('a: int = read_int()', 'a: int = 9').replace('b: int = read_int()', 'b: int = 4').replace('c: int = read_int()', 'c: int = 6'), ['9 6 4', '4 9 6', '6 4 9'], T('Wynik rosnąco: 4 6 9.', 'Ascending: 4 6 9.'), { show: 'pseudo' }),
        OUT(2, `main
    a: int = 5
    b: int = 5
    if a > b
        print(«"a"|"a"»)
    elif a < b
        print(«"b"|"b"»)
    else
        print(«"remis"|"draw"»)`, ['a', 'b', T('a\nremis', 'a\ndraw')], T('5 = 5 – oba warunki fałszywe, więc gałąź „w przeciwnym razie”.', '5 = 5 – both conditions false, so the “else” branch.'), { show: 'pseudo' }),
        ORDER(2, T('Ułóż pseudokod: wypisz „parzysta” albo „nieparzysta”.', 'Put in order: print “even” or “odd”.'), `main
    n: int = read_int()
    if n % 2 == 0
        print(«"parzysta"|"even"»)
    else
        print(«"nieparzysta"|"odd"»)`, 'pseudo', null, T('Najpierw wczytanie, potem warunek i dwie gałęzie.', 'First reading, then the condition and two branches.')),
        MATCH(2, T('Który kod odpowiada pseudokodowi?', 'Which code matches the pseudocode?'), `main
    n: int = read_int()
    if n >= 10 and n <= 99
        print(«"dwucyfrowa"|"two-digit"»)
    else
        print(«"inna"|"other"»)`, [`main
    n: int = read_int()
    if n >= 10 or n <= 99
        print(«"dwucyfrowa"|"two-digit"»)
    else
        print(«"inna"|"other"»)`, `main
    n: int = read_int()
    if n > 10 and n < 99
        print(«"dwucyfrowa"|"two-digit"»)
    else
        print(«"inna"|"other"»)`], 'pseudo', 'code', T('„i” → &&/and, a granice 10 i 99 są włączone (≥, ≤).', '“and” → &&/and, and the bounds 10 and 99 are included (≥, ≤).'), { stdins: ['10\n', '99\n', '5\n', '150\n'] }),
        FN(1, T('Napisz funkcję <code>dwucyfrowa</code>: czy n ma dokładnie dwie cyfry (dla n ≥ 0)?', 'Write <code>dwucyfrowa</code>: does n have exactly two digits (n ≥ 0)?'), `func dwucyfrowa(n: int) -> bool
    return n >= 10 and n <= 99`, 'dwucyfrowa', [[10], [99], [5], [100], [42]]),
        FN(2, T('Napisz funkcję <code>w_przedziale</code>: czy x należy do przedziału domkniętego [a, b]?', 'Write <code>w_przedziale</code>: is x in the closed interval [a, b]?'), `func w_przedziale(x: int, a: int, b: int) -> bool
    return x >= a and x <= b`, 'w_przedziale', [[5, 1, 10], [1, 1, 10], [10, 1, 10], [0, 1, 10], [11, 1, 10]]),
        PROG(2, T('Wczytaj trzy liczby i wypisz je rosnąco (w jednej linii, oddzielone spacją).', 'Read three numbers and print them ascending (one line, spaces between).'), SORT3.replace(/\n    x: int = 0[\s\S]*print\(a, b, c\)/, `
    ~x: int = 0
    ~if a > b
        ~x = a
        ~a = b
        ~b = x
    ~if b > c
        ~x = b
        ~b = c
        ~c = x
    ~if a > b
        ~x = a
        ~a = b
        ~b = x
    ~print(a, b, c)`), ['9\n4\n6\n', '1\n2\n3\n', '3\n2\n1\n', '5\n5\n1\n']),
        FN(3, T('Napisz funkcję <code>najblizsza</code>: która z liczb a, b jest bliżej x? Zwróć ją; przy remisie – mniejszą.', 'Write <code>najblizsza</code>: which of a, b is closer to x? Return it; on a tie – the smaller one.'), `func najblizsza(x: int, a: int, b: int) -> int
    da: int = abs(x - a)
    db: int = abs(x - b)
    if da < db
        return a
    elif db < da
        return b
    return min(a, b)`, 'najblizsza', [[5, 1, 10], [5, 4, 6], [0, -3, 2], [7, 7, 100]]),
        FILL(2, T('Uzupełnij warunek pierwszej zamiany w porządkowaniu trzech liczb.', 'Fill in the condition of the first swap when ordering three numbers.'), SORT3.replace('    if a > b\n        x = a', '    if __{a > b}__\n        x = a'), T('Zamieniamy, gdy a jest większe od b.', 'Swap when a is greater than b.'), { show: 'pseudo', stdin: '9\n4\n6\n', stdins: ['9\n4\n6\n', '1\n2\n3\n', '3\n1\n2\n'], alt: [['b < a']] }),
        BUG(2, SORT3, '    if b > c', '    if b < c', T('Drugie porównanie przesuwa większą liczbę na koniec – zamieniamy, gdy b > c.', 'The second comparison moves the larger number to the end – swap when b > c.'), { stdin: '9\n4\n6\n' }),
      ],
    }),
    LES('pr-wybor', T('Wiele możliwości: pory roku, BMI, dni miesiąca', 'Many cases: seasons, BMI, days in a month'), {
      theory: T(`<p>Gdy możliwości jest wiele, piszemy łańcuch „jeżeli … w przeciwnym razie jeżeli …”. Przykład: pora roku z numeru miesiąca (1 – zima, 2 – wiosna, 3 – lato, 4 – jesień, przyjmując uproszczenie: XII–II zima, III–V wiosna, VI–VIII lato, IX–XI jesień).</p>
${REPR(PORA, { fn: 'pora_roku' })}
<p>Warunki w łańcuchu mogą korzystać z tego, że wcześniejsze były fałszywe: w drugiej gałęzi wiemy już, że m nie jest 12 ani ≤ 2, więc wystarczy sprawdzić m ≤ 5.</p>
${TIP('Wskaźnik BMI = masa / wzrost² (wzrost w metrach). Typowe progi: &lt; 18,5 niedowaga, &lt; 25 norma, &lt; 30 nadwaga, wyżej otyłość.')}`,
      `<p>With many options we write an “if … else if …” chain. Example: the season from the month number (1 – winter, 2 – spring, 3 – summer, 4 – autumn; simplified: XII–II winter, III–V spring, VI–VIII summer, IX–XI autumn).</p>
${REPR(PORA, { fn: 'pora_roku' })}
<p>Conditions in a chain can use the fact that earlier ones were false: in the second branch we know m is not 12 nor ≤ 2, so it is enough to check m ≤ 5.</p>
${TIP('BMI = mass / height² (height in metres). Typical thresholds: &lt; 18.5 underweight, &lt; 25 normal, &lt; 30 overweight, above – obese.')}`),
      ex: [
        EX(PORA + `

main
    print(pora_roku(7))`, { fn: 'pora_roku', tab: 'pseudo', cap: T('Lipiec – sprawdźmy, w której gałęzi się zatrzymamy.', 'July – let us see in which branch we stop.') }),
      ],
      tasks: [
        VAL(1, PORA, ['pora_roku', 12], ['4', '3', '2'], T('Grudzień to zima – pierwsza gałąź.', 'December is winter – the first branch.'), { show: 'pseudo' }),
        VAL(1, PORA, ['pora_roku', 9], ['3', '1', '2'], T('Wrzesień: nie zima, nie ≤ 5, nie ≤ 8 → 4 (jesień).', 'September: not winter, not ≤ 5, not ≤ 8 → 4 (autumn).'), { show: 'pseudo' }),
        QZ(2, T('Dlaczego w łańcuchu pory roku druga gałąź ma tylko warunek m ≤ 5, a nie m ≥ 3 i m ≤ 5?', 'Why does the second branch of the season chain only check m ≤ 5, not m ≥ 3 and m ≤ 5?'), [T('bo do niej trafiamy tylko, gdy pierwszy warunek był fałszywy', 'because we only get there when the first condition was false'), T('bo m ≥ 3 jest zawsze prawdziwe', 'because m ≥ 3 is always true'), T('to błąd w algorytmie', 'it is a bug'), T('bo kolejność gałęzi jest losowa', 'because the branch order is random')], T('Wcześniejsze warunki „odcinają” część przypadków.', 'Earlier conditions “cut off” some cases.')),
        OUT(2, `main
    m: double = 72.0
    h: double = 1.8
    bmi: double = m / (h * h)
    if bmi < 18.5
        print(«"niedowaga"|"underweight"»)
    elif bmi < 25
        print(«"norma"|"normal"»)
    elif bmi < 30
        print(«"nadwaga"|"overweight"»)
    else
        print(«"otyłość"|"obese"»)`, [T('nadwaga', 'overweight'), T('niedowaga', 'underweight'), T('otyłość', 'obese')], T('72 / 3,24 ≈ 22,2 – norma.', '72 / 3.24 ≈ 22.2 – normal.'), { show: 'pseudo' }),
        FN(1, T('Napisz funkcję <code>pora_roku</code>.', 'Write <code>pora_roku</code>.'), PORA, 'pora_roku', [[1], [2], [3], [5], [6], [8], [9], [11], [12]]),
        FN(2, T('Napisz funkcję <code>bmi_kat</code>: 1 – niedowaga, 2 – norma, 3 – nadwaga, 4 – otyłość (masa w kg, wzrost w cm).', 'Write <code>bmi_kat</code>: 1 – underweight, 2 – normal, 3 – overweight, 4 – obese (mass in kg, height in cm).'), `func bmi_kat(m: double, cm: int) -> int
    h: double = cm / 100.0
    b: double = m / (h * h)
    if b < 18.5
        return 1
    elif b < 25
        return 2
    elif b < 30
        return 3
    return 4`, 'bmi_kat', [[72.0, 180], [50.0, 180], [90.0, 180], [110.0, 175], [60.0, 160]]),
        FN(2, T('Napisz funkcję <code>dni_w_miesiacu</code> (rok nieprzestępny).', 'Write <code>dni_w_miesiacu</code> (a common year).'), `func dni_w_miesiacu(m: int) -> int
    if m == 2
        return 28
    elif m == 4 or m == 6 or m == 9 or m == 11
        return 30
    return 31`, 'dni_w_miesiacu', [[1], [2], [4], [6], [7], [9], [11], [12]]),
        FN(3, T('Napisz funkcję <code>znizka</code>: cena biletu miesięcznego (100 zł) po zniżce: uczeń – 49%, student – 51%, senior (65+) – 78%. <code>typ</code>: 1 – uczeń, 2 – student, 3 – zwykły; wiek decyduje o seniorze (gdy typ 3). Zwróć cenę w groszach.', 'Write <code>znizka</code>: a monthly pass (100) after a discount: pupil – 49%, student – 51%, senior (65+) – 78%. <code>typ</code>: 1 – pupil, 2 – student, 3 – regular; age decides about a senior (for type 3). Return the price in cents.'), `func znizka(typ: int, wiek: int) -> int
    if typ == 1
        return 10000 - 4900
    elif typ == 2
        return 10000 - 5100
    elif wiek >= 65
        return 10000 - 7800
    return 10000`, 'znizka', [[1, 15], [2, 21], [3, 70], [3, 40], [3, 65]]),
        PROG(3, T('Wczytaj numer miesiąca i wypisz liczbę jego dni (rok nieprzestępny); dla liczby spoza 1–12 wypisz 0.', 'Read a month number and print its number of days (a common year); outside 1–12 print 0.'), `main
    m: int = read_int()
    ~if m < 1 or m > 12
        ~print(0)
    ~elif m == 2
        ~print(28)
    ~elif m == 4 or m == 6 or m == 9 or m == 11
        ~print(30)
    ~else
        ~print(31)`, ['1\n', '2\n', '4\n', '12\n', '13\n', '0\n']),
        FILL(2, T('Uzupełnij progi pory roku.', 'Fill in the season thresholds.'), `func pora_roku(m: int) -> int
    if m == 12 or m <= 2
        return 1
    elif m <= __{5}__
        return 2
    elif m <= __{8}__
        return 3
    else
        return 4

main
    print(pora_roku(5), pora_roku(6), pora_roku(8), pora_roku(9))`, T('Wiosna do maja (5), lato do sierpnia (8).', 'Spring until May (5), summer until August (8).'), { show: 'pseudo' }),
        BUG(3, PORA + `

main
    print(pora_roku(1))`, 'if m == 12 or m <= 2', 'if m == 12 and m <= 2', T('Zima to grudzień LUB miesiące 1–2; „i” nigdy nie będzie prawdziwe.', 'Winter is December OR months 1–2; “and” is never true.')),
      ],
    }),
    LES('pr-znaki', T('Rodzaje znaków i równanie kwadratowe', 'Character types and the quadratic equation'), {
      theory: T(`<p>Znaki (char) też porównujemy: litery mają kolejne kody, więc <code>'a' ≤ c ≤ 'z'</code> oznacza małą literę, a <code>'0' ≤ c ≤ '9'</code> – cyfrę. Języki mają też gotowe funkcje (w pseudokodzie: czyCyfra(c), czyWielka(c)…).</p>
${REPR(`func rodzaj_znaku(c: char) -> int
    if c >= '0' and c <= '9'
        return 1
    elif c >= 'a' and c <= 'z'
        return 2
    elif c >= 'A' and c <= 'Z'
        return 3
    return 0`, { fn: 'rodzaj_znaku' })}
<p><b>Równanie kwadratowe</b> ax² + bx + c = 0: liczymy deltę Δ = b² − 4ac. Gdy Δ &gt; 0 – dwa pierwiastki (−b ± √Δ) / 2a, gdy Δ = 0 – jeden (−b / 2a), gdy Δ &lt; 0 – brak pierwiastków rzeczywistych.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    c: int = read_int()
    d: int = b * b - 4 * a * c
    if d > 0
        x1: double = (-b - sqrt(d)) / (2 * a)
        x2: double = (-b + sqrt(d)) / (2 * a)
        print(fmt(x1, 2), fmt(x2, 2))
    elif d == 0
        print(fmt(-b / (2.0 * a), 2))
    else
        print(«"brak"|"none"»)`)}`,
      `<p>Characters (char) can be compared too: letters have consecutive codes, so <code>'a' ≤ c ≤ 'z'</code> means a lowercase letter and <code>'0' ≤ c ≤ '9'</code> – a digit. Languages also have ready functions (in pseudocode: isDigit(c), isUpper(c)…).</p>
${REPR(`func rodzaj_znaku(c: char) -> int
    if c >= '0' and c <= '9'
        return 1
    elif c >= 'a' and c <= 'z'
        return 2
    elif c >= 'A' and c <= 'Z'
        return 3
    return 0`, { fn: 'rodzaj_znaku' })}
<p>The <b>quadratic equation</b> ax² + bx + c = 0: compute Δ = b² − 4ac. When Δ &gt; 0 – two roots (−b ± √Δ) / 2a, when Δ = 0 – one (−b / 2a), when Δ &lt; 0 – no real roots.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    c: int = read_int()
    d: int = b * b - 4 * a * c
    if d > 0
        x1: double = (-b - sqrt(d)) / (2 * a)
        x2: double = (-b + sqrt(d)) / (2 * a)
        print(fmt(x1, 2), fmt(x2, 2))
    elif d == 0
        print(fmt(-b / (2.0 * a), 2))
    else
        print(«"brak"|"none"»)`)}`),
      ex: [
        EX(`main
    a: int = read_int()
    b: int = read_int()
    c: int = read_int()
    d: int = b * b - 4 * a * c
    if d > 0
        x1: double = (-b - sqrt(d)) / (2 * a)
        x2: double = (-b + sqrt(d)) / (2 * a)
        print(fmt(x1, 2), fmt(x2, 2))
    elif d == 0
        print(fmt(-b / (2.0 * a), 2))
    else
        print(«"brak"|"none"»)`, { stdin: '1\n-3\n2\n', tab: 'pseudo', cap: T('x² − 3x + 2 = 0: Δ = 1, pierwiastki 1 i 2.', 'x² − 3x + 2 = 0: Δ = 1, roots 1 and 2.') }),
      ],
      tasks: [
        QZ(1, T('Ile pierwiastków rzeczywistych ma równanie kwadratowe, gdy Δ &lt; 0?', 'How many real roots does a quadratic have when Δ &lt; 0?'), ['0', '1', '2', T('nieskończenie wiele', 'infinitely many')], T('Pierwiastek z liczby ujemnej nie jest liczbą rzeczywistą.', 'The square root of a negative number is not real.')),
        QZ(2, T('Który warunek sprawdza, czy znak c jest cyfrą?', 'Which condition checks that c is a digit?'), ["c ≥ '0' i c ≤ '9'", "c ≥ 0 i c ≤ 9", "c = 'cyfra'", "c ≥ 'a' i c ≤ 'z'"], T('Porównujemy ze znakami \'0\' i \'9\', a nie z liczbami.', 'Compare with the characters \'0\' and \'9\', not with numbers.')),
        VAL(1, `func rodzaj_znaku(c: char) -> int
    if c >= '0' and c <= '9'
        return 1
    elif c >= 'a' and c <= 'z'
        return 2
    elif c >= 'A' and c <= 'Z'
        return 3
    return 0`, ['rodzaj_znaku', 'Q'], ['2', '0', '1'], T('Q to wielka litera – 3.', 'Q is an uppercase letter – 3.'), { show: 'pseudo' }),
        OUT(2, `main
    a: int = 1
    b: int = 2
    c: int = 1
    d: int = b * b - 4 * a * c
    if d > 0
        print(2)
    elif d == 0
        print(fmt(-b / (2.0 * a), 2))
    else
        print(«"brak"|"none"»)`, ['2', '1.00', T('brak', 'none')], T('Δ = 4 − 4 = 0 → x = −2 / 2 = −1.', 'Δ = 4 − 4 = 0 → x = −2 / 2 = −1.'), { show: 'pseudo' }),
        FN(1, T('Napisz funkcję <code>czy_cyfra</code> (bez gotowych funkcji – porównaj z \'0\' i \'9\').', 'Write <code>czy_cyfra</code> (no ready functions – compare with \'0\' and \'9\').'), `func czy_cyfra(c: char) -> bool
    return c >= '0' and c <= '9'`, 'czy_cyfra', [['7'], ['0'], ['9'], ['a'], [' ']]),
        FN(2, T('Napisz funkcję <code>samogloska</code>: czy mała litera c to samogłoska (a, e, i, o, u, y)?', 'Write <code>samogloska</code>: is the lowercase letter c a vowel (a, e, i, o, u, y)?'), `func samogloska(c: char) -> bool
    return c == 'a' or c == 'e' or c == 'i' or c == 'o' or c == 'u' or c == 'y'`, 'samogloska', [['a'], ['y'], ['b'], ['u'], ['z']]),
        FN(2, T('Napisz funkcję <code>zmien_wielkosc</code>: wielką literę zamień na małą, małą na wielką, inne znaki zostaw.', 'Write <code>zmien_wielkosc</code>: turn uppercase into lowercase and vice versa, leave other characters.'), `func zmien_wielkosc(c: char) -> char
    if is_upper(c)
        return lower(c)
    elif is_lower(c)
        return upper(c)
    return c`, 'zmien_wielkosc', [['a'], ['Z'], ['5'], ['k'], ['!']]),
        FN(3, T('Napisz funkcję <code>delta</code> i na jej podstawie <code>pierwiastek_wiekszy</code>: większy pierwiastek równania (zakładamy Δ ≥ 0, a > 0).', 'Write <code>pierwiastek_wiekszy</code>: the larger root (assume Δ ≥ 0, a > 0).'), `func pierwiastek_wiekszy(a: int, b: int, c: int) -> double
    d: int = b * b - 4 * a * c
    return (-b + sqrt(d)) / (2 * a)`, 'pierwiastek_wiekszy', [[1, -3, 2], [1, 2, 1], [2, -2, -12], [1, 0, -16]]),
        PROG(3, T('Wczytaj a, b, c (a ≠ 0) i wypisz pierwiastki równania kwadratowego (dwa miejsca po przecinku, najpierw mniejszy); przy Δ = 0 – jeden, przy Δ &lt; 0 – <code>brak</code>.', 'Read a, b, c (a ≠ 0) and print the roots (two decimals, smaller first); for Δ = 0 – one, for Δ &lt; 0 – <code>none</code>.'), `main
    a: int = read_int()
    b: int = read_int()
    c: int = read_int()
    ~d: int = b * b - 4 * a * c
    ~if d > 0
        ~x1: double = (-b - sqrt(d)) / (2 * a)
        ~x2: double = (-b + sqrt(d)) / (2 * a)
        ~print(fmt(x1, 2), fmt(x2, 2))
    ~elif d == 0
        ~print(fmt(-b / (2.0 * a), 2))
    ~else
        ~print(«"brak"|"none"»)`, ['1\n-3\n2\n', '1\n2\n1\n', '1\n0\n1\n', '2\n-2\n-12\n']),
        FILL(3, T('Uzupełnij wzór na deltę.', 'Fill in the discriminant formula.'), `main
    a: int = read_int()
    b: int = read_int()
    c: int = read_int()
    d: int = __{b * b - 4 * a * c}__
    if d > 0
        print(2)
    elif d == 0
        print(1)
    else
        print(0)`, T('Δ = b² − 4ac.', 'Δ = b² − 4ac.'), { show: 'pseudo', stdin: '1\n-3\n2\n', stdins: ['1\n-3\n2\n', '1\n2\n1\n', '1\n0\n1\n'] }),
        BUG(3, `func czy_cyfra(c: char) -> bool
    return c >= '0' and c <= '9'

main
    if czy_cyfra('9')
        print("9: tak")
    else
        print("9: nie")`, "return c >= '0' and c <= '9'", "return c >= '0' and c < '9'", T('\'9\' też jest cyfrą – granica musi być ≤.', '\'9\' is a digit too – the bound must be ≤.')),
      ],
    }),
  ],
});
