// Dział 7: Pseudokod – algorytmy iteracyjne (algorytmy liczbowe)
const SITO = `func sito(n: int) -> int
    p: bool[] = new bool[n + 1]
    for i from 2 to n
        p[i] = true
    i: int = 2
    while i * i <= n
        if p[i]
            j: int = i * i
            while j <= n
                p[j] = false
                j += i
        i += 1
    k: int = 0
    for x from 2 to n
        if p[x]
            k += 1
    return k`;
const HORNER = `func horner(a: int[], x: int) -> int
    w: int = a[0]
    for i from 1 to len(a) - 1
        w = w * x + a[i]
    return w`;
const DEC2BIN = `func na_binarny(n: int) -> string
    if n == 0
        return "0"
    w: string = ""
    while n > 0
        w = str(n % 2) + w
        n = n / 2
    return w`;
const BIN2DEC = `func na_dziesietny(s: string) -> int
    w: int = 0
    for i from 0 to len(s) - 1
        w = w * 2 + (ord(s[i]) - ord('0'))
    return w`;
const POT = `func potega(a: long, n: int) -> long
    w: long = 1
    while n > 0
        if n % 2 == 1
            w *= a
        a *= a
        n = n / 2
    return w`;
const NEWTON = `func pierwiastek(a: double) -> double
    x: double = a
    for k from 1 to 20
        x = (x + a / x) / 2
    return x`;
const RESZTA = `func ile_monet(kwota: int) -> int
    nom: int[] = [500, 200, 100, 50, 20, 10, 5, 2, 1]
    k: int = 0
    for i from 0 to len(nom) - 1
        while kwota >= nom[i]
            kwota -= nom[i]
            k += 1
    return k`;
