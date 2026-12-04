// Dział 8: Lista kroków – algorytmy liniowe
const TRAPEZ = `func pole_trapezu(a: int, b: int, h: int) -> double
    return (a + b) * h / 2.0`;
const PRZEJAZD = `func cena_przejazdu(km: int, stawka: int, oplata: int) -> int
    return oplata + km * stawka`;
CH({
  id: 'kroki-lin', icon: { neutral: '🔢', bilety: '🎫', odkrywca: '👣', plywak: '🏊' },
  name: { neutral: T('Lista kroków: algorytmy liniowe', 'List of steps: linear algorithms'), bilety: T('Instrukcja automatu biletowego: lista kroków', 'Ticket machine instructions: a list of steps'), odkrywca: T('Instrukcja z mapy: lista kroków', 'Map instructions: a list of steps'), plywak: T('Rozgrzewka krok po kroku: lista kroków', 'A warm-up step by step: a list of steps') },
  topic: T('numerowane kroki K1, K2, …, dane i wynik, „Zakończ”, przekład listy kroków na schemat i kod', 'numbered steps S1, S2, …, input and output, “Stop”, turning a list of steps into a flowchart and code'),
  lessons: [
    LES('kl-zapis', T('Lista kroków: pole trapezu, cena przejazdu', 'Step lists: trapezium area, fare'), {
      theory: T(`<p><b>Lista kroków</b> to ponumerowane polecenia K1, K2, K3… wykonywane po kolei. Na początku podajemy <b>dane</b> i <b>wynik</b> (specyfikację), a ostatnim krokiem jest <b>„Zakończ”</b>.</p>
<pre class="plain">Dane: a, b, h – podstawy i wysokość trapezu
Wynik: P – pole trapezu
K1: Wczytaj a, b, h.
K2: P ← (a + b) · h / 2.
K3: Wypisz P.
K4: Zakończ.</pre>
<p>W algorytmach liniowych kroki wykonują się dokładnie w kolejności numerów. Każdy krok to jedna czynność – tak jak jeden blok w schemacie.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    h: int = read_int()
    p: double = (a + b) * h / 2.0
    print(fmt(p, 1))`)}
${EXAM('lista kroków bywa w pytaniach „który krok należy zmienić, aby…” – licz kroki uważnie, numer to adres kroku.')}`,
      `<p>A <b>list of steps</b> is numbered commands S1, S2, S3… carried out in order. At the start we give the <b>input</b> and the <b>output</b> (the specification), and the last step is <b>“Stop”</b>.</p>
<pre class="plain">Input: a, b, h – the bases and the height of a trapezoid
Output: P – the area
S1: Read a, b, h.
S2: P ← (a + b) · h / 2.
S3: Print P.
S4: Stop.</pre>
<p>In linear algorithms the steps run exactly in the order of their numbers. Each step is one action – just like one block in a flowchart.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    h: int = read_int()
    p: double = (a + b) * h / 2.0
    print(fmt(p, 1))`)}
${EXAM('lists of steps appear in questions like “which step must be changed so that…” – count steps carefully, the number is the step’s address.')}`),
      ex: [
        EX(`main
    a: int = read_int()
    b: int = read_int()
    h: int = read_int()
    p: double = (a + b) * h / 2.0
    print(fmt(p, 1))`, { stdin: '6\n4\n3\n', tab: 'steps', cap: T('Pole działki w kształcie trapezu: podświetlony jest krok, który wykona się teraz.', 'The area of a trapezoid plot: the highlighted step is the one about to run.') }),
      ],
      tasks: [
        QZ(1, T('Jakim krokiem kończy się lista kroków?', 'Which step ends a list of steps?'), [T('Zakończ', 'Stop'), T('Wypisz', 'Print'), T('Wczytaj', 'Read'), T('Przejdź do K1', 'Go to S1')], T('Ostatni krok to zakończenie algorytmu.', 'The last step ends the algorithm.')),
        QZ(1, T('Co podajemy przed krokami listy?', 'What is given before the steps?'), [T('dane i wynik', 'input and output'), T('język programowania', 'the programming language'), T('liczbę kroków', 'the number of steps'), T('nazwisko autora', 'the author’s name')], T('Specyfikacja: dane i wynik.', 'The specification: input and output.')),
        OUT(1, `main
    a: int = 6
    b: int = 4
    h: int = 3
    p: double = (a + b) * h / 2.0
    print(fmt(p, 1))`, ['30.0', '13.0', '12.0'], T('(6 + 4) · 3 / 2 = 15.', '(6 + 4) · 3 / 2 = 15.'), { show: 'steps' }),
        OUT(2, `main
    x: int = 3
    y: int = x * x
    x = y - x
    y = x + y
    print(x, y)`, ['3 9', '6 9', '9 15'], T('y = 9, x = 9 − 3 = 6, y = 6 + 9 = 15.', 'y = 9, x = 9 − 3 = 6, y = 6 + 9 = 15.'), { show: 'steps' }),
        ORDER(1, T('Ułóż kroki algorytmu pola trapezu.', 'Put the trapezoid area steps in order.'), `main
    a: int = read_int()
    b: int = read_int()
    h: int = read_int()
    p: double = (a + b) * h / 2.0
    print(fmt(p, 1))`, 'steps', 'flow', T('Wczytaj dane, policz, wypisz, zakończ.', 'Read, compute, print, stop.')),
        ORDER(2, T('Ułóż kroki zamiany wartości a i b przez zmienną pomocniczą.', 'Put the steps of swapping a and b via a helper in order.'), `main
    a: int = read_int()
    b: int = read_int()
    x: int = a
    a = b
    b = x
    print(a, b)`, 'steps', null, T('x ← a, a ← b, b ← x.', 'x ← a, a ← b, b ← x.')),
        MATCH(2, T('Która lista kroków odpowiada schematowi?', 'Which list of steps matches the flowchart?'), `main
    a: int = read_int()
    b: int = read_int()
    s: int = (a + b) / 2
    print(s)`, [`main
    a: int = read_int()
    b: int = read_int()
    s: int = a + b / 2
    print(s)`, `main
    a: int = read_int()
    s: int = a / 2
    print(s)`], 'flow', 'steps', T('Średnia: (a + b) div 2 – z nawiasem.', 'Mean: (a + b) div 2 – with brackets.'), { stdins: ['4\n8\n'] }),
        FN(1, T('Napisz funkcję <code>pole_trapezu</code>.', 'Write <code>pole_trapezu</code>.'), TRAPEZ, 'pole_trapezu', [[6, 4, 3], [1, 1, 1], [10, 0, 5], [3, 5, 0]]),
        FN(1, T('Napisz funkcję <code>cena_przejazdu</code>: opłata stała + km · stawka.', 'Write <code>cena_przejazdu</code>: a fixed fee + km · rate.'), PRZEJAZD, 'cena_przejazdu', [[10, 3, 5], [0, 3, 5], [100, 1, 0], [7, 2, 9]]),
        PROG(2, T('Wczytaj a, b, h i wypisz pole trapezu z jednym miejscem po przecinku (tak jak w liście kroków z teorii).', 'Read a, b, h and print the trapezoid area with one decimal place (as in the theory).'), `main
    ~a: int = read_int()
    ~b: int = read_int()
    ~h: int = read_int()
    ~p: double = (a + b) * h / 2.0
    ~print(fmt(p, 1))`, ['6\n4\n3\n', '1\n1\n1\n', '5\n5\n0\n']),
        FILL(1, T('Uzupełnij krok obliczający pole trapezu (podgląd w pseudokodzie).', 'Fill in the step computing the trapezoid area (shown as pseudocode).'), `main
    a: int = read_int()
    b: int = read_int()
    h: int = read_int()
    p: double = __{(a + b) * h / 2.0}__
    print(fmt(p, 1))`, T('Suma podstaw razy wysokość, przez 2.', 'The sum of the bases times the height, divided by 2.'), { show: 'pseudo', stdin: '6\n4\n3\n', alt: [['h * (a + b) / 2.0', '(b + a) * h / 2.0']] }),
        BUG(2, `main
    a: int = read_int()
    b: int = read_int()
    h: int = read_int()
    p: double = (a + b) * h / 2.0
    print(fmt(p, 1))`, 'p: double', 'p: double = a + b * h / 2.0', T('Bez nawiasu mnożymy tylko b przez h.', 'Without brackets only b is multiplied by h.'), { stdin: '6\n4\n3\n' }),
      ],
    }),
    LES('kl-dane', T('Przeliczenia: waluty, jednostki, tempo', 'Conversions: currency, units, pace'), {
      theory: T(`<p>Dobrze napisana lista kroków zaczyna się od specyfikacji – to umowa, co algorytm dostaje i co oddaje. Przykład: przeliczenie kwoty na euro po kursie (kurs w groszach za euro, wynik w eurocentach, zaokrąglony w dół).</p>
<pre class="plain">Dane: zl – kwota w groszach (liczba naturalna), kurs – cena 1 € w groszach
Wynik: eurocenty
K1: Wczytaj zl, kurs.
K2: wynik ← zl · 100 div kurs.
K3: Wypisz wynik.
K4: Zakończ.</pre>
${REPR(`func na_eurocenty(zl: int, kurs: int) -> int
    return zl * 100 / kurs`, { fn: 'na_eurocenty' })}
${TIP('Pieniądze najbezpieczniej liczyć w groszach (liczby całkowite) – liczby rzeczywiste mają błędy zaokrągleń, np. 0,1 + 0,2 ≠ 0,3.')}`,
      `<p>A well-written list of steps starts with the specification – an agreement on what the algorithm gets and returns. Example: converting an amount to euro at a given rate (the rate in cents per euro, the result in euro cents, rounded down).</p>
<pre class="plain">Input: zl – the amount in cents (a natural number), kurs – the price of 1 € in cents
Output: euro cents
S1: Read zl, kurs.
S2: result ← zl · 100 div kurs.
S3: Print result.
S4: Stop.</pre>
${REPR(`func na_eurocenty(zl: int, kurs: int) -> int
    return zl * 100 / kurs`, { fn: 'na_eurocenty' })}
${TIP('Money is safest in cents (integers) – real numbers have rounding errors, e.g. 0.1 + 0.2 ≠ 0.3.')}`),
      ex: [
        EX(`func na_eurocenty(zl: int, kurs: int) -> int
    return zl * 100 / kurs

main
    print(na_eurocenty(10000, 432))`, { fn: 'na_eurocenty', tab: 'steps', cap: T('100 zł po kursie 4,32 zł za euro.', '100 zł at 4.32 zł per euro.') }),
      ],
      tasks: [
        QZ(1, T('Dlaczego kwoty pieniędzy najlepiej trzymać w groszach?', 'Why is it best to keep money in cents?'), [T('liczby całkowite nie mają błędów zaokrągleń', 'integers have no rounding errors'), T('bo grosze są mniejsze', 'because cents are smaller'), T('bo komputer nie zna złotówek', 'because computers do not know złoty'), T('to bez znaczenia', 'it does not matter')], T('Typ double przybliża ułamki dziesiętne.', 'A double only approximates decimal fractions.')),
        VAL(1, `func na_eurocenty(zl: int, kurs: int) -> int
    return zl * 100 / kurs`, ['na_eurocenty', 10000, 432], ['2315', '2314.81', '23'], T('1 000 000 div 432 = 2314.', '1 000 000 div 432 = 2314.'), { show: 'steps' }),
        VAL(2, PRZEJAZD, ['cena_przejazdu', 12, 3, 8], ['36', '96', '23'], T('8 + 12 · 3 = 44.', '8 + 12 · 3 = 44.'), { show: 'steps' }),
        FN(1, T('Napisz funkcję <code>na_eurocenty</code>.', 'Write <code>na_eurocenty</code>.'), `func na_eurocenty(zl: int, kurs: int) -> int
    return zl * 100 / kurs`, 'na_eurocenty', [[10000, 432], [432, 432], [0, 400], [999, 450]]),
        FN(2, T('Napisz funkcję <code>srodek</code>: współrzędna x środka odcinka od x1 do x2 (liczba rzeczywista).', 'Write <code>srodek</code>: the x of the midpoint between x1 and x2 (a real number).'), `func srodek(x1: int, x2: int) -> double
    return (x1 + x2) / 2.0`, 'srodek', [[0, 10], [3, 4], [-5, 5], [7, 7]]),
        FN(2, T('Napisz funkcję <code>na_cm</code>: zamień <code>m</code> metrów i <code>c</code> centymetrów na centymetry.', 'Write <code>na_cm</code>: convert <code>m</code> metres and <code>c</code> centimetres to centimetres.'), `func na_cm(m: int, c: int) -> int
    return m * 100 + c`, 'na_cm', [[1, 75], [0, 5], [3, 0], [12, 99]]),
        FN(3, T('Napisz funkcję <code>czas_przeplyniecia</code>: ile sekund (zaokrąglając w dół) zajmie przepłynięcie <code>d</code> metrów z prędkością <code>v</code> cm/s.', 'Write <code>czas_przeplyniecia</code>: how many seconds (rounded down) it takes to swim <code>d</code> metres at <code>v</code> cm/s.'), `func czas_przeplyniecia(d: int, v: int) -> int
    return d * 100 / v`, 'czas_przeplyniecia', [[50, 150], [100, 200], [25, 99], [0, 100]]),
        FN(3, T('Napisz funkcję <code>tempo</code>: średni czas na 100 m (w sekundach, liczba rzeczywista), gdy <code>d</code> metrów przepłynięto w <code>t</code> sekund.', 'Write <code>tempo</code>: the average time per 100 m (seconds, a real number) when <code>d</code> metres took <code>t</code> seconds.'), `func tempo(d: int, t: int) -> double
    return t * 100.0 / d`, 'tempo', [[400, 360], [50, 30], [1500, 1200], [100, 61]]),
        ORDER(2, T('Ułóż kroki przeliczania kwoty na eurocenty (program główny wczytuje dane).', 'Put the steps of converting to euro cents in order (the main program reads the data).'), `main
    zl: int = read_int()
    kurs: int = read_int()
    w: int = zl * 100 / kurs
    print(w)`, 'steps', 'pseudo', T('Wczytanie danych przed obliczeniem.', 'Reading the data comes before the calculation.')),
        PROG(2, T('Wczytaj kwotę w groszach i kurs, wypisz liczbę eurocentów.', 'Read an amount in cents and the rate, print the euro cents.'), `main
    zl: int = read_int()
    kurs: int = read_int()
    ~print(zl * 100 / kurs)`, ['10000\n432\n', '432\n432\n', '1\n400\n']),
        BUG(3, `func na_eurocenty(zl: int, kurs: int) -> int
    return zl * 100 / kurs

main
    print(na_eurocenty(10000, 432))`, 'return zl * 100 / kurs', 'return zl / kurs * 100', T('Najpierw mnożymy, potem dzielimy całkowicie – inaczej gubimy całą część ułamkową (100 · 23 zamiast 2314).', 'Multiply first, then divide – otherwise the fraction is lost (100 · 23 instead of 2314).')),
      ],
    }),
    LES('kl-kod', T('Od listy kroków do kodu: sumy ciągów (Gauss)', 'From a step list to code: sums of sequences (Gauss)'), {
      theory: T(`<p>Każdy krok listy zamieniamy na instrukcję programu: „Wczytaj” → wczytanie, „x ← …” → przypisanie, „Wypisz” → wypisanie. Krok „Zakończ” to koniec programu głównego (albo zwrócenie wyniku w funkcji).</p>
${TABLE(['Krok', 'Python', 'C#'], [['Wczytaj n.', 'n = int(input())', 'int n = int.Parse(Console.ReadLine());'], ['s ← n · (n + 1) div 2.', 's = n * (n + 1) // 2', 'int s = n * (n + 1) / 2;'], ['Wypisz s.', 'print(s)', 'Console.WriteLine(s);'], ['Zakończ.', '(koniec pliku)', '}']])}
${REPR(`main
    n: int = read_int()
    s: int = n * (n + 1) / 2
    print(s)`)}`,
      `<p>Each step becomes a program instruction: “Read” → input, “x ← …” → assignment, “Print” → output. The “Stop” step is the end of the main program (or returning the result in a function).</p>
${TABLE(['Step', 'Python', 'C#'], [['Read n.', 'n = int(input())', 'int n = int.Parse(Console.ReadLine());'], ['s ← n · (n + 1) div 2.', 's = n * (n + 1) // 2', 'int s = n * (n + 1) / 2;'], ['Print s.', 'print(s)', 'Console.WriteLine(s);'], ['Stop.', '(end of file)', '}']])}
${REPR(`main
    n: int = read_int()
    s: int = n * (n + 1) / 2
    print(s)`)}`),
      ex: [
        EX(`main
    n: int = read_int()
    s: int = n * (n + 1) / 2
    print(s)`, { stdin: '100\n', tab: 'steps', cap: T('Suma 1 + … + 100 wzorem Gaussa – przełącz na kod i porównaj z listą kroków.', 'Sum 1 + … + 100 with Gauss’s formula – switch to the code and compare with the steps.') }),
      ],
      tasks: [
        QZ(1, T('Czemu w programie odpowiada krok „Wczytaj n.”?', 'What does the step “Read n.” become in a program?'), [T('instrukcja wczytania (input / ReadLine / cin / Scanner)', 'an input instruction (input / ReadLine / cin / Scanner)'), T('instrukcja wypisania', 'an output instruction'), T('pętla', 'a loop'), T('komentarz', 'a comment')], T('Wczytaj = wejście.', 'Read = input.')),
        MATCH(1, T('Który kod odpowiada liście kroków?', 'Which code matches the list of steps?'), `main
    n: int = read_int()
    s: int = n * (n + 1) / 2
    print(s)`, [`main
    n: int = read_int()
    s: int = n * n + 1 / 2
    print(s)`, `main
    n: int = read_int()
    s: int = (n + 1) / 2
    print(s)`], 'steps', 'code', T('Wzór n · (n + 1) div 2 – z nawiasem.', 'The formula n · (n + 1) div 2 – with brackets.'), { stdins: ['100\n', '5\n'] }),
        MATCH(2, T('Który schemat odpowiada liście kroków?', 'Which flowchart matches the list of steps?'), `main
    a: int = read_int()
    b: int = read_int()
    a = a * 2
    b = b + a
    print(b)`, [`main
    a: int = read_int()
    b: int = read_int()
    b = b + a
    a = a * 2
    print(b)`, `main
    a: int = read_int()
    b: int = read_int()
    a = a * 2
    b = b + a
    print(a)`], 'steps', 'flow', T('Kolejność kroków ma znaczenie: najpierw a ← 2a, potem b ← b + a.', 'The order matters: first a ← 2a, then b ← b + a.'), { stdins: ['3\n4\n'] }),
        OUT(1, `main
    n: int = 10
    s: int = n * (n + 1) / 2
    print(s)`, ['110', '50', '11'], T('10 · 11 / 2 = 55.', '10 · 11 / 2 = 55.'), { show: 'steps' }),
        FN(1, T('Napisz funkcję <code>gauss</code> według listy kroków z teorii.', 'Write <code>gauss</code> following the steps in the theory.'), `func gauss(n: int) -> int
    return n * (n + 1) / 2`, 'gauss', [[100], [1], [0], [10]]),
        FN(2, T('Napisz funkcję <code>suma_od_do</code>: suma liczb od a do b (a ≤ b) – wzorem, bez pętli.', 'Write <code>suma_od_do</code>: the sum of numbers from a to b (a ≤ b) – with a formula, no loop.'), `func suma_od_do(a: int, b: int) -> int
    return (a + b) * (b - a + 1) / 2`, 'suma_od_do', [[1, 100], [5, 5], [3, 7], [-2, 2], [10, 20]]),
        FN(3, T('Napisz funkcję <code>suma_ciagu</code>: suma n pierwszych wyrazów ciągu arytmetycznego a1, a1 + r, …', 'Write <code>suma_ciagu</code>: the sum of the first n terms of the arithmetic sequence a1, a1 + r, …'), `func suma_ciagu(a1: int, r: int, n: int) -> int
    an: int = a1 + (n - 1) * r
    return (a1 + an) * n / 2`, 'suma_ciagu', [[1, 1, 100], [2, 3, 5], [10, -2, 6], [7, 0, 4]]),
        PROG(1, T('Napisz program według listy kroków: wczytaj n, policz s = n(n + 1) div 2, wypisz s.', 'Write the program from the steps: read n, s = n(n + 1) div 2, print s.'), `main
    ~n: int = read_int()
    ~s: int = n * (n + 1) / 2
    ~print(s)`, ['100\n', '1\n', '0\n']),
        PROG(3, T('K1: Wczytaj a, b. K2: s ← a + b. K3: r ← a − b. K4: Wypisz s · r. K5: Zakończ. Napisz program.', 'S1: Read a, b. S2: s ← a + b. S3: r ← a − b. S4: Print s · r. S5: Stop. Write the program.'), `main
    ~a: int = read_int()
    ~b: int = read_int()
    ~s: int = a + b
    ~r: int = a - b
    ~print(s * r)`, ['5\n3\n', '2\n7\n', '0\n0\n']),
        FILL(2, T('Uzupełnij kod według kroku K2: s ← n · (n + 1) div 2.', 'Fill in the code from S2: s ← n · (n + 1) div 2.'), `main
    n: int = read_int()
    s: int = __{n * (n + 1) / 2}__
    print(s)`, T('Wzór Gaussa.', 'Gauss’s formula.'), { stdin: '100\n', alt: [['(n + 1) * n / 2']] }),
        BUG(3, `func suma_od_do(a: int, b: int) -> int
    return (a + b) * (b - a + 1) / 2

main
    print(suma_od_do(3, 7))`, 'return (a + b)', 'return (a + b) * (b - a) / 2', T('Od a do b jest b − a + 1 liczb (obie granice się liczą).', 'From a to b there are b − a + 1 numbers (both ends count).')),
      ],
    }),
  ],
});
