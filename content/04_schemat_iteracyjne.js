// Dział 4: Schematy blokowe – algorytmy iteracyjne
const SILNIA_IT = `func silnia(n: int) -> long
    w: long = 1
    for i from 2 to n
        w *= i
    return w`;
const NWD_ODEJM = `func nwd(a: int, b: int) -> int
    while a != b
        if a > b
            a -= b
        else
            b -= a
    return a`;
const PIERWSZA = `func pierwsza(n: int) -> bool
    if n < 2
        return false
    d: int = 2
    while d * d <= n
        if n % d == 0
            return false
        d += 1
    return true`;
const ODWROC = `func odwroc(n: int) -> int
    w: int = 0
    while n > 0
        w = w * 10 + n % 10
        n = n / 10
    return w`;
CH({
  id: 'schemat-iter', icon: { neutral: '🔁', bilety: '🚆', odkrywca: '🥾', plywak: '🔄' },
  name: { neutral: T('Schematy blokowe: algorytmy iteracyjne', 'Flowcharts: iterative algorithms'), bilety: T('Pociąg za pociągiem: pętle', 'Train after train: loops'), odkrywca: T('Krok za krokiem po szlaku: pętle', 'Step by step on the trail: loops'), plywak: T('Długość za długością: pętle', 'Length after length: loops') },
  topic: T('pętla w schemacie: warunek na początku i na końcu, licznik, sumowanie, zliczanie, NWD, silnia, liczby pierwsze', 'loops in flowcharts: condition at the start and at the end, a counter, summing, counting, GCD, factorial, primes'),
  lessons: [
    LES('si-petla', T('Pętla „dopóki”: NWD Euklidesa, cyfry liczby', 'The while loop: Euclid’s GCD, digits'), {
      theory: T(`<p><b>Iteracja</b> to powtarzanie kroków. W schemacie blokowym pętla to strzałka, która <b>wraca</b> do wcześniejszego rombu. Gdy warunek jest prawdziwy (TAK), wykonujemy <b>ciało pętli</b> i wracamy; gdy fałszywy (NIE) – wychodzimy z pętli.</p>
${REPR(`main
    n: int = read_int()
    s: int = 0
    while n > 0
        s += n % 10
        n = n / 10
    print(s)`)}
<p>To pętla <b>„dopóki”</b> (while): warunek sprawdzamy <b>przed</b> każdym obrotem, więc ciało może nie wykonać się ani razu (np. dla n = 0).</p>
${KEY('Każda pętla musi kiedyś się zakończyć – coś w ciele musi zmieniać wartości w warunku (tu: n maleje). Inaczej powstaje pętla nieskończona.')}
<p>Algorytm Euklidesa w wersji z odejmowaniem: dopóki liczby są różne, od większej odejmujemy mniejszą.</p>
${REPR(NWD_ODEJM, { fn: 'nwd' })}`,
      `<p><b>Iteration</b> means repeating steps. In a flowchart a loop is an arrow that <b>goes back</b> to an earlier diamond. While the condition is true (YES) we run the <b>loop body</b> and go back; when it is false (NO) we leave the loop.</p>
${REPR(`main
    n: int = read_int()
    s: int = 0
    while n > 0
        s += n % 10
        n = n / 10
    print(s)`)}
<p>This is a <b>“while”</b> loop: the condition is checked <b>before</b> every pass, so the body may not run at all (e.g. for n = 0).</p>
${KEY('Every loop must end some day – something in the body must change the values in the condition (here n decreases). Otherwise you get an infinite loop.')}
<p>Euclid’s algorithm with subtraction: while the numbers differ, subtract the smaller from the larger.</p>
${REPR(NWD_ODEJM, { fn: 'nwd' })}`),
      ex: [
        EX(`main
    n: int = read_int()
    s: int = 0
    while n > 0
        s += n % 10
        n = n / 10
    print(s)`, { stdin: '4096\n', tab: 'flow', cap: T('Suma cyfr 4096: strzałka wraca do rombu „n > 0”, aż cyfry się skończą.', 'Digit sum of 4096: the arrow goes back to “n > 0” until the digits run out.') }),
        EX(NWD_ODEJM + `

main
    print(nwd(48, 18))`, { fn: 'nwd', tab: 'flow', cap: T('NWD(48, 18) przez odejmowanie – policz obroty pętli.', 'GCD(48, 18) by subtraction – count the loop passes.') }),
      ],
      tasks: [
        QZ(1, T('Jak w schemacie blokowym wygląda pętla?', 'What does a loop look like in a flowchart?'), [T('strzałka wraca do wcześniejszego rombu', 'an arrow goes back to an earlier diamond'), T('dwa bloki START', 'two START blocks'), T('romb bez wyjścia NIE', 'a diamond without a NO exit'), T('blok STOP w środku', 'a STOP block in the middle')], T('Powrót strzałki = powtórzenie.', 'An arrow going back = repetition.')),
        QZ(1, T('Pętla „dopóki” sprawdza warunek…', 'A “while” loop checks the condition…'), [T('przed każdym obrotem', 'before every pass'), T('po każdym obrocie', 'after every pass'), T('tylko raz', 'only once'), T('nigdy', 'never')], T('Dlatego może nie wykonać się ani razu.', 'That is why it may not run at all.')),
        QZ(2, T('Kiedy powstaje pętla nieskończona?', 'When do you get an infinite loop?'), [T('gdy ciało pętli nie zmienia zmiennych z warunku', 'when the body does not change the variables in the condition'), T('gdy pętla ma licznik', 'when the loop has a counter'), T('gdy warunek jest złożony', 'when the condition is compound'), T('gdy pętla jest w funkcji', 'when the loop is in a function')], T('Warunek nigdy nie stanie się fałszywy.', 'The condition never becomes false.')),
        OUT(1, `main
    n: int = 4096
    s: int = 0
    while n > 0
        s += n % 10
        n = n / 10
    print(s)`, ['4', '4096', '15'], T('4 + 0 + 9 + 6 = 19.', '4 + 0 + 9 + 6 = 19.'), { show: 'flow' }),
        VAL(2, NWD_ODEJM, ['nwd', 21, 14], ['14', '1', '3'], T('21−14 = 7, 14−7 = 7 → 7.', '21−14 = 7, 14−7 = 7 → 7.'), { show: 'flow' }),
        OUT(2, `main
    k: int = 0
    n: int = 100
    while n > 1
        n = n / 2
        k += 1
    print(k)`, ['7', '50', '5'], T('100 → 50 → 25 → 12 → 6 → 3 → 1: 6 dzieleń.', '100 → 50 → 25 → 12 → 6 → 3 → 1: 6 halvings.'), { show: 'flow' }),
        BUILD(2, T('Ułóż schemat sumy cyfr liczby n.', 'Build the digit-sum flowchart.'), `main
    n: int = read_int()
    s: int = 0
    while n > 0
        s += n % 10
        n = n / 10
    print(s)`, ['4096\n', '0\n', '7\n'], T('Romb n > 0: TAK → dodaj cyfrę, skróć n i wróć; NIE → wypisz s.', 'Diamond n > 0: YES → add the digit, shorten n, go back; NO → print s.')),
        FBLANK(2, T('Co wpisać w romb, żeby pętla liczyła NWD przez odejmowanie?', 'What goes into the diamond so the loop computes the GCD by subtraction?'), `main
    a: int = read_int()
    b: int = read_int()
    while __{a != b}__
        if a > b
            a -= b
        else
            b -= a
    print(a)`, ['a > b', 'a == b', 'a < b'], T('Odejmujemy, dopóki liczby się różnią.', 'We subtract while the numbers differ.'), { stdins: ['48\n18\n', '7\n7\n', '9\n6\n'] }),
        FN(1, T('Napisz funkcję <code>suma_cyfr</code> (n ≥ 0).', 'Write <code>suma_cyfr</code> (n ≥ 0).'), `func suma_cyfr(n: int) -> int
    s: int = 0
    while n > 0
        s += n % 10
        n = n / 10
    return s`, 'suma_cyfr', [[4096], [0], [7], [99999]]),
        FN(2, T('Napisz funkcję <code>ile_cyfr</code> – liczba cyfr liczby n ≥ 0 (dla 0 → 1).', 'Write <code>ile_cyfr</code> – the number of digits of n ≥ 0 (0 → 1).'), `func ile_cyfr(n: int) -> int
    k: int = 1
    while n >= 10
        n = n / 10
        k += 1
    return k`, 'ile_cyfr', [[0], [7], [10], [4096], [100000]]),
        FN(2, T('Napisz funkcję <code>nwd</code> metodą odejmowania (a, b > 0).', 'Write <code>nwd</code> by subtraction (a, b > 0).'), NWD_ODEJM, 'nwd', [[48, 18], [7, 7], [9, 6], [17, 5]]),
        FN(3, T('Napisz funkcję <code>odwroc</code>, która odwraca cyfry liczby (1230 → 321).', 'Write <code>odwroc</code> that reverses the digits (1230 → 321).'), ODWROC, 'odwroc', [[1230], [4096], [7], [0], [100]]),
        BUG(2, NWD_ODEJM + `

main
    print(nwd(48, 18))`, 'while a != b', 'while a > b', T('Pętla ma działać, dopóki liczby są różne – z warunkiem a > b zatrzyma się za wcześnie (gdy a < b).', 'The loop must run while the numbers differ – with a > b it stops too early (when a < b).')),
      ],
    }),
    LES('si-licznik', T('Pętla „dla”: silnia, potęga, dzielniki, Fibonacci', 'The for loop: factorial, power, divisors, Fibonacci'), {
      theory: T(`<p>Gdy z góry wiemy, ile razy powtórzyć kroki, używamy pętli <b>„dla”</b> (for) z <b>licznikiem</b>. W schemacie rozpisuje się ją na trzy bloki: nadanie wartości licznikowi, romb z warunkiem i zwiększenie licznika na końcu ciała.</p>
${REPR(SILNIA_IT, { fn: 'silnia' })}
<p>Typowe zastosowania: <b>sumowanie</b> (s ← s + …), <b>iloczyn</b> (silnia, potęga), <b>zliczanie</b> (k ← k + 1, gdy warunek spełniony).</p>
${TABLE(['Zapis', 'Znaczenie'], [['dla i = 1, 2, …, n', 'i przyjmuje kolejno 1, 2, …, n'], ['dla i = n, n − 1, …, 1', 'odliczanie w dół'], ['dla i = 0, 2, …, n', 'co drugą wartość (krok 2)']])}
${TIP('Silnia szybko rośnie: 13! przekracza zakres int, dlatego wynik trzymamy w typie long.')}`,
      `<p>When we know in advance how many times to repeat, we use a <b>“for”</b> loop with a <b>counter</b>. In a flowchart it is three blocks: giving the counter its start value, a diamond with the condition and increasing the counter at the end of the body.</p>
${REPR(SILNIA_IT, { fn: 'silnia' })}
<p>Typical uses: <b>summing</b> (s ← s + …), a <b>product</b> (factorial, power), <b>counting</b> (k ← k + 1 when a condition holds).</p>
${TABLE(['Notation', 'Meaning'], [['for i = 1, 2, …, n', 'i takes 1, 2, …, n in turn'], ['for i = n, n − 1, …, 1', 'counting down'], ['for i = 0, 2, …, n', 'every second value (step 2)']])}
${TIP('The factorial grows fast: 13! exceeds the int range, so the result is kept in a long.')}`),
      ex: [
        EX(SILNIA_IT + `

main
    print(silnia(5))`, { fn: 'silnia', tab: 'flow', cap: T('5! = 1 · 2 · 3 · 4 · 5 – zobacz trzy bloki pętli „dla”: start licznika, romb i i ← i + 1.', '5! = 1 · 2 · 3 · 4 · 5 – see the three blocks of the “for” loop: counter start, diamond and i ← i + 1.') }),
        EX(`main
    n: int = read_int()
    k: int = 0
    for d from 1 to n
        if n % d == 0
            k += 1
    print(k)`, { stdin: '12\n', tab: 'flow', cap: T('Liczba dzielników 12: zliczamy d, przez które n dzieli się bez reszty.', 'The number of divisors of 12: we count every d dividing n exactly.') }),
      ],
      tasks: [
        QZ(1, T('Kiedy najlepiej użyć pętli „dla”?', 'When is a “for” loop the best choice?'), [T('gdy z góry wiemy, ile będzie powtórzeń', 'when we know the number of repetitions in advance'), T('gdy nie wiemy, kiedy pętla się skończy', 'when we do not know when it ends'), T('tylko dla liczb ujemnych', 'only for negative numbers'), T('nigdy – „dopóki” jest zawsze lepsza', 'never – “while” is always better')], T('Licznik od a do b – liczba obrotów znana.', 'A counter from a to b – the number of passes is known.')),
        QZ(2, T('Na ile bloków rozpisuje się pętlę „dla” w schemacie?', 'Into how many blocks is a “for” loop drawn in a flowchart?'), [T('start licznika, romb, zwiększenie licznika', 'counter start, diamond, counter increase'), T('jeden romb', 'one diamond'), T('dwa owale', 'two ovals'), T('START i STOP', 'START and STOP')], T('i ← a, romb i ≤ b, i ← i + 1.', 'i ← a, diamond i ≤ b, i ← i + 1.')),
        VAL(1, SILNIA_IT, ['silnia', 5], ['20', '15', '60'], T('1 · 2 · 3 · 4 · 5 = 120.', '1 · 2 · 3 · 4 · 5 = 120.'), { show: 'flow' }),
        OUT(1, `main
    s: int = 0
    for i from 1 to 4
        s += i * i
    print(s)`, ['10', '16', '20'], T('1 + 4 + 9 + 16 = 30.', '1 + 4 + 9 + 16 = 30.'), { show: 'flow' }),
        OUT(2, `main
    for i from 10 downto 1 step 3
        write(str(i) + " ")
    print()`, ['10 9 8 7 6 5 4 3 2 1', '10 7 4', '1 4 7 10'], T('10, 7, 4, 1 – krok 3 w dół.', '10, 7, 4, 1 – step 3 down.'), { show: 'flow' }),
        ORDER(2, T('Ułóż pseudokod liczący silnię.', 'Put the factorial pseudocode in order.'), SILNIA_IT, 'pseudo', 'flow', T('Wynik zaczyna od 1, pętla mnoży przez kolejne i.', 'The result starts at 1, the loop multiplies by each i.'), { fn: 'silnia' }),
        FN(1, T('Napisz funkcję <code>silnia</code> (n ≥ 0, wynik long).', 'Write <code>silnia</code> (n ≥ 0, a long result).'), SILNIA_IT, 'silnia', [[0], [1], [5], [10], [20]]),
        FN(1, T('Napisz funkcję <code>potega</code>: a do potęgi n (n ≥ 0) pętlą.', 'Write <code>potega</code>: a to the power n (n ≥ 0) with a loop.'), `func potega(a: int, n: int) -> long
    w: long = 1
    for i from 1 to n
        w *= a
    return w`, 'potega', [[2, 10], [3, 0], [5, 3], [-2, 5], [10, 9]]),
        FN(2, T('Napisz funkcję <code>ile_dzielnikow</code>.', 'Write <code>ile_dzielnikow</code>.'), `func ile_dzielnikow(n: int) -> int
    k: int = 0
    for d from 1 to n
        if n % d == 0
            k += 1
    return k`, 'ile_dzielnikow', [[12], [1], [7], [36], [100]]),
        FN(2, T('Napisz funkcję <code>fib</code>: n-ty wyraz ciągu Fibonacciego (fib(0) = 0, fib(1) = 1) – iteracyjnie.', 'Write <code>fib</code>: the n-th Fibonacci number (fib(0) = 0, fib(1) = 1) – iteratively.'), `func fib(n: int) -> long
    a: long = 0
    b: long = 1
    for i from 1 to n
        c: long = a + b
        a = b
        b = c
    return a`, 'fib', [[0], [1], [2], [10], [50]]),
        FN(3, T('Napisz funkcję <code>suma_dzielnikow_wlasciwych</code> (dzielniki mniejsze od n).', 'Write <code>suma_dzielnikow_wlasciwych</code> (divisors smaller than n).'), `func suma_dzielnikow_wlasciwych(n: int) -> int
    s: int = 0
    for d from 1 to n - 1
        if n % d == 0
            s += d
    return s`, 'suma_dzielnikow_wlasciwych', [[6], [12], [1], [28], [13]]),
        PROG(2, T('Wczytaj n i wypisz tabliczkę mnożenia n: n linii w postaci <code>i * n = w</code>… wystarczą wyniki: <code>n, 2n, …, 10n</code> w jednej linii oddzielone spacjami.', 'Read n and print n, 2n, …, 10n in one line separated by spaces.'), `main
    n: int = read_int()
    ~for i from 1 to 10
        ~write(str(i * n) + " ")
    ~print()`, ['3\n', '1\n', '7\n']),
        FILL(1, T('Uzupełnij pętlę liczącą sumę 1 + 2 + … + n.', 'Complete the loop summing 1 + 2 + … + n.'), `main
    n: int = read_int()
    s: int = __{0}__
    for i from 1 to __{n}__
        s += i
    print(s)`, T('Suma zaczyna od 0, licznik idzie do n.', 'The sum starts at 0, the counter goes up to n.'), { stdin: '6\n', stdins: ['6\n', '1\n'] }),
        BUG(2, SILNIA_IT + `

main
    print(silnia(5))`, 'w: long = 1', 'w: long = 0', T('Iloczyn zaczynamy od 1 – mnożenie przez 0 zawsze daje 0.', 'A product starts at 1 – multiplying by 0 always gives 0.')),
      ],
    }),
    LES('si-pierwsze', T('Pętla „powtarzaj”: liczby pierwsze i doskonałe', 'The do-while loop: prime and perfect numbers'), {
      theory: T(`<p>Pętla <b>„powtarzaj … dopóki”</b> (do … while) sprawdza warunek <b>po</b> obrocie – ciało wykona się zawsze co najmniej raz. W schemacie romb stoi <b>na końcu</b> pętli, a strzałka TAK wraca na jej początek.</p>
${REPR(`main
    s: int = 0
    x: int = 0
    do
        x = read_int()
        s += x
    while x != 0
    print(s)`)}
<p>Tak wczytujemy dane „aż do zera” (zero to <b>wartownik</b> – sygnał końca danych).</p>
<p><b>Test pierwszości</b>: n jest pierwsza, gdy nie ma dzielnika od 2 do √n. Wystarczy sprawdzać d, dopóki d · d ≤ n – to dużo szybciej niż do n − 1.</p>
${REPR(PIERWSZA, { fn: 'pierwsza' })}
${EXAM('liczby pierwsze, dzielniki i NWD to klasyki części praktycznej – ćwicz je w każdym języku.')}`,
      `<p>The <b>“repeat … while”</b> loop (do … while) checks the condition <b>after</b> each pass – the body always runs at least once. In a flowchart the diamond stands <b>at the end</b> of the loop and the YES arrow goes back to its start.</p>
${REPR(`main
    s: int = 0
    x: int = 0
    do
        x = read_int()
        s += x
    while x != 0
    print(s)`)}
<p>This is how we read data “until zero” (zero is a <b>sentinel</b> – the end-of-data signal).</p>
<p><b>Primality test</b>: n is prime when it has no divisor from 2 to √n. It is enough to check d while d · d ≤ n – much faster than up to n − 1.</p>
${REPR(PIERWSZA, { fn: 'pierwsza' })}
${EXAM('primes, divisors and GCD are classics of the practical part – practise them in every language.')}`),
      ex: [
        EX(`main
    s: int = 0
    x: int = 0
    do
        x = read_int()
        s += x
    while x != 0
    print(s)`, { stdin: '5\n8\n2\n0\n', tab: 'flow', cap: T('Kapi sumuje wpływy z kasy, aż wpisze 0. Romb jest na końcu pętli.', 'Kapi sums the till until 0 is typed. The diamond is at the end of the loop.') }),
        EX(PIERWSZA + `

main
    if pierwsza(97)
        print(«"pierwsza"|"prime"»)`, { fn: 'pierwsza', tab: 'flow', cap: T('97 – sprawdzamy dzielniki tylko do 9, bo 10 · 10 > 97.', '97 – divisors are checked only up to 9, since 10 · 10 > 97.') }),
      ],
      tasks: [
        QZ(1, T('Ile razy co najmniej wykona się ciało pętli „powtarzaj … dopóki”?', 'At least how many times does the body of “repeat … while” run?'), [T('raz', 'once'), T('zero razy', 'zero times'), T('dwa razy', 'twice'), T('n razy', 'n times')], T('Warunek sprawdzamy dopiero po obrocie.', 'The condition is checked only after the pass.')),
        QZ(2, T('Do jakiej liczby wystarczy sprawdzać dzielniki w teście pierwszości?', 'Up to what number is it enough to check divisors in a primality test?'), ['√n', 'n', 'n / 2 + 10', '2'], T('Jeśli n ma dzielnik większy od √n, to ma też mniejszy.', 'If n has a divisor above √n, it also has one below.')),
        QZ(1, T('Która liczba jest pierwsza?', 'Which number is prime?'), ['97', '91', '1', '51'], T('91 = 7 · 13, 51 = 3 · 17, 1 nie jest pierwsza.', '91 = 7 · 13, 51 = 3 · 17, 1 is not prime.')),
        OUT(2, `main
    k: int = 10
    do
        k += 5
    while k < 3
    print(k)`, ['10', '3', '20'], T('Ciało wykonuje się raz: k = 15, potem 15 < 3 to fałsz.', 'The body runs once: k = 15, then 15 < 3 is false.'), { show: 'flow' }),
        VAL(2, PIERWSZA, ['pierwsza', 91], ['true'], T('91 = 7 · 13 – nie jest pierwsza.', '91 = 7 · 13 – not prime.'), { show: 'flow' }),
        MATCH(3, T('Który schemat to pętla z warunkiem na końcu?', 'Which flowchart is a loop with the condition at the end?'), `main
    s: int = 0
    x: int = 0
    do
        x = read_int()
        s += x
    while x != 0
    print(s)`, [`main
    s: int = 0
    x: int = read_int()
    while x != 0
        s += x
        x = read_int()
    print(s)`], 'pseudo', 'flow', T('W „powtarzaj … dopóki” romb stoi po ciele pętli.', 'In “repeat … while” the diamond comes after the body.'), { stdins: ['5\n8\n0\n', '0\n'], sameOk: true }),
        FN(1, T('Napisz funkcję <code>pierwsza</code> (test pierwszości do √n).', 'Write <code>pierwsza</code> (primality test up to √n).'), PIERWSZA, 'pierwsza', [[2], [1], [0], [97], [91], [49], [7919]]),
        FN(2, T('Napisz funkcję <code>ile_pierwszych</code>: ile jest liczb pierwszych od 2 do n (możesz napisać pomocniczą <code>pierwsza</code>).', 'Write <code>ile_pierwszych</code>: how many primes are there from 2 to n (you may write a helper <code>pierwsza</code>).'), PIERWSZA + `

func ile_pierwszych(n: int) -> int
    k: int = 0
    for i from 2 to n
        if pierwsza(i)
            k += 1
    return k`, 'ile_pierwszych', [[10], [2], [1], [100]]),
        FN(3, T('Napisz funkcję <code>doskonala</code>: czy n jest liczbą doskonałą (suma dzielników właściwych = n, np. 6, 28)?', 'Write <code>doskonala</code>: is n a perfect number (sum of proper divisors = n, e.g. 6, 28)?'), `func doskonala(n: int) -> bool
    s: int = 0
    for d from 1 to n - 1
        if n % d == 0
            s += d
    return s == n and n > 0`, 'doskonala', [[6], [28], [12], [1], [496]]),
        FN(3, T('Napisz funkcję <code>najwiekszy_dzielnik</code> – największy dzielnik n mniejszy od n (dla n ≥ 2).', 'Write <code>najwiekszy_dzielnik</code> – the largest divisor of n smaller than n (n ≥ 2).'), `func najwiekszy_dzielnik(n: int) -> int
    d: int = n - 1
    while n % d != 0
        d -= 1
    return d`, 'najwiekszy_dzielnik', [[12], [7], [100], [2], [49]]),
        PROG(2, T('Wczytuj liczby do napotkania 0 i wypisz ich sumę (0 kończy dane).', 'Read numbers until 0 and print their sum (0 ends the data).'), `main
    ~s: int = 0
    ~x: int = 0
    ~do
        ~x = read_int()
        ~s += x
    ~while x != 0
    ~print(s)`, ['5\n8\n2\n0\n', '0\n', '-4\n4\n10\n0\n']),
        PROG(3, T('Wczytuj liczby do zera i wypisz, ile z nich było parzystych (zera nie licz).', 'Read numbers until zero and print how many were even (do not count the zero).'), `main
    ~k: int = 0
    ~x: int = read_int()
    ~while x != 0
        ~if x % 2 == 0
            ~k += 1
        ~x = read_int()
    ~print(k)`, ['5\n8\n2\n0\n', '0\n', '1\n3\n0\n', '-4\n4\n10\n7\n0\n']),
        FILL(2, T('Uzupełnij warunek pętli testu pierwszości.', 'Fill in the loop condition of the primality test.'), `func pierwsza(n: int) -> bool
    if n < 2
        return false
    d: int = 2
    while __{d * d <= n}__
        if n % d == 0
            return false
        d += 1
    return true

main
    if pierwsza(97)
        print("97 +")
    if pierwsza(91)
        print("91 +")`, T('Dzielniki sprawdzamy do √n: d · d ≤ n.', 'Check divisors up to √n: d · d ≤ n.'), { alt: [['d <= n / d']] }),
        BUG(3, PIERWSZA + `

main
    if pierwsza(9)
        print("9 +")
    else
        print("9 -")`, 'while d * d <= n', 'while d * d < n', T('Dla n = 9 trzeba sprawdzić d = 3 (3 · 3 = 9) – warunek musi być ≤.', 'For n = 9 we must check d = 3 (3 · 3 = 9) – the condition must be ≤.')),
      ],
    }),
  ],
});
