// Dział 11: Podstawowe algorytmy rekurencyjne
const SIL_R = `func silnia(n: int) -> long
    if n <= 1
        return 1
    return n * silnia(n - 1)`;
const FIB_R = `func fib(n: int) -> int
    if n < 2
        return n
    return fib(n - 1) + fib(n - 2)`;
const NWD_R = `func nwd(a: int, b: int) -> int
    if b == 0
        return a
    return nwd(b, a % b)`;
const POT_R = `func potega(a: int, n: int) -> long
    if n == 0
        return 1
    return a * potega(a, n - 1)`;
const HANOI = `func hanoi(n: int, z: int, na: int, pom: int)
    if n == 0
        return
    hanoi(n - 1, z, pom, na)
    print(z, "->", na)
    hanoi(n - 1, pom, na, z)`;
const ODWR_S = `func odwroc(s: string) -> string
    if len(s) <= 1
        return s
    return odwroc(substr(s, 1, len(s) - 1)) + s[0]`;
CH({
  id: 'rek-podst', icon: { neutral: '🪆', bilety: '🪆', odkrywca: '🪆', plywak: '🪆' },
  name: { neutral: T('Podstawowe algorytmy rekurencyjne', 'Basic recursive algorithms'), bilety: T('Bilet w bilecie: rekurencja', 'A ticket inside a ticket: recursion'), odkrywca: T('Mapa na mapie: rekurencja', 'A map inside a map: recursion'), plywak: T('Basen w basenie: rekurencja', 'A pool inside a pool: recursion') },
  topic: T('funkcja wywołująca samą siebie, warunek zakończenia, silnia, potęga, Fibonacci, NWD, wieże Hanoi', 'a function calling itself, the stop condition, factorial, power, Fibonacci, GCD, the towers of Hanoi'),
  lessons: [
    LES('rp-idea', T('Idea rekurencji: silnia, NWD, suma cyfr', 'The idea of recursion: factorial, GCD, digit sum'), {
      theory: T(`<p><b>Rekurencja</b> to sytuacja, w której funkcja <b>wywołuje samą siebie</b> dla mniejszego problemu. Każda funkcja rekurencyjna ma dwie części:</p>
<ul><li><b>warunek zakończenia</b> (przypadek bazowy) – najprostszy przypadek, który znamy od razu (np. 1! = 1),</li>
<li><b>krok rekurencyjny</b> – sprowadzenie problemu do mniejszego (n! = n · (n − 1)!).</li></ul>
${REPR(SIL_R, { fn: 'silnia' })}
<p>Każde wywołanie trafia na <b>stos wywołań</b>: silnia(4) czeka na silnia(3), ta na silnia(2)… Gdy dojdziemy do warunku zakończenia, wyniki „wracają” w odwrotnej kolejności. Zobacz to w animacji – panel „Stos wywołań” rośnie i maleje.</p>
${KEY('Bez warunku zakończenia (albo gdy nigdy do niego nie dochodzimy) rekurencja działa „w nieskończoność”, aż przepełni się stos – błąd Stack overflow.')}`,
      `<p><b>Recursion</b> is when a function <b>calls itself</b> for a smaller problem. Every recursive function has two parts:</p>
<ul><li>the <b>stop condition</b> (base case) – the simplest case we know at once (e.g. 1! = 1),</li>
<li>the <b>recursive step</b> – reducing the problem to a smaller one (n! = n · (n − 1)!).</li></ul>
${REPR(SIL_R, { fn: 'silnia' })}
<p>Every call goes onto the <b>call stack</b>: factorial(4) waits for factorial(3), which waits for factorial(2)… When the stop condition is reached, the results “come back” in reverse order. Watch it in the animation – the “Call stack” panel grows and shrinks.</p>
${KEY('Without a stop condition (or if it is never reached) the recursion runs “forever” until the stack overflows – a Stack overflow error.')}`),
      ex: [
        EX(SIL_R + `

main
    print(silnia(4))`, { fn: 'silnia', tab: 'code', cap: T('silnia(4): stos wywołań rośnie do silnia(1), a potem wyniki wracają: 1, 2, 6, 24.', 'factorial(4): the stack grows down to factorial(1), then the results return: 1, 2, 6, 24.') }),
        EX(NWD_R + `

main
    print(nwd(48, 18))`, { fn: 'nwd', tab: 'pseudo', cap: T('NWD rekurencyjnie: nwd(48, 18) = nwd(18, 12) = nwd(12, 6) = nwd(6, 0) = 6.', 'Recursive GCD: gcd(48, 18) = gcd(18, 12) = gcd(12, 6) = gcd(6, 0) = 6.') }),
      ],
      tasks: [
        QZ(1, T('Co musi mieć każda funkcja rekurencyjna?', 'What must every recursive function have?'), [T('warunek zakończenia', 'a stop condition'), T('pętlę „dla”', 'a “for” loop'), T('dwa parametry', 'two parameters'), T('tablicę', 'an array')], T('Bez niego rekurencja się nie skończy.', 'Without it the recursion never ends.')),
        QZ(1, T('Gdzie przechowywane są czekające wywołania funkcji rekurencyjnej?', 'Where are the waiting calls of a recursive function kept?'), [T('na stosie wywołań', 'on the call stack'), T('w kolejce', 'in a queue'), T('w pliku', 'in a file'), T('nigdzie', 'nowhere')], T('Stos: ostatnie wywołanie kończy się pierwsze.', 'A stack: the last call finishes first.')),
        QZ(2, T('Jaki błąd zgłosi program, gdy rekurencja nigdy nie dojdzie do warunku zakończenia?', 'What error appears when recursion never reaches its stop condition?'), ['Stack overflow', 'Division by zero', 'Index out of range', 'Syntax error'], T('Stos wywołań się przepełnia.', 'The call stack overflows.')),
        VAL(1, SIL_R, ['silnia', 5], ['24', '15', '5'], T('5 · 4 · 3 · 2 · 1 = 120.', '5 · 4 · 3 · 2 · 1 = 120.')),
        VAL(1, NWD_R, ['nwd', 35, 14], ['14', '1', '35'], T('nwd(35, 14) → nwd(14, 7) → nwd(7, 0) = 7.', 'gcd(35, 14) → gcd(14, 7) → gcd(7, 0) = 7.'), { show: 'pseudo' }),
        FN(1, T('Napisz rekurencyjną funkcję <code>silnia</code>.', 'Write the recursive function <code>silnia</code>.'), SIL_R, 'silnia', [[0], [1], [4], [10], [20]]),
        FN(1, T('Napisz rekurencyjną funkcję <code>nwd</code>.', 'Write the recursive function <code>nwd</code>.'), NWD_R, 'nwd', [[48, 18], [7, 5], [10, 0], [12, 36]]),
        FN(2, T('Napisz rekurencyjną funkcję <code>suma_do</code>: 1 + 2 + … + n.', 'Write the recursive function <code>suma_do</code>: 1 + 2 + … + n.'), `func suma_do(n: int) -> int
    if n == 0
        return 0
    return n + suma_do(n - 1)`, 'suma_do', [[0], [1], [5], [100]]),
        FN(2, T('Napisz rekurencyjną funkcję <code>suma_cyfr</code> liczby n ≥ 0.', 'Write the recursive function <code>suma_cyfr</code> of n ≥ 0.'), `func suma_cyfr(n: int) -> int
    if n < 10
        return n
    return n % 10 + suma_cyfr(n / 10)`, 'suma_cyfr', [[0], [7], [123], [99999]]),
        FILL(2, T('Uzupełnij warunek zakończenia i krok rekurencyjny silni.', 'Fill in the stop condition and the recursive step of the factorial.'), `func silnia(n: int) -> long
    if n <= __{1}__
        return 1
    return n * __{silnia(n - 1)}__

main
    print(silnia(5))`, T('1! = 1, n! = n · (n − 1)!.', '1! = 1, n! = n · (n − 1)!.')),
        BUG(2, SIL_R + `

main
    print(silnia(5))`, 'return n * silnia(n - 1)', 'return n * silnia(n)', T('Rekurencja musi zmniejszać problem – silnia(n) wywołująca silnia(n) nigdy się nie skończy.', 'Recursion must make the problem smaller – factorial(n) calling factorial(n) never ends.'), { cause: true }),
      ],
    }),
    LES('rp-fib', T('Rekurencyjnie: Fibonacci, potęga, system binarny', 'Recursively: Fibonacci, power, binary'), {
      theory: T(`<p><b>Ciąg Fibonacciego</b>: F(0) = 0, F(1) = 1, F(n) = F(n − 1) + F(n − 2). Definicja jest sama w sobie rekurencyjna – kod to jej dosłowny zapis:</p>
${REPR(FIB_R, { fn: 'fib' })}
<p>Uwaga: ta wersja jest bardzo <b>wolna</b> – fib(5) liczy fib(3) dwa razy, fib(2) trzy razy… Liczba wywołań rośnie wykładniczo (o tym w dziale „Analiza algorytmów rekurencyjnych”).</p>
<p><b>Potęga</b> rekurencyjnie: aⁿ = a · aⁿ⁻¹, a⁰ = 1.</p>
${REPR(POT_R, { fn: 'potega' })}`,
      `<p>The <b>Fibonacci sequence</b>: F(0) = 0, F(1) = 1, F(n) = F(n − 1) + F(n − 2). The definition itself is recursive – the code is its literal translation:</p>
${REPR(FIB_R, { fn: 'fib' })}
<p>Note: this version is very <b>slow</b> – fib(5) computes fib(3) twice, fib(2) three times… The number of calls grows exponentially (see the chapter “Analysis of recursive algorithms”).</p>
<p>A <b>power</b> recursively: aⁿ = a · aⁿ⁻¹, a⁰ = 1.</p>
${REPR(POT_R, { fn: 'potega' })}`),
      ex: [
        EX(FIB_R + `

main
    print(fib(5))`, { fn: 'fib', tab: 'code', cap: T('fib(5) – obserwuj stos: te same wartości są liczone wiele razy.', 'fib(5) – watch the stack: the same values are computed many times.') }),
      ],
      tasks: [
        VAL(1, FIB_R, ['fib', 7], ['8', '21', '7'], T('0, 1, 1, 2, 3, 5, 8, 13 – F(7) = 13.', '0, 1, 1, 2, 3, 5, 8, 13 – F(7) = 13.')),
        VAL(1, POT_R, ['potega', 3, 4], ['12', '64', '27'], T('3⁴ = 81.', '3⁴ = 81.'), { show: 'pseudo' }),
        QZ(2, T('Ile razy wywoła się fib(1) przy obliczaniu fib(4) wersją rekurencyjną?', 'How many times is fib(1) called when computing fib(4) recursively?'), ['3', '1', '2', '4'], T('fib(4) = fib(3) + fib(2) = (fib(2) + fib(1)) + (fib(1) + fib(0)), a fib(2) = fib(1) + fib(0): razem 3 razy.', 'fib(4) = fib(3) + fib(2) = (fib(2) + fib(1)) + (fib(1) + fib(0)), and fib(2) = fib(1) + fib(0): 3 times in total.')),
        FN(1, T('Napisz rekurencyjną funkcję <code>fib</code>.', 'Write the recursive function <code>fib</code>.'), FIB_R, 'fib', [[0], [1], [2], [7], [15]]),
        FN(1, T('Napisz rekurencyjną funkcję <code>potega</code> (n ≥ 0).', 'Write the recursive function <code>potega</code> (n ≥ 0).'), POT_R, 'potega', [[3, 4], [2, 10], [7, 0], [-2, 3]]),
        FN(2, T('Napisz rekurencyjną funkcję <code>ile_cyfr</code> (n ≥ 0; dla 0 → 1).', 'Write the recursive function <code>ile_cyfr</code> (n ≥ 0; 0 → 1).'), `func ile_cyfr(n: int) -> int
    if n < 10
        return 1
    return 1 + ile_cyfr(n / 10)`, 'ile_cyfr', [[0], [9], [10], [12345]]),
        FN(2, T('Napisz rekurencyjną funkcję <code>iloczyn</code>: a · b dla b ≥ 0 za pomocą samego dodawania.', 'Write the recursive function <code>iloczyn</code>: a · b for b ≥ 0 using only addition.'), `func iloczyn(a: int, b: int) -> int
    if b == 0
        return 0
    return a + iloczyn(a, b - 1)`, 'iloczyn', [[3, 4], [7, 0], [-2, 5], [1, 100]]),
        FN(3, T('Napisz rekurencyjną funkcję <code>na_binarny</code>: zapis dwójkowy n ≥ 1 jako napis.', 'Write the recursive function <code>na_binarny</code>: the binary form of n ≥ 1 as a string.'), `func na_binarny(n: int) -> string
    if n < 2
        return str(n)
    return na_binarny(n / 2) + str(n % 2)`, 'na_binarny', [[1], [2], [13], [255]]),
        FN(3, T('Napisz rekurencyjną funkcję <code>tribonacci</code>: T(0) = 0, T(1) = 0, T(2) = 1, T(n) = T(n−1) + T(n−2) + T(n−3).', 'Write the recursive function <code>tribonacci</code>: T(0) = 0, T(1) = 0, T(2) = 1, T(n) = T(n−1) + T(n−2) + T(n−3).'), `func tribonacci(n: int) -> int
    if n < 2
        return 0
    if n == 2
        return 1
    return tribonacci(n - 1) + tribonacci(n - 2) + tribonacci(n - 3)`, 'tribonacci', [[0], [2], [5], [10]]),
        MATCH(2, T('Który pseudokod liczy ciąg Fibonacciego (F(0) = 0, F(1) = 1)?', 'Which pseudocode computes Fibonacci (F(0) = 0, F(1) = 1)?'), FIB_R + `

main
    print(fib(6))`, [`func fib(n: int) -> int
    if n < 2
        return 1
    return fib(n - 1) + fib(n - 2)

main
    print(fib(6))`, `func fib(n: int) -> int
    if n < 2
        return n
    return fib(n - 1) * fib(n - 2)

main
    print(fib(6))`], 'code', 'pseudo', T('Warunek zwraca n (0 albo 1), krok dodaje dwa poprzednie wyrazy.', 'The base returns n (0 or 1), the step adds the two previous terms.')),
        BUG(2, FIB_R + `

main
    print(fib(6))`, 'return fib(n - 1) + fib(n - 2)', 'return fib(n - 1) + fib(n - 1)', T('Wyraz to suma dwóch POPRZEDNICH: n − 1 i n − 2.', 'A term is the sum of the two PREVIOUS ones: n − 1 and n − 2.')),
      ],
    }),
    LES('rp-hanoi', T('Wieże Hanoi, odwracanie napisu, palindrom', 'Towers of Hanoi, reversing a string, palindrome'), {
      theory: T(`<p><b>Wieże Hanoi</b>: przenieś n krążków z pręta 1 na pręt 3, przenosząc po jednym krążku i nigdy nie kładąc większego na mniejszy. Rozwiązanie rekurencyjne jest zaskakująco krótkie:</p>
<ol><li>przenieś n − 1 krążków z pręta źródłowego na pomocniczy,</li><li>przenieś największy krążek na docelowy,</li><li>przenieś n − 1 krążków z pomocniczego na docelowy.</li></ol>
${REPR(HANOI, { fn: 'hanoi' })}
<p>Liczba ruchów to 2ⁿ − 1 – dla 64 krążków zajęłoby to setki miliardów lat!</p>
<p>Rekurencja działa też na <b>napisach</b>: odwrócony napis to odwrócona reszta napisu + pierwszy znak.</p>
${REPR(ODWR_S, { fn: 'odwroc' })}`,
      `<p>The <b>towers of Hanoi</b>: move n disks from peg 1 to peg 3 one at a time, never putting a bigger disk on a smaller one. The recursive solution is surprisingly short:</p>
<ol><li>move n − 1 disks from the source to the helper peg,</li><li>move the largest disk to the target,</li><li>move n − 1 disks from the helper to the target.</li></ol>
${REPR(HANOI, { fn: 'hanoi' })}
<p>The number of moves is 2ⁿ − 1 – for 64 disks it would take hundreds of billions of years!</p>
<p>Recursion works on <b>strings</b> too: a reversed string is the reversed rest + the first character.</p>
${REPR(ODWR_S, { fn: 'odwroc' })}`),
      ex: [
        EX(HANOI + `

main
    hanoi(3, 1, 3, 2)`, { fn: 'hanoi', tab: 'code', cap: T('3 krążki = 7 ruchów. Stos wywołań pokazuje, który „pod-problem” jest teraz rozwiązywany.', '3 disks = 7 moves. The call stack shows which “sub-problem” is being solved now.') }),
      ],
      tasks: [
        QZ(1, T('Ile ruchów potrzeba w wieżach Hanoi dla 4 krążków?', 'How many moves do the towers of Hanoi need for 4 disks?'), ['15', '16', '8', '7'], T('2⁴ − 1 = 15.', '2⁴ − 1 = 15.')),
        OUT(2, HANOI + `

main
    hanoi(2, 1, 3, 2)`, ['1 -> 3\n1 -> 2\n2 -> 3', '1 -> 2\n2 -> 3\n1 -> 3', '1 -> 3'], T('Mały krążek na pomocniczy, duży na cel, mały na cel.', 'Small disk to the helper, big one to the target, small one to the target.')),
        VAL(2, ODWR_S, ['odwroc', 'KAPI'], ['KAPI', 'IKAP', 'PAKI'], T('odwroc("KAPI") = odwroc("API") + "K" = … = "IPAK".', 'odwroc("KAPI") = odwroc("API") + "K" = … = "IPAK".')),
        FN(2, T('Napisz rekurencyjną funkcję <code>ruchy_hanoi</code>: liczba ruchów dla n krążków (bez wzoru: R(n) = 2 · R(n − 1) + 1).', 'Write the recursive function <code>ruchy_hanoi</code>: the number of moves for n disks (no formula: R(n) = 2 · R(n − 1) + 1).'), `func ruchy_hanoi(n: int) -> long
    if n == 0
        return 0
    return 2 * ruchy_hanoi(n - 1) + 1`, 'ruchy_hanoi', [[0], [1], [3], [10], [30]]),
        FN(2, T('Napisz rekurencyjną funkcję <code>odwroc</code> (odwrócony napis).', 'Write the recursive function <code>odwroc</code> (a reversed string).'), ODWR_S, 'odwroc', [['KAPI'], [''], ['a'], ['algorytm']]),
        FN(3, T('Napisz rekurencyjną funkcję <code>palindrom</code>: czy napis czyta się tak samo od tyłu (porównaj skrajne znaki i sprawdź środek).', 'Write the recursive function <code>palindrom</code>: does the string read the same backwards (compare the ends and check the middle).'), `func palindrom(s: string) -> bool
    if len(s) <= 1
        return true
    if s[0] != s[len(s) - 1]
        return false
    return palindrom(substr(s, 1, len(s) - 2))`, 'palindrom', [['kajak'], ['abba'], ['kapi'], [''], ['ab']]),
        FN(3, T('Napisz rekurencyjną funkcję <code>ile_znakow</code>: ile razy znak c występuje w napisie s.', 'Write the recursive function <code>ile_znakow</code>: how many times c occurs in s.'), `func ile_znakow(s: string, c: char) -> int
    if len(s) == 0
        return 0
    k: int = 0
    if s[0] == c
        k = 1
    return k + ile_znakow(substr(s, 1, len(s) - 1), c)`, 'ile_znakow', [['banana', 'a'], ['kapibara', 'k'], ['', 'x'], ['aaaa', 'b']]),
        PROG(3, T('Wczytaj n i wypisz ruchy wież Hanoi z pręta 1 na pręt 3 (format <code>z -> na</code>, każdy w nowej linii).', 'Read n and print the Hanoi moves from peg 1 to peg 3 (format <code>from -> to</code>, one per line).'), `func hanoi(n: int, z: int, na: int, pom: int)
    ~if n == 0
        ~return
    ~hanoi(n - 1, z, pom, na)
    ~print(z, "->", na)
    ~hanoi(n - 1, pom, na, z)

main
    n: int = read_int()
    hanoi(n, 1, 3, 2)`, ['1\n', '2\n', '3\n']),
        FILL(3, T('Uzupełnij drugie wywołanie rekurencyjne w wieżach Hanoi.', 'Fill in the second recursive call of Hanoi.'), HANOI.replace('    hanoi(n - 1, pom, na, z)', '    hanoi(n - 1, __{pom}__, __{na}__, __{z}__)') + `

main
    hanoi(3, 1, 3, 2)`, T('n − 1 krążków z pomocniczego na docelowy, źródło staje się pomocniczym.', 'n − 1 disks from the helper to the target; the source becomes the helper.')),
        BUG(3, ODWR_S + `

main
    print(odwroc("KAPI"))`, '    return odwroc(substr(s, 1, len(s) - 1)) + s[0]', '    return s[0] + odwroc(substr(s, 1, len(s) - 1))', T('Pierwszy znak ma trafić na KONIEC wyniku.', 'The first character must go to the END of the result.')),
      ],
    }),
  ],
});
