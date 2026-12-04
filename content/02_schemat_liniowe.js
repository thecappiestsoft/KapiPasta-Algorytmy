// Dział 2: Schematy blokowe – algorytmy liniowe
CH({
  id: 'schemat-lin', icon: { neutral: '🔷', bilety: '🧾', odkrywca: '🗺️', plywak: '⏱️' },
  name: { neutral: T('Schematy blokowe: algorytmy liniowe', 'Flowcharts: linear algorithms'), bilety: T('Rachunki w kasie: schematy liniowe', 'Ticket-office sums: linear flowcharts'), odkrywca: T('Pomiary terenu: schematy liniowe', 'Field measurements: linear flowcharts'), plywak: T('Czasy na torze: schematy liniowe', 'Lane times: linear flowcharts') },
  topic: T('bloki START/STOP, wejście/wyjście, operacje; przypisanie; div i mod; wzory', 'START/STOP, input/output and operation blocks; assignment; div and mod; formulas'),
  lessons: [
    LES('sl-bloki', T('Bloki i strzałki: pola figur', 'Blocks and arrows: areas of shapes'), {
      theory: T(`<p><b>Algorytm liniowy</b> (sekwencyjny) wykonuje wszystkie kroki po kolei, zawsze w tej samej kolejności – bez warunków i pętli. W schemacie blokowym to jedna prosta ścieżka od <b>START</b> do <b>STOP</b>.</p>
${TABLE(['Blok', 'Kształt', 'Przykład'], [['początek / koniec', 'owal (zaokrąglony prostokąt)', 'START, STOP'], ['wejście / wyjście', 'równoległobok', 'wczytaj a, wypisz s'], ['operacja (obliczenie)', 'prostokąt', 's ← a + b'], ['warunek', 'romb (TAK / NIE)', 'a > b – poznasz w następnym dziale']])}
<p>Strzałka <b>←</b> to <b>przypisanie</b>: najpierw liczymy prawą stronę, potem wynik wpisujemy do zmiennej po lewej. Zapis <code>x ← x + 1</code> zwiększa x o 1.</p>
${KEY('Każdy blok (oprócz STOP) ma dokładnie jedną strzałkę wychodzącą. Do bloku może wchodzić kilka strzałek.')}
<p>Przykład: pole i obwód prostokąta.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    pole: int = a * b
    obwod: int = 2 * a + 2 * b
    print(pole)
    print(obwod)`)}
${EXAM('w części praktycznej schemat często trzeba „przetłumaczyć” na kod – każdy blok to zwykle jedna linia programu.')}`,
      `<p>A <b>linear</b> (sequential) algorithm performs all its steps one after another, always in the same order – no conditions or loops. In a flowchart it is a single straight path from <b>START</b> to <b>STOP</b>.</p>
${TABLE(['Block', 'Shape', 'Example'], [['start / end', 'oval (rounded rectangle)', 'START, STOP'], ['input / output', 'parallelogram', 'read a, print s'], ['operation (calculation)', 'rectangle', 's ← a + b'], ['condition', 'diamond (YES / NO)', 'a > b – in the next chapter']])}
<p>The arrow <b>←</b> is <b>assignment</b>: first the right side is computed, then the result goes into the variable on the left. <code>x ← x + 1</code> increases x by 1.</p>
${KEY('Every block (except STOP) has exactly one outgoing arrow. Several arrows may lead into one block.')}
<p>Example: the area and perimeter of a rectangle.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    pole: int = a * b
    obwod: int = 2 * a + 2 * b
    print(pole)
    print(obwod)`)}
${EXAM('in the practical part a flowchart often has to be “translated” into code – each block is usually one line of the program.')}`),
      ex: [
        EX(`main
    a: int = read_int()
    b: int = read_int()
    pole: int = a * b
    obwod: int = 2 * a + 2 * b
    print(pole)
    print(obwod)`, { stdin: '4\n3\n', tab: 'flow', cap: T('Kapi mierzy prostokąt 4 × 3. Przejdź na zakładkę „Schemat blokowy” – podświetlony blok to krok, który zaraz się wykona.', 'Kapi measures a 4 × 3 rectangle. In the “Flowchart” tab the highlighted block is the step about to run.') }),
        EX(`main
    a: int = read_int()
    b: int = read_int()
    # zamiana wartości przez zmienną pomocniczą
    x: int = a
    a = b
    b = x
    print(a, b)`, { stdin: '5\n9\n', tab: 'flow', cap: T('Zamiana dwóch zmiennych wymaga trzeciej – inaczej jedna wartość by zginęła.', 'Swapping two variables needs a third one – otherwise one value would be lost.') }),
      ],
      tasks: [
        QZ(1, T('Ile strzałek wychodzi z bloku operacji (prostokąta)?', 'How many arrows leave an operation block (rectangle)?'), [T('jedna', 'one'), T('dwie', 'two'), T('żadna', 'none'), T('dowolnie wiele', 'any number')], T('Tylko romb ma dwa wyjścia (TAK/NIE).', 'Only a diamond has two exits (YES/NO).')),
        QZ(1, T('Algorytm liniowy to taki, który…', 'A linear algorithm is one that…'), [T('wykonuje kroki po kolei, bez warunków i pętli', 'performs steps in order, without conditions or loops'), T('zawsze ma pętlę', 'always has a loop'), T('ma co najmniej jeden romb', 'has at least one diamond'), T('wywołuje sam siebie', 'calls itself')], T('Liniowy = jedna prosta ścieżka od START do STOP.', 'Linear = one straight path from START to STOP.')),
        QZ(1, T('Co robi blok <code>wypisz s</code>?', 'What does the block <code>print s</code> do?'), [T('pokazuje wartość zmiennej s', 'shows the value of s'), T('wczytuje s z klawiatury', 'reads s from the keyboard'), T('zeruje s', 'sets s to zero'), T('sprawdza, czy s > 0', 'checks whether s > 0')], T('Równoległobok „wypisz” to wyjście.', 'The parallelogram “print” is output.')),
        OUT(1, `main
    a: int = 4
    b: int = 3
    pole: int = a * b
    obwod: int = 2 * a + 2 * b
    print(pole)
    print(obwod)`, ['7\n14', '12\n7', '14\n12'], T('Pole 4 · 3 = 12, obwód 2 · 4 + 2 · 3 = 14.', 'Area 4 · 3 = 12, perimeter 2 · 4 + 2 · 3 = 14.'), { show: 'flow' }),
        OUT(1, `main
    a: int = 5
    b: int = 9
    x: int = a
    a = b
    b = x
    print(a, b)`, ['5 9', '9 9', '5 5'], T('Po zamianie a = 9, b = 5.', 'After the swap a = 9, b = 5.'), { show: 'flow' }),
        OUT(2, `main
    a: int = 5
    b: int = 9
    a = b
    b = a
    print(a, b)`, ['9 5', '5 9', '5 5'], T('Bez zmiennej pomocniczej: a ← 9, a potem b ← a, czyli też 9. Wartość 5 przepadła.', 'Without a helper: a ← 9, then b ← a, so 9 as well. The value 5 is lost.'), { show: 'flow' }),
        BUILD(1, T('Ułóż schemat: wczytaj a i b, policz pole prostokąta, wypisz je.', 'Build the flowchart: read a and b, compute the rectangle area, print it.'), `main
    a: int = read_int()
    b: int = read_int()
    pole: int = a * b
    print(pole)`, ['4\n3\n', '7\n1\n'], T('Wejście → obliczenie → wyjście.', 'Input → calculation → output.')),
        BUILD(3, T('Ułóż schemat zamiany wartości dwóch zmiennych (z pomocniczą x).', 'Build the flowchart that swaps two variables (with a helper x).'), `main
    a: int = read_int()
    b: int = read_int()
    x: int = a
    a = b
    b = x
    print(a, b)`, ['5\n9\n', '1\n2\n'], T('x ← a, a ← b, b ← x – dokładnie w tej kolejności.', 'x ← a, a ← b, b ← x – exactly in that order.')),
        FBLANK(2, T('Którym blokiem trzeba zastąpić ??? , żeby schemat zamieniał wartości a i b?', 'Which block replaces ??? so the flowchart swaps a and b?'), `main
    a: int = read_int()
    b: int = read_int()
    x: int = a
    a = b
    b = __{x}__
    print(a, b)`, ['a', 'b', 'a + b'], T('Do b trafia stara wartość a, przechowana w x.', 'b gets the old value of a, kept in x.'), { stdins: ['5\n9\n'] }),
        FN(1, T('Napisz funkcję <code>pole_prostokata</code>.', 'Write the function <code>pole_prostokata</code>.'), `func pole_prostokata(a: int, b: int) -> int
    return a * b`, 'pole_prostokata', [[4, 3], [10, 10], [0, 5], [7, 1]]),
        FN(1, T('Napisz funkcję <code>pole_trojkata</code>, która zwraca pole trójkąta o podstawie <code>a</code> i wysokości <code>h</code> (wynik rzeczywisty).', 'Write <code>pole_trojkata</code> returning the area of a triangle with base <code>a</code> and height <code>h</code> (a real number).'), `func pole_trojkata(a: int, h: int) -> double
    return a * h / 2.0`, 'pole_trojkata', [[4, 3], [5, 5], [1, 1], [10, 0]]),
        PROG(2, T('Napisz program: wczytaj a i b, zamień je wartościami (przez zmienną pomocniczą) i wypisz <code>a b</code>.', 'Write a program: read a and b, swap them (with a helper variable) and print <code>a b</code>.'), `main
    a: int = read_int()
    b: int = read_int()
    ~x: int = a
    ~a = b
    ~b = x
    print(a, b)`, ['5\n9\n', '1\n1\n', '-3\n8\n']),
        PROG(2, T('Napisz program, który wczytuje długość boku kwadratu i wypisuje jego pole i obwód (w dwóch liniach).', 'Write a program that reads the side of a square and prints its area and perimeter (two lines).'), `main
    ~a: int = read_int()
    ~print(a * a)
    ~print(4 * a)`, ['3\n', '10\n', '0\n']),
      ],
    }),
    LES('sl-divmod', T('Dzielenie całkowite i reszta: cyfry, minuty', 'Integer division and remainder: digits, minutes'), {
      theory: T(`<p>W algorytmach często potrzebujemy <b>dzielenia całkowitego</b> (<b>div</b>) i <b>reszty z dzielenia</b> (<b>mod</b>):</p>
${TABLE(['Działanie', 'Pseudokod', 'C++ / C# / Java', 'Python', 'Przykład'], [['dzielenie całkowite', 'a div b', 'a / b (dla int)', 'a // b', '17 div 5 = 3'], ['reszta', 'a mod b', 'a % b', 'a % b', '17 mod 5 = 2']])}
<p>Dzięki nim rozbijamy liczby na cyfry: <code>n mod 10</code> to ostatnia cyfra, <code>n div 10</code> – liczba bez ostatniej cyfry. Tak samo zamieniamy sekundy na minuty i godziny.</p>
${REPR(`main
    n: int = read_int()
    j: int = n % 10
    d: int = n / 10 % 10
    s: int = n / 100
    print(s, d, j)`)}
${TIP('W C++, C# i Javie dzielenie dwóch liczb całkowitych zawsze obcina część ułamkową: 7 / 2 = 3. Żeby dostać 3.5, jedna z liczb musi być rzeczywista: 7 / 2.0.')}`,
      `<p>Algorithms often need <b>integer division</b> (<b>div</b>) and the <b>remainder</b> (<b>mod</b>):</p>
${TABLE(['Operation', 'Pseudocode', 'C++ / C# / Java', 'Python', 'Example'], [['integer division', 'a div b', 'a / b (for int)', 'a // b', '17 div 5 = 3'], ['remainder', 'a mod b', 'a % b', 'a % b', '17 mod 5 = 2']])}
<p>With them we split numbers into digits: <code>n mod 10</code> is the last digit, <code>n div 10</code> – the number without its last digit. The same way we turn seconds into minutes and hours.</p>
${REPR(`main
    n: int = read_int()
    j: int = n % 10
    d: int = n / 10 % 10
    s: int = n / 100
    print(s, d, j)`)}
${TIP('In C++, C# and Java dividing two integers always drops the fractional part: 7 / 2 = 3. To get 3.5 one of the numbers must be real: 7 / 2.0.')}`),
      ex: [
        EX(`main
    n: int = read_int()
    j: int = n % 10
    d: int = n / 10 % 10
    s: int = n / 100
    print(s, d, j)`, { stdin: '472\n', tab: 'flow', cap: T('Liczba 472 rozbita na setki, dziesiątki i jedności.', 'The number 472 split into hundreds, tens and units.') }),
        EX(`main
    t: int = read_int()
    g: int = t / 3600
    m: int = t % 3600 / 60
    s: int = t % 60
    print(g, m, s)`, { stdin: '3725\n', cap: T('Czas pływania 3725 s to 1 h 2 min 5 s.', '3725 seconds is 1 h 2 min 5 s.') }),
      ],
      tasks: [
        QZ(1, T('Ile wynosi <code>17 div 5</code>?', 'What is <code>17 div 5</code>?'), ['3', '2', '3.4', '5'], T('5 mieści się w 17 trzy razy.', '5 fits into 17 three times.')),
        QZ(1, T('Ile wynosi <code>17 mod 5</code>?', 'What is <code>17 mod 5</code>?'), ['2', '3', '0', '5'], T('17 = 3 · 5 + 2.', '17 = 3 · 5 + 2.')),
        QZ(2, T('Jak w Pythonie zapisać dzielenie całkowite 7 przez 2?', 'How do you write integer division of 7 by 2 in Python?'), ['7 // 2', '7 / 2', '7 div 2', '7 % 2'], T('W Pythonie / zawsze daje liczbę rzeczywistą, a // – całkowitą.', 'In Python / always gives a real number, // an integer.')),
        OUT(1, `main
    n: int = 472
    print(n % 10)
    print(n / 10)`, ['2\n47.2', '47\n2', '4\n72'], T('472 mod 10 = 2, 472 div 10 = 47.', '472 mod 10 = 2, 472 div 10 = 47.'), { show: 'pseudo' }),
        OUT(2, `main
    t: int = 3725
    g: int = t / 3600
    m: int = t % 3600 / 60
    s: int = t % 60
    print(g, m, s)`, ['1 125 5', '1 62 5', '62 5 0'], T('3725 = 1 · 3600 + 125, 125 = 2 · 60 + 5.', '3725 = 1 · 3600 + 125, 125 = 2 · 60 + 5.'), { show: 'flow' }),
        MATCH(2, T('Który pseudokod pasuje do schematu?', 'Which pseudocode matches the flowchart?'), `main
    n: int = read_int()
    j: int = n % 10
    d: int = n / 10 % 10
    print(d, j)`, [`main
    n: int = read_int()
    j: int = n / 10
    d: int = n % 10
    print(d, j)`, `main
    n: int = read_int()
    j: int = n % 10
    d: int = n % 100
    print(d, j)`], 'flow', 'pseudo', T('Ostatnia cyfra to n mod 10, przedostatnia – (n div 10) mod 10.', 'The last digit is n mod 10, the one before – (n div 10) mod 10.'), { stdins: ['472\n', '95\n'] }),
        FN(1, T('Napisz funkcję <code>ostatnia_cyfra</code> (dla n ≥ 0).', 'Write <code>ostatnia_cyfra</code> (for n ≥ 0).'), `func ostatnia_cyfra(n: int) -> int
    return n % 10`, 'ostatnia_cyfra', [[472], [5], [0], [1230]]),
        FN(1, T('Napisz funkcję <code>suma_cyfr3</code>, która zwraca sumę cyfr liczby trzycyfrowej.', 'Write <code>suma_cyfr3</code> returning the digit sum of a three-digit number.'), `func suma_cyfr3(n: int) -> int
    return n / 100 + n / 10 % 10 + n % 10`, 'suma_cyfr3', [[472], [100], [999], [305]]),
        FN(3, T('Napisz funkcję <code>odwroc3</code>, która odwraca liczbę trzycyfrową (472 → 274).', 'Write <code>odwroc3</code> that reverses a three-digit number (472 → 274).'), `func odwroc3(n: int) -> int
    return n % 10 * 100 + n / 10 % 10 * 10 + n / 100`, 'odwroc3', [[472], [100], [999], [305]]),
        FN(2, T('Napisz funkcję <code>minuty</code>: zamień <code>t</code> sekund na pełne minuty.', 'Write <code>minuty</code>: convert <code>t</code> seconds to whole minutes.'), `func minuty(t: int) -> int
    return t / 60`, 'minuty', [[3725], [59], [60], [0]]),
        PROG(3, T('Wczytaj czas w sekundach i wypisz go jako <code>g m s</code> (godziny, minuty, sekundy).', 'Read a time in seconds and print it as <code>h m s</code> (hours, minutes, seconds).'), `main
    t: int = read_int()
    ~g: int = t / 3600
    ~m: int = t % 3600 / 60
    ~s: int = t % 60
    ~print(g, m, s)`, ['3725\n', '59\n', '86399\n']),
        FILL(2, T('Uzupełnij wzory na cyfrę dziesiątek i jedności.', 'Fill in the formulas for the tens and units digits.'), `main
    n: int = read_int()
    j: int = __{n % 10}__
    d: int = __{n / 10 % 10}__
    print(d, j)`, T('Jedności: n mod 10; dziesiątki: (n div 10) mod 10.', 'Units: n mod 10; tens: (n div 10) mod 10.'), { stdin: '472\n', stdins: ['472\n', '95\n'], alt: [[], ['n % 100 / 10']] }),
        BUG(2, `main
    t: int = read_int()
    g: int = t / 3600
    m: int = t % 3600 / 60
    s: int = t % 60
    print(g, m, s)`, 'm: int = ', 'm: int = t / 60', T('Minuty liczymy z reszty po pełnych godzinach: (t mod 3600) div 60.', 'Minutes come from what is left after whole hours: (t mod 3600) div 60.'), { stdin: '3725\n' }),
      ],
    }),
    LES('sl-wzory', T('Wzory: średnia, °F, odległość, pole koła', 'Formulas: average, °F, distance, circle area'), {
      theory: T(`<p>Wiele algorytmów liniowych to po prostu <b>wzory</b>: średnia, przeliczanie jednostek, procenty, odległość punktów. Wynik bywa liczbą <b>rzeczywistą</b> (double) – wypisujemy go z ustaloną liczbą miejsc po przecinku.</p>
${REPR(`main
    c: double = read_double()
    f: double = c * 9 / 5 + 32
    print(fmt(f, 1))`)}
<p>Do pierwiastka używamy funkcji <code>sqrt</code> (w pseudokodzie √). Odległość punktów (x1, y1) i (x2, y2) to √((x2 − x1)² + (y2 − y1)²).</p>
${TIP('Średnia trzech liczb całkowitych: (a + b + c) / 3.0 – liczba 3.0 wymusza dzielenie rzeczywiste.')}`,
      `<p>Many linear algorithms are just <b>formulas</b>: an average, unit conversion, percentages, the distance between points. The result is often a <b>real</b> number (double) – we print it with a fixed number of decimal places.</p>
${REPR(`main
    c: double = read_double()
    f: double = c * 9 / 5 + 32
    print(fmt(f, 1))`)}
<p>For a square root we use <code>sqrt</code> (√ in pseudocode). The distance between (x1, y1) and (x2, y2) is √((x2 − x1)² + (y2 − y1)²).</p>
${TIP('The mean of three integers: (a + b + c) / 3.0 – the 3.0 forces real division.')}`),
      ex: [
        EX(`main
    c: double = read_double()
    f: double = c * 9 / 5 + 32
    print(fmt(f, 1))`, { stdin: '25\n', cap: T('Woda w basenie ma 25°C. Ile to stopni Fahrenheita?', 'The pool water is 25°C. How many degrees Fahrenheit is that?') }),
      ],
      tasks: [
        QZ(1, T('Dlaczego piszemy <code>(a + b) / 2.0</code>, a nie <code>(a + b) / 2</code>, gdy a i b są całkowite?', 'Why write <code>(a + b) / 2.0</code> rather than <code>(a + b) / 2</code> when a and b are integers?'), [T('żeby wynik był rzeczywisty, np. 2.5 zamiast 2', 'to get a real result, e.g. 2.5 instead of 2'), T('bo / 2 jest błędem składni', 'because / 2 is a syntax error'), T('żeby program działał szybciej', 'to make the program faster'), T('nie ma różnicy', 'there is no difference')], T('Dzielenie dwóch int obcina część ułamkową.', 'Dividing two ints drops the fraction.')),
        QZ(2, T('Jak w schemacie blokowym zapisać obliczenie średniej?', 'How do you write the mean calculation in a flowchart?'), [T('w prostokącie: sr ← (a + b) / 2', 'in a rectangle: sr ← (a + b) / 2'), T('w rombie: sr = (a + b) / 2', 'in a diamond: sr = (a + b) / 2'), T('w owalu', 'in an oval'), T('w równoległoboku', 'in a parallelogram')], T('Obliczenia to bloki operacji – prostokąty.', 'Calculations are operation blocks – rectangles.')),
        OUT(1, `main
    a: int = 7
    b: int = 2
    print(a / b)
    print(fmt(a / 2.0, 1))`, ['3.5\n3.5', '3\n3', '4\n3.5'], T('7 / 2 dla int = 3; 7 / 2.0 = 3.5.', '7 / 2 for ints = 3; 7 / 2.0 = 3.5.')),
        OUT(2, `main
    c: double = 25.0
    f: double = c * 9 / 5 + 32
    print(fmt(f, 1))`, ['57.0', '45.0', '77'], T('25 · 9 / 5 + 32 = 45 + 32 = 77.', '25 · 9 / 5 + 32 = 45 + 32 = 77.'), { show: 'flow' }),
        FN(1, T('Napisz funkcję <code>srednia2</code> – średnia dwóch liczb całkowitych (wynik rzeczywisty).', 'Write <code>srednia2</code> – the mean of two integers (a real result).'), `func srednia2(a: int, b: int) -> double
    return (a + b) / 2.0`, 'srednia2', [[2, 3], [10, 10], [0, 1], [-4, 4]]),
        FN(1, T('Napisz funkcję <code>na_fahrenheit</code>: F = C · 9 / 5 + 32.', 'Write <code>na_fahrenheit</code>: F = C · 9 / 5 + 32.'), `func na_fahrenheit(c: double) -> double
    return c * 9 / 5 + 32`, 'na_fahrenheit', [[25.0], [0.0], [100.0], [-40.0]]),
        FN(3, T('Napisz funkcję <code>odleglosc</code> między punktami (x1, y1) i (x2, y2).', 'Write <code>odleglosc</code>: the distance between (x1, y1) and (x2, y2).'), `func odleglosc(x1: int, y1: int, x2: int, y2: int) -> double
    dx: int = x2 - x1
    dy: int = y2 - y1
    return sqrt(dx * dx + dy * dy)`, 'odleglosc', [[0, 0, 3, 4], [1, 1, 1, 1], [-1, 2, 2, -2], [0, 0, 1, 1]]),
        FN(2, T('Napisz funkcję <code>cena_z_rabatem</code>: cena <code>c</code> po rabacie <code>p</code> procent.', 'Write <code>cena_z_rabatem</code>: price <code>c</code> after a <code>p</code> percent discount.'), `func cena_z_rabatem(c: double, p: int) -> double
    return c - c * p / 100`, 'cena_z_rabatem', [[100.0, 20], [50.0, 0], [19.99, 50], [10.0, 100]]),
        FN(3, T('Napisz funkcję <code>pole_kola</code> (π przyjmij jako 3.14159).', 'Write <code>pole_kola</code> (use π = 3.14159).'), `func pole_kola(r: double) -> double
    return 3.14159 * r * r`, 'pole_kola', [[1.0], [2.0], [0.5], [10.0]]),
        FN(3, T('Napisz funkcję <code>srednia_wazona</code> z dwóch ocen <code>o1</code>, <code>o2</code> o wagach <code>w1</code>, <code>w2</code>.', 'Write <code>srednia_wazona</code> of two grades <code>o1</code>, <code>o2</code> with weights <code>w1</code>, <code>w2</code>.'), `func srednia_wazona(o1: int, w1: int, o2: int, w2: int) -> double
    return double(o1 * w1 + o2 * w2) / (w1 + w2)`, 'srednia_wazona', [[5, 2, 3, 1], [4, 1, 4, 1], [6, 3, 1, 1], [2, 1, 5, 4]]),
        PROG(3, T('Wczytaj trzy liczby całkowite i wypisz ich średnią z dwoma miejscami po przecinku.', 'Read three integers and print their mean with two decimal places.'), `main
    a: int = read_int()
    b: int = read_int()
    c: int = read_int()
    ~print(fmt((a + b + c) / 3.0, 2))`, ['1\n2\n2\n', '10\n20\n30\n', '0\n0\n1\n']),
        FILL(2, T('Uzupełnij wzór na odległość punktów.', 'Fill in the distance formula.'), `func odleglosc(x1: int, y1: int, x2: int, y2: int) -> double
    dx: int = x2 - x1
    dy: int = y2 - y1
    return sqrt(__{dx * dx + dy * dy}__)

main
    print(fmt(odleglosc(0, 0, 3, 4), 2))`, T('Twierdzenie Pitagorasa: √(dx² + dy²).', 'Pythagoras: √(dx² + dy²).'), { alt: [['dy * dy + dx * dx']] }),
        BUG(3, `main
    a: int = read_int()
    b: int = read_int()
    sr: double = (a + b) / 2.0
    print(fmt(sr, 1))`, 'sr: double', 'sr: double = (a + b) / 2', T('Dzielenie dwóch liczb całkowitych obcina ułamek – trzeba dzielić przez 2.0.', 'Dividing two integers drops the fraction – divide by 2.0.'), { stdin: '2\n3\n' }),
      ],
    }),
  ],
});
