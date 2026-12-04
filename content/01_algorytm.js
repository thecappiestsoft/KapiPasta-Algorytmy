// Dział 1: Co to jest algorytm?
CH({
  id: 'algorytm', icon: { neutral: '🧠', bilety: '🎫', odkrywca: '🧭', plywak: '🏊' },
  name: { neutral: T('Co to jest algorytm?', 'What is an algorithm?'), bilety: T('Kasa biletowa: pierwszy algorytm', 'Ticket office: the first algorithm'), odkrywca: T('Mapa skarbów: pierwszy algorytm', 'Treasure map: the first algorithm'), plywak: T('Plan treningu: pierwszy algorytm', 'Training plan: the first algorithm') },
  topic: T('algorytm, cechy algorytmu, dane i wynik, sposoby zapisu', 'algorithm, its properties, input and output, ways of writing it'),
  lessons: [
    LES('alg-cechy', T('Cechy algorytmu: cena, obwód, średnia', 'Features of an algorithm: price, perimeter, average'), {
      theory: T(`<p><b>Algorytm</b> to skończony, uporządkowany ciąg jasno określonych kroków, który prowadzi od <b>danych wejściowych</b> do <b>wyniku</b>. Przepis na naleśniki, instrukcja kupna biletu w automacie i program w C# – to wszystko algorytmy.</p>
<p>Każdy algorytm opisujemy przez <b>specyfikację</b>: co dostaje (dane) i co ma oddać (wynik). Dopiero potem zapisujemy kroki.</p>
${TABLE(['Cecha', 'Co znaczy'], [
  ['<b>poprawność</b>', 'dla poprawnych danych daje poprawny wynik'],
  ['<b>skończoność</b>', 'kończy się po skończonej liczbie kroków'],
  ['<b>jednoznaczność</b>', 'każdy krok da się wykonać tylko w jeden sposób'],
  ['<b>ogólność</b>', 'rozwiązuje całą klasę zadań (dowolne dane), a nie jeden przypadek'],
  ['<b>efektywność</b>', 'nie marnuje czasu ani pamięci'],
])}
<p>Przykład: algorytm liczy cenę biletów. <b>Dane:</b> liczba biletów <code>n</code> i cena jednego biletu <code>c</code>. <b>Wynik:</b> kwota do zapłaty.</p>
${REPR(`main
    n: int = read_int()
    c: int = read_int()
    suma: int = n * c
    print("Do zapłaty:", suma)`)}
${EXAM('w pytaniach teoretycznych pojawia się lista cech – zapamiętaj zwłaszcza <b>skończoność</b> (algorytm nie może działać w nieskończoność) i <b>jednoznaczność</b>.')}`,
      `<p>An <b>algorithm</b> is a finite, ordered sequence of clearly defined steps that leads from the <b>input data</b> to the <b>result</b>. A pancake recipe, instructions for buying a ticket from a machine and a C# program are all algorithms.</p>
<p>Every algorithm is described by a <b>specification</b>: what it gets (input) and what it must return (output). Only then do we write the steps.</p>
${TABLE(['Property', 'Meaning'], [
  ['<b>correctness</b>', 'for valid input it gives the right result'],
  ['<b>finiteness</b>', 'it ends after a finite number of steps'],
  ['<b>unambiguity</b>', 'every step can be performed in only one way'],
  ['<b>generality</b>', 'it solves a whole class of problems (any data), not one case'],
  ['<b>efficiency</b>', 'it does not waste time or memory'],
])}
<p>Example: the algorithm computes the price of tickets. <b>Input:</b> number of tickets <code>n</code> and the price of one ticket <code>c</code>. <b>Output:</b> the amount to pay.</p>
${REPR(`main
    n: int = read_int()
    c: int = read_int()
    suma: int = n * c
    print("To pay:", suma)`)}
${EXAM('theory questions often list the properties – remember <b>finiteness</b> (an algorithm cannot run forever) and <b>unambiguity</b>.')}`),
      ex: [
        EX(`main
    n: int = read_int()
    c: int = read_int()
    suma: int = n * c
    print(«"Do zapłaty:"|"To pay:"», suma)`, { stdin: '3\n12\n', cap: T('Kapi sprzedaje 3 bilety po 12 zł. Patrz, jak zmienne dostają wartości krok po kroku.', 'Kapi sells 3 tickets at 12 each. Watch the variables get their values step by step.') }),
      ],
      tasks: [
        QZ(1, T('Która cecha algorytmu mówi, że musi się on zakończyć po skończonej liczbie kroków?', 'Which property says that an algorithm must end after a finite number of steps?'), [T('skończoność', 'finiteness'), T('ogólność', 'generality'), T('jednoznaczność', 'unambiguity'), T('efektywność', 'efficiency')], T('Skończoność = algorytm zawsze się kończy.', 'Finiteness = the algorithm always ends.')),
        QZ(1, T('Algorytm liczy pole <b>tylko</b> prostokąta 3 × 5. Której cechy mu brakuje?', 'An algorithm computes the area of <b>only</b> a 3 × 5 rectangle. Which property is missing?'), [T('ogólności', 'generality'), T('skończoności', 'finiteness'), T('poprawności', 'correctness'), T('jednoznaczności', 'unambiguity')], T('Dobry algorytm działa dla dowolnych danych z danej klasy – tu dla dowolnych boków.', 'A good algorithm works for any data of a kind – here for any sides.')),
        QZ(1, T('Krok „dosyp trochę cukru” narusza cechę…', 'The step “add a bit of sugar” breaks…'), [T('jednoznaczności', 'unambiguity'), T('skończoności', 'finiteness'), T('ogólności', 'generality'), T('efektywności', 'efficiency')], T('„Trochę” każdy rozumie inaczej – krok nie jest jednoznaczny.', '“A bit” means something different to everyone – the step is ambiguous.')),
        QZ(1, T('Co opisuje <b>specyfikacja</b> algorytmu?', 'What does the <b>specification</b> of an algorithm describe?'), [T('dane wejściowe i oczekiwany wynik', 'the input data and the expected result'), T('język programowania', 'the programming language'), T('czas pisania programu', 'how long it takes to write the program'), T('kolory schematu blokowego', 'the colours of the flowchart')], T('Specyfikacja: co wchodzi (dane) i co wychodzi (wynik).', 'Specification: what goes in (input) and what comes out (output).')),
        OUT(1, `main
    n: int = 4
    c: int = 15
    suma: int = n * c
    print(suma)`, ['19', '415', '4'], T('4 · 15 = 60.', '4 · 15 = 60.')),
        OUT(1, `main
    a: int = 7
    b: int = 2
    a = a + b
    b = a - b
    print(a, b)`, ['9 2', '7 2', '9 9'], T('a = 7 + 2 = 9, potem b = 9 − 2 = 7.', 'a = 7 + 2 = 9, then b = 9 − 2 = 7.')),
        OUT(1, `main
    x: int = 10
    x = x * 2
    x = x - 3
    print(x)`, ['7', '14', '20'], T('10 · 2 = 20, 20 − 3 = 17.', '10 · 2 = 20, 20 − 3 = 17.'), { show: 'pseudo' }),
        FN(1, T('Napisz funkcję <code>cena</code>, która zwraca kwotę za <code>n</code> biletów po <code>c</code> zł każdy.', 'Write the function <code>cena</code> that returns the price of <code>n</code> tickets at <code>c</code> each.'), `func cena(n: int, c: int) -> int
    return n * c`, 'cena', [[3, 12], [0, 20], [10, 7], [1, 1]]),
        FN(1, T('Napisz funkcję <code>obwod</code>, która zwraca obwód prostokąta o bokach <code>a</code> i <code>b</code>.', 'Write the function <code>obwod</code> that returns the perimeter of a rectangle with sides <code>a</code> and <code>b</code>.'), `func obwod(a: int, b: int) -> int
    return 2 * a + 2 * b`, 'obwod', [[3, 5], [1, 1], [10, 2], [7, 0]]),
        PROG(1, T('Napisz program, który wczytuje liczbę biletów <code>n</code> i cenę <code>c</code>, a potem wypisuje <code>Do zapłaty: X</code>.', 'Write a program that reads the number of tickets <code>n</code> and the price <code>c</code>, then prints <code>To pay: X</code>.'), `main
    ~n: int = read_int()
    ~c: int = read_int()
    ~print(«"Do zapłaty:"|"To pay:"», n * c)`, ['3\n12\n', '1\n5\n', '0\n9\n']),
        FN(2, T('Napisz funkcję <code>reszta</code>: klient płaci banknotem <code>p</code> za <code>n</code> biletów po <code>c</code> zł. Zwróć resztę.', 'Write the function <code>reszta</code>: the customer pays with a note <code>p</code> for <code>n</code> tickets at <code>c</code> each. Return the change.'), `func reszta(p: int, n: int, c: int) -> int
    return p - n * c`, 'reszta', [[50, 3, 12], [20, 1, 20], [100, 4, 9]]),
        FN(2, T('Napisz funkcję <code>sekundy</code>, która zamienia <code>g</code> godzin, <code>m</code> minut i <code>s</code> sekund na liczbę sekund.', 'Write the function <code>sekundy</code> that converts <code>g</code> hours, <code>m</code> minutes and <code>s</code> seconds to seconds.'), `func sekundy(g: int, m: int, s: int) -> int
    return g * 3600 + m * 60 + s`, 'sekundy', [[1, 0, 0], [0, 2, 5], [2, 30, 15], [0, 0, 0]]),
        FN(3, T('Napisz funkcję <code>srednia</code>, która zwraca średnią arytmetyczną trzech liczb całkowitych (jako liczbę rzeczywistą).', 'Write the function <code>srednia</code> that returns the mean of three integers (as a real number).'), `func srednia(a: int, b: int, c: int) -> double
    return (a + b + c) / 3.0`, 'srednia', [[1, 2, 3], [1, 2, 2], [0, 0, 1], [10, 20, 31]], { hint: T('Dziel przez <code>3.0</code>, a nie przez <code>3</code> – inaczej wynik będzie całkowity.', 'Divide by <code>3.0</code>, not <code>3</code> – otherwise the result is an integer.') }),
      ],
    }),
    LES('alg-zapis', T('Zapis algorytmu: NWD i NWW', 'Writing an algorithm: GCD and LCM'), {
      theory: T(`<p>Ten sam algorytm można zapisać na kilka sposobów:</p>
<ul><li><b>opis słowny</b> – zwykłe zdania (łatwy, ale często niejednoznaczny),</li>
<li><b>lista kroków</b> – ponumerowane kroki K1, K2, … z instrukcjami „przejdź do Kn”,</li>
<li><b>schemat blokowy</b> – rysunek z bloków (START/STOP, prostokąt – operacja, równoległobok – wczytaj/wypisz, romb – warunek) połączonych strzałkami,</li>
<li><b>pseudokod</b> – zapis podobny do programu, ale bez szczegółów języka (←, jeżeli, dopóki, dla),</li>
<li><b>program</b> – zapis w języku programowania (C++, C#, Java, Python).</li></ul>
<p>Poniżej algorytm Euklidesa (największy wspólny dzielnik) w czterech postaciach – przełączaj zakładki.</p>
${REPR(`func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a`, { fn: 'nwd' })}
${TABLE(['Blok', 'Kształt', 'Znaczenie'], [['START / STOP', 'owal', 'początek i koniec'], ['operacja', 'prostokąt', 'obliczenie, przypisanie (x ← x + 1)'], ['wejście / wyjście', 'równoległobok', 'wczytaj, wypisz'], ['decyzja', 'romb', 'warunek: wyjścia TAK i NIE'], ['podprogram', 'prostokąt z podwójnymi bokami', 'wywołanie funkcji']])}`,
      `<p>The same algorithm can be written in several ways:</p>
<ul><li><b>a description</b> – plain sentences (easy, but often ambiguous),</li>
<li><b>a list of steps</b> – numbered steps S1, S2, … with “go to Sn” instructions,</li>
<li><b>a flowchart</b> – a drawing made of blocks (START/STOP, rectangle – operation, parallelogram – read/print, diamond – condition) joined with arrows,</li>
<li><b>pseudocode</b> – similar to a program but without language details (←, if, while, for),</li>
<li><b>a program</b> – written in a programming language (C++, C#, Java, Python).</li></ul>
<p>Below is Euclid's algorithm (greatest common divisor) in four forms – switch the tabs.</p>
${REPR(`func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a`, { fn: 'nwd' })}
${TABLE(['Block', 'Shape', 'Meaning'], [['START / STOP', 'oval', 'beginning and end'], ['operation', 'rectangle', 'calculation, assignment (x ← x + 1)'], ['input / output', 'parallelogram', 'read, print'], ['decision', 'diamond', 'condition: exits YES and NO'], ['subroutine', 'rectangle with double sides', 'a function call']])}`),
      ex: [
        EX(`func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a

main
    print(nwd(48, 18))`, { fn: 'nwd', cap: T('Algorytm Euklidesa dla 48 i 18 – zobacz, jak romb „b ≠ 0” decyduje o kolejnym obrocie pętli.', 'Euclid for 48 and 18 – see how the diamond “b ≠ 0” decides about the next loop pass.') }),
      ],
      tasks: [
        QZ(1, T('Którym blokiem w schemacie oznaczamy <b>warunek</b>?', 'Which flowchart block is used for a <b>condition</b>?'), [T('rombem', 'a diamond'), T('prostokątem', 'a rectangle'), T('równoległobokiem', 'a parallelogram'), T('owalem', 'an oval')], T('Romb ma dwa wyjścia: TAK i NIE.', 'A diamond has two exits: YES and NO.')),
        QZ(1, T('Którym blokiem oznaczamy <b>wczytanie</b> danych?', 'Which block is used for <b>reading</b> data?'), [T('równoległobokiem', 'a parallelogram'), T('rombem', 'a diamond'), T('prostokątem', 'a rectangle'), T('owalem', 'an oval')], T('Wejście i wyjście = równoległobok.', 'Input and output = parallelogram.')),
        QZ(1, T('Co oznacza zapis <code>x ← x + 1</code> w pseudokodzie?', 'What does <code>x ← x + 1</code> mean in pseudocode?'), [T('zwiększ x o 1', 'increase x by 1'), T('sprawdź, czy x równa się x + 1', 'check whether x equals x + 1'), T('wypisz x + 1', 'print x + 1'), T('błąd – x nie może być po obu stronach', 'an error – x cannot be on both sides')], T('Strzałka to przypisanie: nowa wartość x = stara wartość + 1.', 'The arrow is assignment: new x = old x + 1.')),
        QZ(2, T('Który zapis algorytmu jest najbardziej narażony na niejednoznaczność?', 'Which way of writing an algorithm is the most prone to ambiguity?'), [T('opis słowny', 'a plain description'), T('schemat blokowy', 'a flowchart'), T('pseudokod', 'pseudocode'), T('program w C#', 'a C# program')], T('Zwykłe zdania łatwo zrozumieć różnie.', 'Plain sentences are easy to understand differently.')),
        VAL(1, `func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a`, ['nwd', 12, 18], ['3', '12', '36'], T('NWD(12, 18) = 6.', 'GCD(12, 18) = 6.'), { show: 'flow' }),
        VAL(2, `func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a`, ['nwd', 35, 14], ['14', '5', '1'], T('35 mod 14 = 7, 14 mod 7 = 0 → 7.', '35 mod 14 = 7, 14 mod 7 = 0 → 7.'), { show: 'pseudo' }),
        MATCH(2, T('Który pseudokod opisuje ten sam algorytm co schemat?', 'Which pseudocode describes the same algorithm as the flowchart?'), `main
    n: int = read_int()
    if n % 2 == 0
        print(«"parzysta"|"even"»)
    else
        print(«"nieparzysta"|"odd"»)`, [`main
    n: int = read_int()
    if n % 2 == 1
        print(«"parzysta"|"even"»)
    else
        print(«"nieparzysta"|"odd"»)`, `main
    n: int = read_int()
    if n / 2 == 0
        print(«"parzysta"|"even"»)
    else
        print(«"nieparzysta"|"odd"»)`, `main
    n: int = read_int()
    print(«"parzysta"|"even"»)`], 'flow', 'pseudo', T('Parzystość sprawdza reszta z dzielenia przez 2 (mod), a TAK prowadzi do „parzysta”.', 'Evenness is checked with the remainder of division by 2 (mod), and YES leads to “even”.'), { stdins: ['4\n', '7\n'] }),
        ORDER(2, T('Ułóż pseudokod w kolejności tak, aby opisywał ten schemat.', 'Put the pseudocode in order so that it matches the flowchart.'), `main
    a: int = read_int()
    b: int = read_int()
    s: int = a + b
    print(s)`, 'pseudo', 'flow', T('Najpierw wczytujemy dane, potem liczymy, na końcu wypisujemy.', 'First read the data, then compute, then print.')),
        FN(1, T('Napisz funkcję <code>nwd</code> (algorytm Euklidesa z resztą z dzielenia) – patrz teoria.', 'Write the function <code>nwd</code> (Euclid with the remainder) – see the theory.'), `func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a`, 'nwd', [[48, 18], [7, 5], [10, 0], [12, 36], [100, 75]]),
        FN(2, T('Uzupełnij funkcję <code>nwd</code> – brakuje ciała pętli.', 'Complete the function <code>nwd</code> – the loop body is missing.'), `func nwd(a: int, b: int) -> int
    while b != 0
        ~r: int = a % b
        ~a = b
        ~b = r
    return a`, 'nwd', [[48, 18], [9, 6], [5, 5], [21, 14]]),
        FILL(2, T('Uzupełnij warunek pętli w algorytmie Euklidesa.', 'Fill in the loop condition of Euclid’s algorithm.'), `func nwd(a: int, b: int) -> int
    while __{b != 0}__
        r: int = a % b
        a = b
        b = r
    return a

main
    print(nwd(48, 18))`, T('Pętla działa, dopóki reszta (b) nie jest zerem.', 'The loop runs while the remainder (b) is not zero.'), { alt: [['0 != b']] }),
        BUG(2, `func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a

main
    print(nwd(48, 18))`, 'r: int = a % b', 'r: int = b % a', T('Resztę liczymy z dzielenia a przez b: <code>a mod b</code>.', 'The remainder is a divided by b: <code>a mod b</code>.')),
        FN(3, T('Napisz funkcję <code>nww</code>: najmniejsza wspólna wielokrotność a i b (≥ 1), korzystając z NWD liczonego w funkcji (algorytm Euklidesa).', 'Write <code>nww</code>: the least common multiple of a and b (≥ 1), using a GCD computed in the function (Euclid).'), `func nww(a: int, b: int) -> long
    x: int = a
    y: int = b
    while y != 0
        r: int = x % y
        x = y
        y = r
    return long(a) / x * b`, 'nww', [[4, 6], [7, 5], [12, 36], [1, 1], [100000, 99999]]),
      ],
    }),
    LES('alg-problem', T('Od problemu do programu: sumy, cyfry, liczba od tyłu', 'From problem to program: sums, digits, reversed number'), {
      theory: T(`<p>Rozwiązując zadanie, przechodzimy przez etapy:</p>
<ol><li><b>Sformułowanie problemu</b> i <b>specyfikacja</b> (dane, wynik, ograniczenia).</li>
<li><b>Wybór metody</b> (np. wzór, pętla, rekurencja).</li>
<li><b>Zapis algorytmu</b> (lista kroków, schemat, pseudokod).</li>
<li><b>Implementacja</b> – program w języku programowania.</li>
<li><b>Testowanie</b> – sprawdzenie na danych, także brzegowych (0, 1, liczby ujemne, pusta tablica).</li></ol>
<p>Przykład: suma liczb od 1 do <code>n</code>. Można ją liczyć pętlą (n kroków) albo wzorem Gaussa <code>n(n + 1) / 2</code> (jeden krok) – oba algorytmy są poprawne, ale drugi jest <b>efektywniejszy</b>.</p>
${REPR(`func suma_petla(n: int) -> int
    s: int = 0
    for i from 1 to n
        s += i
    return s`, { fn: 'suma_petla' })}
${CODE(`func suma_wzor(n: int) -> int
    return n * (n + 1) / 2`)}
${TIP('Testuj algorytm na danych brzegowych: dla n = 0 suma ma wynosić 0.')}`,
      `<p>When solving a problem we go through stages:</p>
<ol><li><b>Stating the problem</b> and the <b>specification</b> (input, output, limits).</li>
<li><b>Choosing a method</b> (e.g. a formula, a loop, recursion).</li>
<li><b>Writing the algorithm</b> (list of steps, flowchart, pseudocode).</li>
<li><b>Implementation</b> – a program in a programming language.</li>
<li><b>Testing</b> – checking on data, including edge cases (0, 1, negative numbers, an empty array).</li></ol>
<p>Example: the sum of numbers from 1 to <code>n</code>. It can be computed with a loop (n steps) or Gauss’s formula <code>n(n + 1) / 2</code> (one step) – both are correct, but the second is more <b>efficient</b>.</p>
${REPR(`func suma_petla(n: int) -> int
    s: int = 0
    for i from 1 to n
        s += i
    return s`, { fn: 'suma_petla' })}
${CODE(`func suma_wzor(n: int) -> int
    return n * (n + 1) / 2`)}
${TIP('Test the algorithm on edge cases: for n = 0 the sum must be 0.')}`),
      ex: [
        EX(`func suma_petla(n: int) -> int
    s: int = 0
    for i from 1 to n
        s += i
    return s

main
    print(suma_petla(5))`, { fn: 'suma_petla', cap: T('Suma 1 + 2 + 3 + 4 + 5 – pętla „dla” wykonuje się 5 razy.', 'Sum 1 + 2 + 3 + 4 + 5 – the “for” loop runs 5 times.') }),
      ],
      tasks: [
        QZ(1, T('Który etap następuje <b>po</b> implementacji?', 'Which stage comes <b>after</b> implementation?'), [T('testowanie', 'testing'), T('specyfikacja', 'specification'), T('wybór metody', 'choosing the method'), T('sformułowanie problemu', 'stating the problem')], T('Gotowy program trzeba przetestować.', 'A finished program must be tested.')),
        QZ(2, T('Suma 1..n liczona wzorem Gaussa zamiast pętli jest…', 'The sum 1..n computed with Gauss’s formula instead of a loop is…'), [T('efektywniejsza (stała liczba kroków)', 'more efficient (a constant number of steps)'), T('niepoprawna', 'incorrect'), T('nieskończona', 'infinite'), T('mniej ogólna', 'less general')], T('Wzór liczy wynik od razu, bez n obrotów pętli.', 'The formula gives the result at once, without n loop passes.')),
        VAL(1, `func suma_petla(n: int) -> int
    s: int = 0
    for i from 1 to n
        s += i
    return s`, ['suma_petla', 4], ['4', '16', '6'], T('1 + 2 + 3 + 4 = 10.', '1 + 2 + 3 + 4 = 10.'), { show: 'flow' }),
        VAL(2, `func suma_wzor(n: int) -> int
    return n * (n + 1) / 2`, ['suma_wzor', 100], ['10100', '5000', '100'], T('100 · 101 / 2 = 5050.', '100 · 101 / 2 = 5050.')),
        FN(1, T('Napisz funkcję <code>suma</code>, która pętlą liczy 1 + 2 + … + n.', 'Write the function <code>suma</code> that sums 1 + 2 + … + n with a loop.'), `func suma(n: int) -> int
    s: int = 0
    for i from 1 to n
        s += i
    return s`, 'suma', [[5], [1], [0], [10], [100]]),
        FN(1, T('Napisz funkcję <code>suma_gauss</code>, która liczy 1 + 2 + … + n wzorem <code>n(n + 1) / 2</code>.', 'Write the function <code>suma_gauss</code> that computes 1 + 2 + … + n with <code>n(n + 1) / 2</code>.'), `func suma_gauss(n: int) -> int
    return n * (n + 1) / 2`, 'suma_gauss', [[5], [1], [0], [10], [1000]]),
        FN(2, T('Napisz funkcję <code>suma_parzystych</code>, która zwraca sumę liczb parzystych od 2 do n.', 'Write the function <code>suma_parzystych</code> that returns the sum of even numbers from 2 to n.'), `func suma_parzystych(n: int) -> int
    s: int = 0
    for i from 2 to n step 2
        s += i
    return s`, 'suma_parzystych', [[10], [1], [2], [7], [0]]),
        FN(2, T('Napisz funkcję <code>kwadraty</code>, która zwraca sumę 1² + 2² + … + n².', 'Write the function <code>kwadraty</code> that returns 1² + 2² + … + n².'), `func kwadraty(n: int) -> int
    s: int = 0
    for i from 1 to n
        s += i * i
    return s`, 'kwadraty', [[3], [1], [0], [10]]),
        PROG(2, T('Napisz program: wczytaj <code>n</code>, a potem wypisz liczby od 1 do n w jednej linii, oddzielone spacjami.', 'Write a program: read <code>n</code>, then print the numbers 1 to n in one line separated by spaces.'), `main
    ~n: int = read_int()
    ~for i from 1 to n
        ~write(str(i) + " ")
    ~print()`, ['5\n', '1\n', '3\n']),
        FILL(2, T('Uzupełnij pętlę tak, aby funkcja liczyła sumę 1..n.', 'Complete the loop so the function sums 1..n.'), `func suma(n: int) -> int
    s: int = 0
    for i from 1 to __{n}__
        s += __{i}__
    return s

main
    print(suma(6))`, T('Pętla od 1 do n, do sumy dodajemy licznik i.', 'The loop goes from 1 to n and adds the counter i.')),
        BUG(2, `func suma(n: int) -> int
    s: int = 0
    for i from 1 to n
        s += i
    return s

main
    print(suma(6))`, 's: int = 0', 's: int = 1', T('Sumę zaczynamy od 0 – inaczej wynik jest o 1 za duży.', 'The sum starts at 0 – otherwise the result is 1 too big.')),
        BUILD(2, T('Ułóż schemat: wczytaj dwie liczby i wypisz ich sumę.', 'Build the flowchart: read two numbers and print their sum.'), `main
    a: int = read_int()
    b: int = read_int()
    s: int = a + b
    print(s)`, ['2\n3\n', '10\n-4\n'], T('START → wczytaj a → wczytaj b → s ← a + b → wypisz s → STOP.', 'START → read a → read b → s ← a + b → print s → STOP.')),
        FN(3, T('Napisz funkcję <code>suma_cyfr</code>, która zwraca sumę cyfr liczby n ≥ 0 (użyj <code>mod 10</code> i <code>div 10</code>).', 'Write the function <code>suma_cyfr</code> that returns the sum of digits of n ≥ 0 (use <code>mod 10</code> and <code>div 10</code>).'), `func suma_cyfr(n: int) -> int
    s: int = 0
    while n > 0
        s += n % 10
        n = n / 10
    return s`, 'suma_cyfr', [[123], [0], [9], [1005], [99999]]),
        FN(3, T('Napisz funkcję <code>ile_cyfr</code>: liczba cyfr liczby n ≥ 0 (dla 0 wynik 1).', 'Write <code>ile_cyfr</code>: the number of digits of n ≥ 0 (1 for 0).'), `func ile_cyfr(n: int) -> int
    k: int = 1
    while n >= 10
        n = n / 10
        k += 1
    return k`, 'ile_cyfr', [[0], [7], [10], [12345], [1000000]]),
        FN(3, T('Napisz funkcję <code>odwrocona</code>: liczba n ≥ 0 zapisana od tyłu (np. 1230 → 321).', 'Write <code>odwrocona</code>: n ≥ 0 written backwards (e.g. 1230 → 321).'), `func odwrocona(n: int) -> int
    w: int = 0
    while n > 0
        w = w * 10 + n % 10
        n = n / 10
    return w`, 'odwrocona', [[1230], [7], [0], [12345]]),
        PROG(3, T('Wczytaj n, potem n liczb (każda w osobnej linii) i wypisz w dwóch liniach: najmniejszą i największą z nich (n ≥ 1).', 'Read n, then n numbers (one per line) and print on two lines: the smallest and the largest (n ≥ 1).'), `main
    n: int = read_int()
    mn: int = read_int()
    mx: int = mn
    for i from 2 to n
        x: int = read_int()
        if x < mn
            mn = x
        if x > mx
            mx = x
    print(mn)
    print(mx)`, ['5\n4\n-2\n9\n0\n7\n', '1\n5\n', '3\n3\n3\n3\n']),
      ],
    }),
  ],
});