CH({
  id: 'pseudo-iter', icon: { neutral: '🔢', bilety: '💰', odkrywca: '🔭', plywak: '📈' },
  name: { neutral: T('Pseudokod: algorytmy iteracyjne', 'Pseudocode: iterative algorithms'), bilety: T('Kasa liczy: algorytmy liczbowe w pętlach', 'The till counts: number algorithms in loops'), odkrywca: T('Szyfry starożytnych: algorytmy liczbowe', 'Ancient codes: number algorithms'), plywak: T('Statystyki treningu: algorytmy liczbowe', 'Training statistics: number algorithms') },
  topic: T('pętle dopóki / dla / powtarzaj, sito Eratostenesa, rozkład na czynniki, schemat Hornera, systemy liczbowe, szybkie potęgowanie, metoda Newtona, bisekcja, całkowanie, LCG, reszta zachłanna', 'while / for / repeat loops, the sieve of Eratosthenes, factorisation, Horner’s scheme, number systems, fast exponentiation, Newton’s method, bisection, integration, LCG, greedy change'),
  lessons: [
    LES('pi-sito', T('Sito Eratostenesa i rozkład na czynniki', 'The sieve of Eratosthenes and factorisation'), {
      theory: T(`<p><b>Sito Eratostenesa</b> wyznacza wszystkie liczby pierwsze w przedziale [2, n]: zaznaczamy wszystkie liczby jako „pierwsze”, a potem dla każdej pierwszej i <b>wykreślamy</b> jej wielokrotności (od i · i, bo mniejsze wykreśliły już mniejsze liczby).</p>
${REPR(SITO, { fn: 'sito' })}
<p><b>Rozkład na czynniki pierwsze</b>: dzielimy n przez kolejne d = 2, 3, 4, …; dopóki d dzieli n, wypisujemy d i dzielimy.</p>
${REPR(`main
    n: int = read_int()
    d: int = 2
    while n > 1
        while n % d == 0
            write(str(d) + " ")
            n = n / d
        d += 1
    print()`)}
${EXAM('sito Eratostenesa to klasyk egzaminów praktycznych – ćwicz wersję z tablicą logiczną.')}`,
      `<p>The <b>sieve of Eratosthenes</b> finds all primes in [2, n]: mark every number as “prime”, then for each prime i <b>cross out</b> its multiples (from i · i, smaller ones were crossed out by smaller numbers).</p>
${REPR(SITO, { fn: 'sito' })}
<p><b>Prime factorisation</b>: divide n by d = 2, 3, 4, …; while d divides n, print d and divide.</p>
${REPR(`main
    n: int = read_int()
    d: int = 2
    while n > 1
        while n % d == 0
            write(str(d) + " ")
            n = n / d
        d += 1
    print()`)}
${EXAM('the sieve of Eratosthenes is a classic of the practical exam – practise the version with a boolean array.')}`),
      ex: [
        EX(SITO + `

main
    print(sito(30))`, { fn: 'sito', viz: { grid: 'p' }, tab: 'pseudo', cap: T('Sito dla n = 30: zielone pola to liczby pierwsze, przekreślone – wykreślone wielokrotności.', 'The sieve for n = 30: green cells are primes, crossed-out ones are multiples.') }),
        EX(`main
    n: int = read_int()
    d: int = 2
    while n > 1
        while n % d == 0
            write(str(d) + " ")
            n = n / d
        d += 1
    print()`, { stdin: '360\n', tab: 'pseudo', cap: T('360 = 2 · 2 · 2 · 3 · 3 · 5.', '360 = 2 · 2 · 2 · 3 · 3 · 5.') }),
      ],
      tasks: [
        QZ(1, T('Od której liczby sito zaczyna wykreślanie wielokrotności liczby i?', 'From which number does the sieve start crossing out multiples of i?'), ['i · i', '2 · i', 'i + 1', '2'], T('Mniejsze wielokrotności (2i, 3i, …) wykreśliły już mniejsze liczby.', 'Smaller multiples (2i, 3i, …) were already crossed out by smaller numbers.')),
        QZ(2, T('Ile jest liczb pierwszych mniejszych od 20?', 'How many primes are smaller than 20?'), ['8', '9', '7', '10'], T('2, 3, 5, 7, 11, 13, 17, 19.', '2, 3, 5, 7, 11, 13, 17, 19.')),
        VAL(1, SITO, ['sito', 30], ['15', '9', '29'], T('Pierwsze do 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 – jest ich 10.', 'Primes up to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 – ten of them.'), { show: 'pseudo' }),
        OUT(2, `main
    n: int = 84
    d: int = 2
    while n > 1
        while n % d == 0
            write(str(d) + " ")
            n = n / d
        d += 1
    print()`, ['2 42', '2 3 7', '4 21'], T('84 = 2 · 2 · 3 · 7.', '84 = 2 · 2 · 3 · 7.'), { show: 'pseudo' }),
        FN(1, T('Napisz funkcję <code>sito</code>: ile jest liczb pierwszych w [2, n] (metodą sita).', 'Write <code>sito</code>: how many primes are in [2, n] (using the sieve).'), SITO, 'sito', [[30], [2], [1], [100], [1000]]),
        FN(2, T('Napisz funkcję <code>najmniejszy_dzielnik</code> – najmniejszy dzielnik pierwszy liczby n ≥ 2.', 'Write <code>najmniejszy_dzielnik</code> – the smallest prime divisor of n ≥ 2.'), `func najmniejszy_dzielnik(n: int) -> int
    d: int = 2
    while d * d <= n
        if n % d == 0
            return d
        d += 1
    return n`, 'najmniejszy_dzielnik', [[84], [97], [91], [2], [49]]),
        FN(2, T('Napisz funkcję <code>ile_czynnikow</code>: z ilu czynników pierwszych (z powtórzeniami) składa się n ≥ 2?', 'Write <code>ile_czynnikow</code>: how many prime factors (with repetition) does n ≥ 2 have?'), `func ile_czynnikow(n: int) -> int
    k: int = 0
    d: int = 2
    while n > 1
        while n % d == 0
            k += 1
            n = n / d
        d += 1
    return k`, 'ile_czynnikow', [[84], [360], [97], [1024], [2]]),
        PROG(2, T('Wczytaj n ≥ 2 i wypisz jego rozkład na czynniki pierwsze (rosnąco, oddzielone spacjami).', 'Read n ≥ 2 and print its prime factorisation (ascending, separated by spaces).'), `main
    n: int = read_int()
    ~d: int = 2
    ~while n > 1
        ~while n % d == 0
            ~write(str(d) + " ")
            ~n = n / d
        ~d += 1
    ~print()`, ['360\n', '97\n', '84\n', '1024\n']),
        FN(3, T('Napisz funkcję <code>suma_pierwszych</code> – suma liczb pierwszych w [2, n] (użyj sita).', 'Write <code>suma_pierwszych</code> – the sum of primes in [2, n] (use the sieve).'), `func suma_pierwszych(n: int) -> int
    p: bool[] = new bool[n + 1]
    for i from 2 to n
        p[i] = true
    i: int = 2
    while i * i <= n
        if p[i]
            j: int = i * i
            while j <= n
                p[j] = false
                j += i
        i += 1
    s: int = 0
    for x from 2 to n
        if p[x]
            s += x
    return s`, 'suma_pierwszych', [[10], [2], [30], [100]]),
        FILL(2, T('Uzupełnij wykreślanie wielokrotności w sicie.', 'Fill in crossing out the multiples in the sieve.'), SITO.replace('            j: int = i * i', '            j: int = __{i * i}__').replace('                j += i', '                j += __{i}__') + `

main
    print(sito(30))`, T('Start od i · i, krok i.', 'Start at i · i, step i.'), { show: 'pseudo', alt: [['2 * i', 'i + i'], []] }),
        BUG(3, SITO + `

main
    print(sito(30))`, '                j += i', '                j += 1', T('Wykreślamy tylko wielokrotności i – krok musi wynosić i, a nie 1.', 'Only multiples of i are crossed out – the step must be i, not 1.')),
      ],
    }),
    LES('pi-systemy', T('Systemy liczbowe i schemat Hornera', 'Number systems and Horner’s scheme'), {
      theory: T(`<p>Zamiana liczby dziesiętnej na system o podstawie p: dzielimy przez p, zapisujemy <b>resztę</b> (to kolejna cyfra od końca) i powtarzamy z <b>ilorazem</b>, aż dojdziemy do zera.</p>
${REPR(DEC2BIN, { fn: 'na_binarny' })}
<p>Zamiana w drugą stronę to <b>schemat Hornera</b>: wynik ← wynik · p + kolejna cyfra. Ten sam schemat szybko liczy wartość wielomianu: 2x³ + 3x² − x + 5 = ((2x + 3)x − 1)x + 5.</p>
${REPR(HORNER, { fn: 'horner' })}
${TABLE(['System', 'Podstawa', 'Cyfry', '13 zapisane'], [['dwójkowy', '2', '0, 1', '1101'], ['ósemkowy', '8', '0–7', '15'], ['dziesiętny', '10', '0–9', '13'], ['szesnastkowy', '16', '0–9, A–F', 'D']])}
${TIP('Liczby ujemne w komputerze zapisuje się w kodzie U2: −1 na 8 bitach to 11111111. W zapisie znak-moduł pierwszy bit to znak: −1 = 10000001.')}`,
      `<p>Converting a decimal number to base p: divide by p, write down the <b>remainder</b> (the next digit from the end) and repeat with the <b>quotient</b> until zero.</p>
${REPR(DEC2BIN, { fn: 'na_binarny' })}
<p>The other way round is <b>Horner’s scheme</b>: result ← result · p + the next digit. The same scheme quickly evaluates a polynomial: 2x³ + 3x² − x + 5 = ((2x + 3)x − 1)x + 5.</p>
${REPR(HORNER, { fn: 'horner' })}
${TABLE(['System', 'Base', 'Digits', '13 written'], [['binary', '2', '0, 1', '1101'], ['octal', '8', '0–7', '15'], ['decimal', '10', '0–9', '13'], ['hexadecimal', '16', '0–9, A–F', 'D']])}
${TIP('Computers store negative numbers in two’s complement: −1 on 8 bits is 11111111. In sign-magnitude the first bit is the sign: −1 = 10000001.')}`),
      ex: [
        EX(DEC2BIN + `

main
    print(na_binarny(13))`, { fn: 'na_binarny', tab: 'pseudo', viz: { text: ['w'] }, cap: T('13 → 1101: reszty z dzielenia przez 2 czytane od końca.', '13 → 1101: remainders of division by 2 read backwards.') }),
        EX(HORNER + `

main
    a: int[] = [2, 3, -1, 5]
    print(horner(a, 2))`, { fn: 'horner', tab: 'pseudo', cap: T('W(2) dla 2x³ + 3x² − x + 5 – tylko 3 mnożenia.', 'W(2) for 2x³ + 3x² − x + 5 – only 3 multiplications.') }),
      ],
      tasks: [
        QZ(1, T('Ile to dziesiętnie <code>1011</code>₂?', 'What is <code>1011</code>₂ in decimal?'), ['11', '13', '1011', '9'], T('8 + 0 + 2 + 1 = 11.', '8 + 0 + 2 + 1 = 11.')),
        QZ(1, T('Jaką cyfrę szesnastkową oznacza dziesiętne 14?', 'Which hex digit stands for decimal 14?'), ['E', 'D', 'F', '14'], T('A = 10, B = 11, …, E = 14.', 'A = 10, B = 11, …, E = 14.')),
        QZ(2, T('Jak zapisać −1 w kodzie U2 na 8 bitach?', 'How is −1 written in two’s complement on 8 bits?'), ['11111111', '10000001', '00000001', '01111111'], T('W U2 −1 to same jedynki.', 'In two’s complement −1 is all ones.')),
        VAL(1, DEC2BIN, ['na_binarny', 13], ['1011', '13', '0111'], T('13 = 8 + 4 + 1 → 1101.', '13 = 8 + 4 + 1 → 1101.'), { show: 'pseudo' }),
        VAL(2, HORNER, ['horner', [2, 3, -1, 5], 2], ['21', '29', '45'], T('((2 · 2 + 3) · 2 − 1) · 2 + 5 = 31.', '((2 · 2 + 3) · 2 − 1) · 2 + 5 = 31.'), { show: 'pseudo' }),
        FN(1, T('Napisz funkcję <code>na_binarny</code> (n ≥ 0, wynik jako napis).', 'Write <code>na_binarny</code> (n ≥ 0, the result as a string).'), DEC2BIN, 'na_binarny', [[13], [0], [1], [255], [1024]]),
        FN(1, T('Napisz funkcję <code>na_dziesietny</code>: napis z zer i jedynek → liczba (schemat Hornera).', 'Write <code>na_dziesietny</code>: a string of 0s and 1s → a number (Horner’s scheme).'), BIN2DEC, 'na_dziesietny', [['1101'], ['0'], ['1'], ['11111111'], ['10000000000']]),
        FN(2, T('Napisz funkcję <code>horner</code>: wartość wielomianu o współczynnikach a[0..n] (od najwyższej potęgi) w punkcie x.', 'Write <code>horner</code>: the value of a polynomial with coefficients a[0..n] (highest power first) at x.'), HORNER, 'horner', [[[2, 3, -1, 5], 2], [[1, 0, 0], 3], [[7], 10], [[1, -1], 1]]),
        FN(2, T('Napisz funkcję <code>na_system</code>: zapis liczby n ≥ 0 w systemie o podstawie p (2 ≤ p ≤ 16; cyfry 0–9, A–F).', 'Write <code>na_system</code>: n ≥ 0 written in base p (2 ≤ p ≤ 16; digits 0–9, A–F).'), `func na_system(n: int, p: int) -> string
    cyfry: string = "0123456789ABCDEF"
    if n == 0
        return "0"
    w: string = ""
    while n > 0
        w = str(cyfry[n % p]) + w
        n = n / p
    return w`, 'na_system', [[255, 16], [13, 2], [64, 8], [0, 5], [3999, 16]]),
        FN(3, T('Napisz funkcję <code>z_systemu</code>: napis s (cyfry 0–9, A–F) w systemie o podstawie p → liczba dziesiętna.', 'Write <code>z_systemu</code>: the string s (digits 0–9, A–F) in base p → a decimal number.'), `func z_systemu(s: string, p: int) -> int
    w: int = 0
    for i from 0 to len(s) - 1
        c: char = s[i]
        d: int = 0
        if is_digit(c)
            d = ord(c) - ord('0')
        else
            d = ord(c) - ord('A') + 10
        w = w * p + d
    return w`, 'z_systemu', [['FF', 16], ['1101', 2], ['100', 8], ['0', 7], ['F9F', 16]]),
        FILL(2, T('Uzupełnij zamianę na system dwójkowy.', 'Fill in the conversion to binary.'), DEC2BIN.replace('        w = str(n % 2) + w', '        w = str(__{n % 2}__) + w').replace('        n = n / 2', '        n = __{n / 2}__') + `

main
    print(na_binarny(13))`, T('Reszta to cyfra, iloraz idzie dalej.', 'The remainder is the digit, the quotient goes on.'), { show: 'pseudo' }),
        BUG(2, BIN2DEC + `

main
    print(na_dziesietny("1101"))`, 'w = w * 2 + ', 'w = w + 2 * (ord(s[i]) - ord(\'0\'))', T('Horner: najpierw mnożymy dotychczasowy wynik przez podstawę, potem dodajemy cyfrę.', 'Horner: first multiply the result so far by the base, then add the digit.')),
      ],
    }),
    LES('pi-potegi', T('Szybkie potęgowanie, bisekcja, całkowanie', 'Fast power, bisection, integration'), {
      theory: T(`<p><b>Szybkie potęgowanie</b> (binarne): zamiast n mnożeń wykonujemy około log₂n. Gdy wykładnik jest nieparzysty, mnożymy wynik przez a; potem a ← a², n ← n div 2.</p>
${REPR(POT, { fn: 'potega' })}
<p><b>Metoda Newtona (babilońska)</b> przybliża √a: zaczynamy od x = a i powtarzamy x ← (x + a / x) / 2 – każdy krok mniej więcej podwaja liczbę poprawnych cyfr.</p>
${REPR(NEWTON, { fn: 'pierwiastek' })}
<p><b>Bisekcja</b> szuka miejsca zerowego funkcji ciągłej na przedziale [a, b], na którego końcach funkcja ma różne znaki: dzielimy przedział na pół i zostawiamy tę połowę, w której zmienia się znak.</p>
<p><b>Całkowanie numeryczne</b> przybliża pole pod wykresem: metoda prostokątów sumuje f(xᵢ) · h, metoda trapezów – (f(xᵢ) + f(xᵢ₊₁)) / 2 · h.</p>`,
      `<p><b>Fast (binary) exponentiation</b>: instead of n multiplications we do about log₂n. When the exponent is odd we multiply the result by a; then a ← a², n ← n div 2.</p>
${REPR(POT, { fn: 'potega' })}
<p><b>Newton’s (Babylonian) method</b> approximates √a: start with x = a and repeat x ← (x + a / x) / 2 – each step roughly doubles the number of correct digits.</p>
${REPR(NEWTON, { fn: 'pierwiastek' })}
<p><b>Bisection</b> finds a zero of a continuous function on [a, b] whose ends have different signs: halve the interval and keep the half where the sign changes.</p>
<p><b>Numerical integration</b> approximates the area under a graph: the rectangle method sums f(xᵢ) · h, the trapezoid method – (f(xᵢ) + f(xᵢ₊₁)) / 2 · h.</p>`),
      ex: [
        EX(POT + `

main
    print(potega(3, 13))`, { fn: 'potega', tab: 'pseudo', cap: T('3¹³: wykładnik 13 = 1101₂ – mnożymy wynik przy każdej jedynce.', '3¹³: the exponent 13 = 1101₂ – the result is multiplied at every 1 bit.') }),
        EX(`func pierwiastek(a: double) -> double
    x: double = a
    for k from 1 to 6
        x = (x + a / x) / 2
    return x

main
    print(fmt(pierwiastek(2.0), 6))`, { fn: 'pierwiastek', tab: 'pseudo', cap: T('√2 metodą Newtona – zobacz, jak szybko x zbliża się do 1,414214.', '√2 by Newton’s method – see how fast x approaches 1.414214.') }),
      ],
      tasks: [
        QZ(1, T('Ile mniej więcej mnożeń wykonuje szybkie potęgowanie dla wykładnika n?', 'About how many multiplications does fast exponentiation do for exponent n?'), ['log₂ n', 'n', 'n²', '√n'], T('Wykładnik dzielimy w każdym kroku na pół.', 'The exponent is halved in every step.')),
        QZ(2, T('Kiedy można użyć bisekcji na przedziale [a, b]?', 'When can bisection be used on [a, b]?'), [T('gdy f(a) i f(b) mają różne znaki', 'when f(a) and f(b) have different signs'), T('gdy f(a) = f(b)', 'when f(a) = f(b)'), T('zawsze', 'always'), T('gdy a = b', 'when a = b')], T('Funkcja ciągła zmieniająca znak ma tam miejsce zerowe.', 'A continuous function that changes sign has a zero there.')),
        VAL(1, POT, ['potega', 2, 10], ['20', '512', '100'], T('2¹⁰ = 1024.', '2¹⁰ = 1024.'), { show: 'pseudo' }),
        OUT(2, `main
    a: double = 9.0
    x: double = a
    for k from 1 to 3
        x = (x + a / x) / 2
    print(fmt(x, 2))`, ['9.00', '3.00', '5.00'], T('9 → 5 → 3,4 → 3,02…', '9 → 5 → 3.4 → 3.02…'), { show: 'pseudo' }),
        FN(1, T('Napisz funkcję <code>potega</code> – szybkie potęgowanie (wynik long).', 'Write <code>potega</code> – fast exponentiation (a long result).'), POT, 'potega', [[2, 10], [3, 13], [5, 0], [10, 15], [-2, 7]]),
        FN(2, T('Napisz funkcję <code>pierwiastek</code> metodą Newtona (20 kroków, a > 0).', 'Write <code>pierwiastek</code> by Newton’s method (20 steps, a > 0).'), NEWTON, 'pierwiastek', [[2.0], [9.0], [100.0], [0.25]]),
        FN(2, T('Napisz funkcję <code>calka_prostokaty</code>: pole pod y = x² na [0, b] metodą n prostokątów (lewe końce).', 'Write <code>calka_prostokaty</code>: the area under y = x² on [0, b] with n rectangles (left ends).'), `func calka_prostokaty(b: double, n: int) -> double
    h: double = b / n
    s: double = 0
    for i from 0 to n - 1
        x: double = i * h
        s += x * x * h
    return s`, 'calka_prostokaty', [[1.0, 100], [1.0, 10], [3.0, 1000], [2.0, 4]]),
        FN(3, T('Napisz funkcję <code>calka_trapezy</code>: pole pod y = x² na [0, b] metodą n trapezów.', 'Write <code>calka_trapezy</code>: the area under y = x² on [0, b] with n trapezoids.'), `func calka_trapezy(b: double, n: int) -> double
    h: double = b / n
    s: double = 0
    for i from 0 to n - 1
        x1: double = i * h
        x2: double = x1 + h
        s += (x1 * x1 + x2 * x2) / 2 * h
    return s`, 'calka_trapezy', [[1.0, 100], [1.0, 10], [3.0, 1000], [2.0, 4]]),
        FN(3, T('Napisz funkcję <code>bisekcja</code>: miejsce zerowe f(x) = x² − a na [0, a] (a ≥ 1), 40 kroków połowienia.', 'Write <code>bisekcja</code>: the zero of f(x) = x² − a on [0, a] (a ≥ 1), 40 halving steps.'), `func bisekcja(a: double) -> double
    lo: double = 0
    hi: double = a
    for k from 1 to 40
        mid: double = (lo + hi) / 2
        if mid * mid - a > 0
            hi = mid
        else
            lo = mid
    return (lo + hi) / 2`, 'bisekcja', [[2.0], [9.0], [10.0], [1.0]]),
        FILL(2, T('Uzupełnij krok metody Newtona.', 'Fill in the step of Newton’s method.'), NEWTON.replace('        x = (x + a / x) / 2', '        x = (x + __{a / x}__) / 2') + `

main
    print(fmt(pierwiastek(2.0), 4))`, T('Średnia z x i a / x.', 'The average of x and a / x.'), { show: 'pseudo' }),
        BUG(3, POT + `

main
    print(potega(3, 5))`, '            w *= a', '            w *= 2', T('Przy nieparzystym wykładniku mnożymy wynik przez aktualne a.', 'For an odd exponent the result is multiplied by the current a.')),
      ],
    }),
    LES('pi-zachlanne', T('Wydawanie reszty, generator LCG, liczby zaprzyjaźnione', 'Change-making, the LCG generator, amicable numbers'), {
      theory: T(`<p><b>Wydawanie reszty (algorytm zachłanny)</b>: zawsze bierzemy największy nominał, który się mieści. Dla polskich nominałów daje to najmniejszą liczbę monet i banknotów.</p>
${REPR(RESZTA, { fn: 'ile_monet' })}
<p><b>Liniowy generator kongruencyjny (LCG)</b> tworzy ciąg liczb pseudolosowych: x ← (a · x + c) mod m. Ten sam „zasiew” (x₀) daje zawsze ten sam ciąg – komputer nie losuje naprawdę.</p>
<p><b>Liczby zaprzyjaźnione</b>: suma dzielników właściwych a równa się b, a suma dzielników właściwych b równa się a (np. 220 i 284). <b>Liczba doskonała</b> jest „zaprzyjaźniona sama ze sobą” (6 = 1 + 2 + 3).</p>`,
      `<p><b>Giving change (a greedy algorithm)</b>: always take the largest coin or note that fits. For Polish denominations this gives the fewest coins and notes.</p>
${REPR(RESZTA, { fn: 'ile_monet' })}
<p>A <b>linear congruential generator (LCG)</b> produces pseudo-random numbers: x ← (a · x + c) mod m. The same “seed” (x₀) always gives the same sequence – a computer does not really draw.</p>
<p><b>Amicable numbers</b>: the sum of the proper divisors of a equals b and vice versa (e.g. 220 and 284). A <b>perfect number</b> is “amicable with itself” (6 = 1 + 2 + 3).</p>`),
      ex: [
        EX(RESZTA + `

main
    print(ile_monet(388))`, { fn: 'ile_monet', tab: 'pseudo', viz: { ptr: ['i'] }, cap: T('Reszta 3,88 zł: 2 zł, 1 zł, 50 gr, 20 gr, 10 gr, 5 gr, 2 gr, 1 gr – Kapi zawsze bierze największy nominał.', 'Change of 3.88: 2, 1, 0.50, 0.20, 0.10, 0.05, 0.02, 0.01 – Kapi always takes the biggest coin.') }),
        EX(`main
    x: int = 7
    for k from 1 to 8
        x = (5 * x + 3) % 16
        write(str(x) + " ")
    print()`, { tab: 'pseudo', cap: T('LCG: a = 5, c = 3, m = 16, x₀ = 7.', 'LCG: a = 5, c = 3, m = 16, x₀ = 7.') }),
      ],
      tasks: [
        QZ(1, T('Na czym polega algorytm zachłanny?', 'What does a greedy algorithm do?'), [T('w każdym kroku wybiera to, co w tej chwili najlepsze', 'at every step it takes what is best right now'), T('sprawdza wszystkie możliwości', 'it checks all possibilities'), T('dzieli problem na pół', 'it splits the problem in half'), T('cofa się po błędzie', 'it backtracks after a mistake')], T('Lokalnie najlepsza decyzja, bez cofania się.', 'A locally best decision without going back.')),
        QZ(2, T('Co da generator LCG uruchomiony drugi raz z tym samym x₀?', 'What does an LCG produce when run again with the same x₀?'), [T('ten sam ciąg liczb', 'the same sequence'), T('inny losowy ciąg', 'a different random sequence'), T('same zera', 'only zeros'), T('błąd', 'an error')], T('Liczby są pseudolosowe – wyznaczone wzorem.', 'The numbers are pseudo-random – given by a formula.')),
        VAL(1, RESZTA, ['ile_monet', 388], ['6', '9', '388'], T('200 + 100 + 50 + 20 + 10 + 5 + 2 + 1 – 8 monet.', '200 + 100 + 50 + 20 + 10 + 5 + 2 + 1 – 8 coins.'), { show: 'pseudo' }),
        OUT(2, `main
    x: int = 7
    for k from 1 to 4
        x = (5 * x + 3) % 16
        write(str(x) + " ")
    print()`, ['7 6 1 8', '38 3 18 9', '6 1 8 11 10'], T('7 → 38 mod 16 = 6 → 33 mod 16 = 1 → 8 → 43 mod 16 = 11.', '7 → 38 mod 16 = 6 → 33 mod 16 = 1 → 8 → 43 mod 16 = 11.'), { show: 'pseudo' }),
        FN(1, T('Napisz funkcję <code>ile_monet</code> (kwota w groszach, nominały jak w teorii).', 'Write <code>ile_monet</code> (the amount in cents, denominations as in the theory).'), RESZTA, 'ile_monet', [[388], [0], [500], [999], [1]]),
        FN(2, T('Napisz funkcję <code>lcg</code>: zwróć k-ty wyraz ciągu x ← (a · x + c) mod m, zaczynając od x0 (k = 0 → x0).', 'Write <code>lcg</code>: return the k-th term of x ← (a · x + c) mod m starting from x0 (k = 0 → x0).'), `func lcg(x0: int, a: int, c: int, m: int, k: int) -> int
    x: int = x0
    for i from 1 to k
        x = (a * x + c) % m
    return x`, 'lcg', [[7, 5, 3, 16, 4], [7, 5, 3, 16, 0], [1, 13, 7, 100, 10], [0, 3, 1, 7, 6]]),
        FN(2, T('Napisz funkcję <code>suma_dzielnikow</code> – suma dzielników właściwych n (n ≥ 1).', 'Write <code>suma_dzielnikow</code> – the sum of the proper divisors of n (n ≥ 1).'), `func suma_dzielnikow(n: int) -> int
    s: int = 0
    for d from 1 to n / 2
        if n % d == 0
            s += d
    return s`, 'suma_dzielnikow', [[220], [284], [6], [1], [12]]),
        FN(3, T('Napisz funkcję <code>zaprzyjaznione</code>: czy a i b (a ≠ b) są liczbami zaprzyjaźnionymi?', 'Write <code>zaprzyjaznione</code>: are a and b (a ≠ b) amicable?'), `func suma_dzielnikow(n: int) -> int
    s: int = 0
    for d from 1 to n / 2
        if n % d == 0
            s += d
    return s

func zaprzyjaznione(a: int, b: int) -> bool
    return a != b and suma_dzielnikow(a) == b and suma_dzielnikow(b) == a`, 'zaprzyjaznione', [[220, 284], [284, 220], [6, 6], [10, 12], [1184, 1210]]),
        FN(3, T('Napisz funkcję <code>ile_nominalow</code>: ile sztuk nominału <code>nom</code> wyda algorytm zachłanny dla kwoty k (nominały jak w teorii).', 'Write <code>ile_nominalow</code>: how many pieces of denomination <code>nom</code> the greedy algorithm gives for amount k (denominations as in the theory).'), `func ile_nominalow(k: int, nom: int) -> int
    n: int[] = [500, 200, 100, 50, 20, 10, 5, 2, 1]
    for i from 0 to len(n) - 1
        ile: int = k / n[i]
        if n[i] == nom
            return ile
        k -= ile * n[i]
    return 0`, 'ile_nominalow', [[388, 200], [388, 2], [999, 500], [999, 2], [4, 2]]),
        PROG(3, T('Wczytaj kwotę w groszach i wypisz nominały reszty (od największego), oddzielone spacjami.', 'Read an amount in cents and print the change denominations (largest first), separated by spaces.'), `main
    k: int = read_int()
    ~nom: int[] = [500, 200, 100, 50, 20, 10, 5, 2, 1]
    ~for i from 0 to len(nom) - 1
        ~while k >= nom[i]
            ~write(str(nom[i]) + " ")
            ~k -= nom[i]
    ~print()`, ['388\n', '500\n', '999\n', '7\n']),
        FILL(2, T('Uzupełnij pętlę algorytmu zachłannego.', 'Fill in the loop of the greedy algorithm.'), RESZTA.replace('        while kwota >= nom[i]', '        while __{kwota >= nom[i]}__') + `

main
    print(ile_monet(388))`, T('Bierzemy nominał, dopóki mieści się w kwocie.', 'Take the coin while it fits in the amount.'), { show: 'pseudo', alt: [['nom[i] <= kwota']] }),
        BUG(3, RESZTA + `

main
    print(ile_monet(404))`, '        while kwota >= nom[i]', '        if kwota >= nom[i]', T('Jeden nominał może się powtórzyć (np. 2 · 2 gr) – potrzebna pętla, nie pojedynczy warunek.', 'A coin may repeat (e.g. 2 · 2) – a loop is needed, not a single condition.'), { cause: true }),
      ],
    }),
  ],
});
