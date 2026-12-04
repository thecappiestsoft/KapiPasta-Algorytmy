// Dział 5: Pseudokod – algorytmy liniowe
const NWD_E = `func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a`;
const NWW = NWD_E + `

func nww(a: int, b: int) -> int
    return a / nwd(a, b) * b`;
CH({
  id: 'pseudo-lin', icon: { neutral: '📝', bilety: '🧮', odkrywca: '📜', plywak: '📋' },
  name: { neutral: T('Pseudokod: algorytmy liniowe', 'Pseudocode: linear algorithms'), bilety: T('Cennik w pseudokodzie: algorytmy liniowe', 'A price list in pseudocode: linear algorithms'), odkrywca: T('Dziennik wyprawy: pseudokod liniowy', 'The expedition log: linear pseudocode'), plywak: T('Plan treningu w pseudokodzie: liniowo', 'A training plan in pseudocode: linear') },
  topic: T('notacja pseudokodu: ←, div, mod, wczytaj, wypisz, funkcja, zwróć; NWW, przeliczanie jednostek', 'pseudocode notation: ←, div, mod, read, print, function, return; LCM, unit conversion'),
  lessons: [
    LES('pl-notacja', T('Notacja pseudokodu: przeliczanie jednostek', 'Pseudocode notation: unit conversions'), {
      theory: T(`<p><b>Pseudokod</b> to zapis algorytmu podobny do programu, ale bez szczegółów konkretnego języka (średników, typów, nawiasów klamrowych). Bloki wyznaczają <b>wcięcia</b>.</p>
${TABLE(['Pseudokod', 'Znaczenie', 'Przykład w C#'], [['x ← 5', 'przypisanie', 'x = 5;'], ['wczytaj n', 'wejście', 'n = int.Parse(Console.ReadLine());'], ['wypisz s', 'wyjście', 'Console.WriteLine(s);'], ['a div b, a mod b', 'dzielenie całkowite, reszta', 'a / b, a % b'], ['a ≠ b, a ≤ b', 'relacje', 'a != b, a <= b'], ['i, lub, nie', 'spójniki', '&&, ||, !'], ['funkcja f(x) … zwróć w', 'funkcja z wynikiem', 'static int F(int x) { … return w; }']])}
<p>Przykład: przeliczenie prędkości z km/h na m/s (1 km/h = 1000 m / 3600 s).</p>
${REPR(`main
    v: double = read_double()
    ms: double = v * 1000 / 3600
    print(fmt(ms, 2))`)}
${EXAM('w arkuszach pojawia się pseudokod z ← i pytanie „co wypisze algorytm dla danych …” – śledź wartości zmiennych w tabelce.')}`,
      `<p><b>Pseudocode</b> is an algorithm written similarly to a program but without the details of a specific language (semicolons, types, braces). Blocks are marked with <b>indentation</b>.</p>
${TABLE(['Pseudocode', 'Meaning', 'Example in C#'], [['x ← 5', 'assignment', 'x = 5;'], ['read n', 'input', 'n = int.Parse(Console.ReadLine());'], ['print s', 'output', 'Console.WriteLine(s);'], ['a div b, a mod b', 'integer division, remainder', 'a / b, a % b'], ['a ≠ b, a ≤ b', 'relations', 'a != b, a <= b'], ['and, or, not', 'connectives', '&&, ||, !'], ['function f(x) … return w', 'a function with a result', 'static int F(int x) { … return w; }']])}
<p>Example: converting speed from km/h to m/s (1 km/h = 1000 m / 3600 s).</p>
${REPR(`main
    v: double = read_double()
    ms: double = v * 1000 / 3600
    print(fmt(ms, 2))`)}
${EXAM('exam sheets show pseudocode with ← and ask “what does the algorithm print for the input …” – track the variables in a small table.')}`),
      ex: [
        EX(`main
    v: double = read_double()
    ms: double = v * 1000 / 3600
    print(fmt(ms, 2))`, { stdin: '72\n', tab: 'pseudo', cap: T('Pociąg jedzie 72 km/h – ile to metrów na sekundę?', 'A train goes 72 km/h – how many metres per second is that?') }),
        EX(`main
    a: int = read_int()
    b: int = read_int()
    # zamiana bez zmiennej pomocniczej
    a = a + b
    b = a - b
    a = a - b
    print(a, b)`, { stdin: '3\n8\n', tab: 'pseudo', cap: T('Zamiana wartości bez trzeciej zmiennej – sztuczka z dodawaniem i odejmowaniem.', 'Swapping without a third variable – a trick with adding and subtracting.') }),
      ],
      tasks: [
        QZ(1, T('Co oznacza w pseudokodzie <code>a div b</code>?', 'What does <code>a div b</code> mean in pseudocode?'), [T('dzielenie całkowite', 'integer division'), T('resztę z dzielenia', 'the remainder'), T('dzielenie rzeczywiste', 'real division'), T('dzielnik', 'a divisor')], T('div – ile razy b mieści się w a.', 'div – how many times b fits in a.')),
        QZ(1, T('Jak w pseudokodzie zapisuje się blok instrukcji?', 'How is a block of instructions marked in pseudocode?'), [T('wcięciem', 'with indentation'), T('nawiasami { }', 'with braces { }'), T('średnikiem', 'with a semicolon'), T('kolorem', 'with a colour')], T('Wcięte linie należą do instrukcji nad nimi.', 'Indented lines belong to the instruction above them.')),
        QZ(2, T('Który zapis C# odpowiada pseudokodowi <code>x ← x mod 10</code>?', 'Which C# code matches <code>x ← x mod 10</code>?'), ['x = x % 10;', 'x = x / 10;', 'x == x % 10;', 'x = 10 % x;'], T('mod → %, ← → =.', 'mod → %, ← → =.')),
        OUT(1, `main
    v: double = 72.0
    ms: double = v * 1000 / 3600
    print(fmt(ms, 2))`, ['72.00', '7.20', '259.20'], T('72 · 1000 / 3600 = 20.', '72 · 1000 / 3600 = 20.'), { show: 'pseudo' }),
        OUT(2, `main
    a: int = 3
    b: int = 8
    a = a + b
    b = a - b
    a = a - b
    print(a, b)`, ['3 8', '11 3', '8 8'], T('a = 11, b = 11 − 8 = 3, a = 11 − 3 = 8.', 'a = 11, b = 11 − 8 = 3, a = 11 − 3 = 8.'), { show: 'pseudo' }),
        OUT(2, `main
    x: int = 2024
    y: int = x mod 100
    print(y)`.replace(' mod ', ' % '), ['2024', '20', '4'], T('2024 mod 100 = 24.', '2024 mod 100 = 24.'), { show: 'pseudo' }),
        ORDER(1, T('Ułóż pseudokod przeliczania km/h na m/s.', 'Put the km/h → m/s pseudocode in order.'), `main
    v: double = read_double()
    ms: double = v * 1000 / 3600
    print(fmt(ms, 2))`, 'pseudo', null, T('Wczytaj → oblicz → wypisz.', 'Read → compute → print.')),
        MATCH(2, T('Który kod odpowiada pseudokodowi?', 'Which code matches the pseudocode?'), `main
    a: int = read_int()
    b: int = read_int()
    a = a + b
    b = a - b
    a = a - b
    print(a, b)`, [`main
    a: int = read_int()
    b: int = read_int()
    a = a + b
    b = a - b
    a = b - a
    print(a, b)`, `main
    a: int = read_int()
    b: int = read_int()
    a = a - b
    b = a + b
    a = a - b
    print(a, b)`], 'pseudo', 'code', T('Kolejność: a ← a + b, b ← a − b, a ← a − b.', 'Order: a ← a + b, b ← a − b, a ← a − b.'), { stdins: ['3\n8\n'] }),
        FN(1, T('Napisz funkcję <code>na_ms</code> (km/h → m/s).', 'Write <code>na_ms</code> (km/h → m/s).'), `func na_ms(v: double) -> double
    return v * 1000 / 3600`, 'na_ms', [[72.0], [36.0], [0.0], [100.0]]),
        FN(1, T('Napisz funkcję <code>brutto</code>: cena netto <code>c</code> + 23% VAT.', 'Write <code>brutto</code>: the net price <code>c</code> + 23% VAT.'), `func brutto(c: double) -> double
    return c * 1.23`, 'brutto', [[100.0], [10.0], [0.0], [19.99]]),
        PROG(2, T('Wczytaj a i b, zamień je wartościami <b>bez</b> zmiennej pomocniczej i wypisz <code>a b</code>.', 'Read a and b, swap them <b>without</b> a helper variable and print <code>a b</code>.'), `main
    a: int = read_int()
    b: int = read_int()
    ~a = a + b
    ~b = a - b
    ~a = a - b
    print(a, b)`, ['3\n8\n', '0\n5\n', '-2\n7\n']),
        FILL(1, T('Uzupełnij pseudokod przeliczania km/h na m/s.', 'Complete the km/h → m/s pseudocode.'), `main
    v: double = read_double()
    ms: double = v * __{1000}__ / __{3600}__
    print(fmt(ms, 2))`, T('1 km = 1000 m, 1 h = 3600 s.', '1 km = 1000 m, 1 h = 3600 s.'), { show: 'pseudo', stdin: '72\n' }),
        BUG(2, `main
    a: int = read_int()
    b: int = read_int()
    a = a + b
    b = a - b
    a = a - b
    print(a, b)`, 'b = a - b', 'b = b - a', T('Po a ← a + b stare a to a − b, a nie b − a.', 'After a ← a + b the old a is a − b, not b − a.'), { stdin: '3\n8\n' }),
      ],
    }),
    LES('pl-funkcje', T('Funkcje: NWD, NWW, skracanie ułamków', 'Functions: GCD, LCM, reducing fractions'), {
      theory: T(`<p>Złożone algorytmy dzielimy na <b>funkcje</b>. Funkcja dostaje <b>parametry</b>, wykonuje obliczenia i <b>zwraca</b> wynik. Program główny tylko ją wywołuje.</p>
<p><b>NWW</b> (najmniejsza wspólna wielokrotność) liczymy ze wzoru <code>NWW(a, b) = a · b / NWD(a, b)</code> – a NWD daje algorytm Euklidesa. Żeby uniknąć dużych liczb, najpierw dzielimy: <code>a div NWD(a, b) · b</code>.</p>
${REPR(NWW, { fn: 'nww' })}
${TIP('Wywołanie funkcji w schemacie blokowym rysujemy jako prostokąt z podwójnymi bokami (podprogram).')}`,
      `<p>Complex algorithms are split into <b>functions</b>. A function gets <b>parameters</b>, computes and <b>returns</b> a result. The main program just calls it.</p>
<p>The <b>LCM</b> (least common multiple) comes from <code>LCM(a, b) = a · b / GCD(a, b)</code> – and Euclid’s algorithm gives the GCD. To avoid big numbers we divide first: <code>a div GCD(a, b) · b</code>.</p>
${REPR(NWW, { fn: 'nww' })}
${TIP('In a flowchart a function call is drawn as a rectangle with double sides (a subroutine).')}`),
      ex: [
        EX(NWW + `

main
    print(nww(12, 18))`, { fn: 'nww', tab: 'pseudo', cap: T('NWW(12, 18) = 12 div 6 · 18 = 36. Zobacz na stosie wywołań, jak nww wywołuje nwd.', 'LCM(12, 18) = 12 div 6 · 18 = 36. Watch the call stack: lcm calls gcd.') }),
      ],
      tasks: [
        QZ(1, T('Co oznacza w pseudokodzie <code>zwróć w</code>?', 'What does <code>return w</code> mean in pseudocode?'), [T('funkcja kończy się i oddaje wartość w', 'the function ends and gives back w'), T('wypisz w', 'print w'), T('wczytaj w', 'read w'), T('wróć na początek pętli', 'go back to the loop start')], T('Wartość trafia do miejsca wywołania.', 'The value goes back to where the function was called.')),
        QZ(2, T('Ile wynosi NWW(4, 6)?', 'What is LCM(4, 6)?'), ['12', '24', '2', '6'], T('4 · 6 / NWD(4, 6) = 24 / 2 = 12.', '4 · 6 / GCD(4, 6) = 24 / 2 = 12.')),
        VAL(1, NWW, ['nww', 12, 18], ['216', '6', '18'], T('12 div 6 · 18 = 36.', '12 div 6 · 18 = 36.'), { show: 'pseudo', fn: 'nww' }),
        VAL(2, NWW, ['nww', 7, 5], ['7', '12', '1'], T('7 i 5 są względnie pierwsze – NWW = 35.', '7 and 5 are coprime – LCM = 35.'), { show: 'pseudo', fn: 'nww' }),
        FN(1, T('Napisz funkcję <code>nwd</code> (Euklides z resztą).', 'Write <code>nwd</code> (Euclid with the remainder).'), NWD_E, 'nwd', [[12, 18], [7, 5], [100, 75], [0, 9]]),
        FN(2, T('Napisz funkcję <code>nww</code> – możesz korzystać z gotowej <code>nwd</code>.', 'Write <code>nww</code> – you can use the ready <code>nwd</code>.'), NWD_E + `

func nww(a: int, b: int) -> int
    return a / nwd(a, b) * b`, 'nww', [[12, 18], [7, 5], [4, 6], [10, 10], [21, 6]]),
        FN(3, T('Napisz funkcję <code>skroc_licznik</code>: licznik ułamka a/b po skróceniu (użyj NWD).', 'Write <code>skroc_licznik</code>: the numerator of a/b after reducing (use GCD).'), NWD_E + `

func skroc_licznik(a: int, b: int) -> int
    return a / nwd(a, b)`, 'skroc_licznik', [[6, 8], [5, 7], [12, 4], [100, 75]]),
        FN(3, T('Napisz funkcję <code>nww3</code> – NWW trzech liczb (NWW(NWW(a, b), c)).', 'Write <code>nww3</code> – the LCM of three numbers (LCM(LCM(a, b), c)).'), NWW + `

func nww3(a: int, b: int, c: int) -> int
    return nww(nww(a, b), c)`, 'nww3', [[2, 3, 4], [4, 6, 8], [5, 7, 11], [10, 10, 10]]),
        ORDER(2, T('Ułóż pseudokod funkcji NWD.', 'Put the GCD function pseudocode in order.'), NWD_E, 'pseudo', 'flow', T('Pętla dopóki b ≠ 0: reszta, przesunięcie, na końcu zwróć a.', 'Loop while b ≠ 0: remainder, shift, finally return a.'), { fn: 'nwd' }),
        FILL(2, T('Uzupełnij wzór NWW.', 'Complete the LCM formula.'), NWD_E + `

func nww(a: int, b: int) -> int
    return a / __{nwd(a, b)}__ * b

main
    print(nww(12, 18))`, T('NWW = a div NWD(a, b) · b.', 'LCM = a div GCD(a, b) · b.'), { show: 'pseudo', alt: [['nwd(b, a)']] }),
        BUG(3, NWW + `

main
    print(nww(12, 18))`, 'return a / nwd(a, b) * b', 'return a * b / nwd(a, b) / 2', T('NWW to a · b / NWD – bez dzielenia przez 2.', 'LCM is a · b / GCD – no division by 2.')),
      ],
    }),
    LES('pl-liczby', T('Cyfry i czas bez pętli: div i mod', 'Digits and time without loops: div and mod'), {
      theory: T(`<p>Wiele zadań na liczbach rozwiązuje się samymi działaniami div i mod. Przykłady:</p>
<ul><li>ostatnie dwie cyfry: <code>n mod 100</code>,</li><li>pierwsza cyfra liczby czterocyfrowej: <code>n div 1000</code>,</li><li>zaokrąglenie w dół do pełnych dziesiątek: <code>n div 10 · 10</code>,</li><li>liczba pełnych opakowań po k sztuk i reszta: <code>n div k</code>, <code>n mod k</code>.</li></ul>
${REPR(`main
    n: int = read_int()
    k: int = read_int()
    pelne: int = n / k
    reszta: int = n % k
    print(pelne, reszta)`)}
${TIP('Zaokrąglenie w górę liczby n/k (ile kursów pociągu potrzeba dla n osób, gdy mieści się k): (n + k − 1) div k.')}`,
      `<p>Many number problems are solved with div and mod alone. Examples:</p>
<ul><li>the last two digits: <code>n mod 100</code>,</li><li>the first digit of a four-digit number: <code>n div 1000</code>,</li><li>rounding down to whole tens: <code>n div 10 · 10</code>,</li><li>the number of full packs of k items and what is left: <code>n div k</code>, <code>n mod k</code>.</li></ul>
${REPR(`main
    n: int = read_int()
    k: int = read_int()
    pelne: int = n / k
    reszta: int = n % k
    print(pelne, reszta)`)}
${TIP('Rounding n/k up (how many train runs for n people when k fit): (n + k − 1) div k.')}`),
      ex: [
        EX(`main
    n: int = read_int()
    k: int = read_int()
    pelne: int = n / k
    reszta: int = n % k
    print(pelne, reszta)`, { stdin: '47\n12\n', tab: 'pseudo', cap: T('47 pasażerów, wagon na 12 osób: 3 pełne wagony i 11 osób w czwartym.', '47 passengers, a car for 12: 3 full cars and 11 people in the fourth.') }),
      ],
      tasks: [
        QZ(1, T('Jak otrzymać ostatnie dwie cyfry liczby n?', 'How do you get the last two digits of n?'), ['n mod 100', 'n div 100', 'n mod 10', 'n − 100'], T('Reszta z dzielenia przez 100.', 'The remainder of division by 100.')),
        QZ(2, T('Ile kursów potrzeba dla n = 47 osób, gdy mieści się k = 12? Wzór (n + k − 1) div k daje…', 'How many runs for n = 47 people when k = 12 fit? (n + k − 1) div k gives…'), ['4', '3', '5', '3.9'], T('(47 + 11) div 12 = 58 div 12 = 4.', '(47 + 11) div 12 = 58 div 12 = 4.')),
        OUT(1, `main
    n: int = 47
    k: int = 12
    print(n / k, n % k)`, ['3.9 11', '4 1', '11 3'], T('47 = 3 · 12 + 11.', '47 = 3 · 12 + 11.'), { show: 'pseudo' }),
        OUT(2, `main
    n: int = 2758
    print(n / 10 * 10)
    print(n / 1000)`, ['2758\n2', '2750\n2.758', '275\n2'], T('2758 div 10 · 10 = 2750; 2758 div 1000 = 2.', '2758 div 10 · 10 = 2750; 2758 div 1000 = 2.'), { show: 'pseudo' }),
        FN(1, T('Napisz funkcję <code>ile_kursow</code>: ile przejazdów potrzeba dla n osób, gdy mieści się k (zaokrąglenie w górę).', 'Write <code>ile_kursow</code>: how many runs for n people when k fit (round up).'), `func ile_kursow(n: int, k: int) -> int
    return (n + k - 1) / k`, 'ile_kursow', [[47, 12], [48, 12], [1, 12], [0, 5], [13, 1]]),
        FN(1, T('Napisz funkcję <code>pierwsza_cyfra4</code> – pierwsza cyfra liczby czterocyfrowej.', 'Write <code>pierwsza_cyfra4</code> – the first digit of a four-digit number.'), `func pierwsza_cyfra4(n: int) -> int
    return n / 1000`, 'pierwsza_cyfra4', [[2758], [1000], [9999], [4321]]),
        FN(2, T('Napisz funkcję <code>do_dziesiatek</code>: zaokrąglij n ≥ 0 do najbliższej pełnej dziesiątki (5 w górę).', 'Write <code>do_dziesiatek</code>: round n ≥ 0 to the nearest ten (5 rounds up).'), `func do_dziesiatek(n: int) -> int
    return (n + 5) / 10 * 10`, 'do_dziesiatek', [[2758], [2754], [2755], [0], [5]]),
        FN(2, T('Napisz funkcję <code>na_minuty</code>: czas <code>g</code> godzin i <code>m</code> minut zamień na minuty.', 'Write <code>na_minuty</code>: turn <code>g</code> hours and <code>m</code> minutes into minutes.'), `func na_minuty(g: int, m: int) -> int
    return g * 60 + m`, 'na_minuty', [[1, 30], [0, 45], [2, 0], [23, 59]]),
        FN(3, T('Napisz funkcję <code>roznica_minut</code>: ile minut minęło od <code>g1:m1</code> do <code>g2:m2</code> (tego samego dnia, druga godzina późniejsza).', 'Write <code>roznica_minut</code>: minutes from <code>h1:m1</code> to <code>h2:m2</code> (the same day, the second time later).'), `func roznica_minut(g1: int, m1: int, g2: int, m2: int) -> int
    return g2 * 60 + m2 - (g1 * 60 + m1)`, 'roznica_minut', [[8, 15, 9, 5], [12, 0, 12, 0], [0, 0, 23, 59], [10, 50, 11, 10]]),
        FN(3, T('Napisz funkcję <code>suma_cyfr4</code> – suma cyfr liczby czterocyfrowej, bez pętli.', 'Write <code>suma_cyfr4</code> – the digit sum of a four-digit number, without a loop.'), `func suma_cyfr4(n: int) -> int
    return n / 1000 + n / 100 % 10 + n / 10 % 10 + n % 10`, 'suma_cyfr4', [[2758], [1000], [9999], [1234]]),
        PROG(3, T('Wczytaj godzinę odjazdu (g, m) i czas jazdy w minutach t; wypisz godzinę przyjazdu <code>g m</code> (doba ma 24 h).', 'Read the departure time (h, m) and the travel time t in minutes; print the arrival time <code>h m</code> (a day has 24 h).'), `main
    g: int = read_int()
    m: int = read_int()
    t: int = read_int()
    ~c: int = g * 60 + m + t
    ~print(c / 60 % 24, c % 60)`, ['8\n15\n50\n', '23\n30\n45\n', '0\n0\n1440\n']),
        FILL(2, T('Uzupełnij wzór na liczbę pełnych wagonów i resztę.', 'Complete the formulas for full cars and the rest.'), `main
    n: int = read_int()
    k: int = read_int()
    pelne: int = __{n / k}__
    reszta: int = __{n % k}__
    print(pelne, reszta)`, T('div – pełne wagony, mod – reszta.', 'div – full cars, mod – the rest.'), { show: 'pseudo', stdin: '47\n12\n' }),
        BUG(2, `func ile_kursow(n: int, k: int) -> int
    return (n + k - 1) / k

main
    print(ile_kursow(48, 12))`, 'return (n + k - 1) / k', 'return (n + k) / k', T('Dla 48 osób wystarczą 4 kursy – bez „− 1” wyjdzie 5.', '48 people need 4 runs – without “− 1” you get 5.')),
      ],
    }),
  ],
});
