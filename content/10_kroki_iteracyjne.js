// Dział 10: Lista kroków – algorytmy iteracyjne
const MINMAX = `main
    n: int = read_int()
    x: int = read_int()
    mn: int = x
    mx: int = x
    for i from 2 to n
        x = read_int()
        if x < mn
            mn = x
        if x > mx
            mx = x
    print(mn, mx)`;
const PALIN_L = `func palindrom_liczba(n: int) -> bool
    k: int = n
    w: int = 0
    while k > 0
        w = w * 10 + k % 10
        k = k / 10
    return w == n`;
const ARM = `func armstrong(n: int) -> bool
    k: int = 0
    t: int = n
    while t > 0
        k += 1
        t = t / 10
    s: int = 0
    t = n
    while t > 0
        c: int = t % 10
        p: int = 1
        for i from 1 to k
            p *= c
        s += p
        t = t / 10
    return s == n`;
CH({
  id: 'kroki-iter', icon: { neutral: '🔄', bilety: '🧾', odkrywca: '⛺', plywak: '🔁' },
  name: { neutral: T('Lista kroków: algorytmy iteracyjne', 'List of steps: iterative algorithms'), bilety: T('Dzienny utarg kasy: lista kroków z pętlą', 'The daily till: steps with a loop'), odkrywca: T('Etapy wędrówki: lista kroków z pętlą', 'Hike stages: steps with a loop'), plywak: T('Seria długości: lista kroków z pętlą', 'A series of lengths: steps with a loop') },
  topic: T('pętla w liście kroków (skok wstecz), sumowanie i zliczanie ciągu, minimum i maksimum, średnia do wartownika, palindromy liczbowe, liczby Armstronga', 'a loop in a list of steps (a jump back), summing and counting a sequence, minimum and maximum, the average until a sentinel, numeric palindromes, Armstrong numbers'),
  lessons: [
    LES('ki-petla', T('Skok wstecz: sumy i iloczyn cyfr', 'Jumping back: sums and the digit product'), {
      theory: T(`<p>Pętla w liście kroków to <b>skok wstecz</b>: „Przejdź do K2” na końcu ciała. Krok warunkowy na początku pętli decyduje, czy wejść do ciała, czy przeskoczyć za pętlę.</p>
${REPR(`main
    n: int = read_int()
    s: int = 0
    i: int = 1
    while i <= n
        s += i
        i += 1
    print(s)`)}
<p>Pętla „dla” w liście kroków to zawsze trzy części: nadanie wartości licznikowi, krok warunkowy oraz zwiększenie licznika i skok wstecz.</p>
${EXAM('licz, ile razy wykona się krok w pętli: dla „i od 1 do n” – n razy, a krok warunkowy – n + 1 razy (ostatnie sprawdzenie kończy pętlę).')}`,
      `<p>A loop in a list of steps is a <b>jump back</b>: “Go to S2” at the end of the body. The conditional step at the start decides whether to enter the body or to jump past the loop.</p>
${REPR(`main
    n: int = read_int()
    s: int = 0
    i: int = 1
    while i <= n
        s += i
        i += 1
    print(s)`)}
<p>A “for” loop in a list of steps always has three parts: giving the counter its value, the conditional step, and increasing the counter with a jump back.</p>
${EXAM('count how many times a step in a loop runs: for “i from 1 to n” – n times, the condition – n + 1 times (the last check ends the loop).')}`),
      ex: [
        EX(`main
    n: int = read_int()
    s: int = 0
    i: int = 1
    while i <= n
        s += i
        i += 1
    print(s)`, { stdin: '4\n', tab: 'steps', cap: T('Suma 1..4 w liście kroków – zobacz skok wstecz do kroku warunkowego.', 'The sum 1..4 as steps – see the jump back to the conditional step.') }),
      ],
      tasks: [
        QZ(1, T('Jak w liście kroków zapisuje się powtórzenie (pętlę)?', 'How is repetition (a loop) written in a list of steps?'), [T('skokiem wstecz do wcześniejszego kroku', 'with a jump back to an earlier step'), T('słowem „powtórz” przy numerze', 'with the word “repeat” next to a number'), T('podwójnym numerem kroku', 'with a double step number'), T('nie da się', 'it cannot be done')], T('„Przejdź do K2” cofa wykonanie.', '“Go to S2” moves execution back.')),
        QZ(2, T('Ile razy sprawdzany jest warunek pętli „i od 1 do 5”?', 'How many times is the condition of “i from 1 to 5” checked?'), ['6', '5', '4', '1'], T('5 razy prawda i 1 raz fałsz.', '5 times true and once false.')),
        OUT(1, `main
    n: int = 4
    s: int = 0
    i: int = 1
    while i <= n
        s += i
        i += 1
    print(s)`, ['4', '6', '15'], T('1 + 2 + 3 + 4 = 10.', '1 + 2 + 3 + 4 = 10.'), { show: 'steps' }),
        OUT(2, `main
    k: int = 0
    x: int = 50
    while x > 5
        x = x - 7
        k += 1
    print(k, x)`, ['8 -6', '6 8', '50 0'], T('50 → 43 → 36 → 29 → 22 → 15 → 8 → 1: 7 kroków, x = 1.', '50 → 43 → 36 → 29 → 22 → 15 → 8 → 1: 7 passes, x = 1.'), { show: 'steps' }),
        ORDER(2, T('Ułóż kroki sumowania liczb od 1 do n.', 'Put the steps summing 1 to n in order.'), `main
    n: int = read_int()
    s: int = 0
    i: int = 1
    while i <= n
        s += i
        i += 1
    print(s)`, 'steps', 'flow', T('Wartości początkowe, krok warunkowy, ciało, skok wstecz, wypisanie.', 'Start values, the condition, the body, the jump back, output.')),
        FN(1, T('Napisz funkcję <code>suma_nieparzystych</code>: 1 + 3 + 5 + … (wszystkie nieparzyste ≤ n).', 'Write <code>suma_nieparzystych</code>: 1 + 3 + 5 + … (all odd numbers ≤ n).'), `func suma_nieparzystych(n: int) -> int
    s: int = 0
    i: int = 1
    while i <= n
        s += i
        i += 2
    return s`, 'suma_nieparzystych', [[10], [1], [0], [9], [99]]),
        FN(2, T('Napisz funkcję <code>ile_razy_7</code>: ile razy cyfra 7 występuje w zapisie n ≥ 0.', 'Write <code>ile_razy_7</code>: how many times the digit 7 occurs in n ≥ 0.'), `func ile_razy_7(n: int) -> int
    k: int = 0
    while n > 0
        if n % 10 == 7
            k += 1
        n = n / 10
    return k`, 'ile_razy_7', [[7777], [1707], [0], [123], [70]]),
        FN(2, T('Napisz funkcję <code>iloczyn_cyfr</code> liczby n > 0.', 'Write <code>iloczyn_cyfr</code> of n > 0.'), `func iloczyn_cyfr(n: int) -> int
    p: int = 1
    while n > 0
        p *= n % 10
        n = n / 10
    return p`, 'iloczyn_cyfr', [[234], [5], [101], [999]]),
        PROG(2, T('Wczytaj n i wypisz kwadraty liczb od 1 do n w jednej linii.', 'Read n and print the squares of 1 to n in one line.'), `main
    n: int = read_int()
    ~i: int = 1
    ~while i <= n
        ~write(str(i * i) + " ")
        ~i += 1
    ~print()`, ['5\n', '1\n', '3\n']),
        FILL(2, T('Uzupełnij krok zwiększania licznika (podgląd jako pseudokod).', 'Fill in the counter increase (shown as pseudocode).'), `main
    n: int = read_int()
    s: int = 0
    i: int = 1
    while i <= n
        s += i
        i = __{i + 1}__
    print(s)`, T('Licznik rośnie o 1.', 'The counter grows by 1.'), { show: 'pseudo', stdin: '4\n', stdins: ['4\n', '0\n'], alt: [['1 + i']] }),
        BUG(2, `main
    n: int = read_int()
    s: int = 0
    i: int = 1
    while i <= n
        s += i
        i += 1
    print(s)`, 'while i <= n', 'while i < n', T('Ostatni składnik n też trzeba dodać – warunek ≤.', 'The last term n must be added too – use ≤.'), { stdin: '4\n' }),
      ],
    }),
    LES('ki-ciagi', T('Ciągi danych: minimum, maksimum, średnia', 'Data sequences: minimum, maximum, average'), {
      theory: T(`<p>Gdy wczytujemy ciąg liczb, nie musimy ich przechowywać – wystarczy aktualizować wyniki na bieżąco:</p>
<ul><li><b>minimum i maksimum</b>: pierwszą liczbę bierzemy jako kandydata, każdą kolejną porównujemy,</li>
<li><b>średnia</b>: sumujemy i zliczamy, na końcu dzielimy,</li>
<li><b>dane do wartownika</b>: czytamy, aż pojawi się umówiona wartość (np. 0).</li></ul>
${REPR(MINMAX)}
${TIP('Minimum i maksimum naraz można znaleźć szybciej: liczby porównuje się parami (mniejsza z pary – z minimum, większa – z maksimum), co daje ok. 1,5 n porównań zamiast 2n.')}`,
      `<p>When reading a sequence we do not have to store it – it is enough to update the results as we go:</p>
<ul><li><b>minimum and maximum</b>: take the first number as the candidate and compare each next one,</li>
<li><b>the average</b>: sum and count, divide at the end,</li>
<li><b>data until a sentinel</b>: read until an agreed value appears (e.g. 0).</li></ul>
${REPR(MINMAX)}
${TIP('Minimum and maximum together can be found faster: compare numbers in pairs (the smaller one with the minimum, the larger with the maximum), about 1.5 n comparisons instead of 2n.')}`),
      ex: [
        EX(MINMAX, { stdin: '5\n7\n3\n9\n1\n6\n', tab: 'steps', cap: T('Pięć czasów okrążeń: najkrótszy i najdłuższy.', 'Five lap times: the shortest and the longest.') }),
      ],
      tasks: [
        QZ(1, T('Od jakiej wartości najlepiej zacząć szukanie minimum ciągu?', 'Which value is best to start the minimum search from?'), [T('od pierwszego elementu ciągu', 'from the first element'), T('od 0', 'from 0'), T('od −1', 'from −1'), T('od 1000', 'from 1000')], T('0 może być mniejsze od wszystkich elementów (np. same dodatnie) albo większe (same ujemne).', '0 may be smaller than all elements (all positive) or bigger (all negative).')),
        OUT(1, MINMAX.replace('    n: int = read_int()\n    x: int = read_int()', '    n: int = 4\n    x: int = 5').replace('        x = read_int()', '        x = i * i - 3 * i'), ['5 4', '-2 4', '0 5'], T('x = 5, potem −2, 0, 4 → min −2, max 5.', 'x = 5, then −2, 0, 4 → min −2, max 5.'), { show: 'steps' }),
        FN(1, T('Napisz funkcję <code>mini</code>: najmniejszy element tablicy (niepustej).', 'Write <code>mini</code>: the smallest element of a (non-empty) array.'), `func mini(t: int[]) -> int
    m: int = t[0]
    for i from 1 to len(t) - 1
        if t[i] < m
            m = t[i]
    return m`, 'mini', [[[5, 3, 9, 1, 6]], [[7]], [[-1, -8, -3]], [[4, 4, 4]]]),
        FN(2, T('Napisz funkcję <code>pozycja_max</code>: indeks największego elementu (pierwszego, gdy jest ich kilka).', 'Write <code>pozycja_max</code>: the index of the largest element (the first one if there are several).'), `func pozycja_max(t: int[]) -> int
    p: int = 0
    for i from 1 to len(t) - 1
        if t[i] > t[p]
            p = i
    return p`, 'pozycja_max', [[[5, 3, 9, 1, 9]], [[7]], [[-1, -8, -3]], [[1, 2, 3]]]),
        FN(2, T('Napisz funkcję <code>srednia</code>: średnia arytmetyczna elementów tablicy (rzeczywista).', 'Write <code>srednia</code>: the mean of the array elements (real).'), `func srednia(t: int[]) -> double
    s: int = 0
    for i from 0 to len(t) - 1
        s += t[i]
    return double(s) / len(t)`, 'srednia', [[[1, 2, 3, 4]], [[5]], [[-2, 2, 3]], [[10, 20, 31]]]),
        FN(3, T('Napisz funkcję <code>rozstep</code>: różnica między największym a najmniejszym elementem.', 'Write <code>rozstep</code>: the difference between the largest and the smallest element.'), `func rozstep(t: int[]) -> int
    mn: int = t[0]
    mx: int = t[0]
    for i from 1 to len(t) - 1
        if t[i] < mn
            mn = t[i]
        if t[i] > mx
            mx = t[i]
    return mx - mn`, 'rozstep', [[[5, 3, 9, 1, 6]], [[7]], [[-5, 5]], [[2, 2]]]),
        PROG(2, T('Wczytaj n, a potem n liczb; wypisz najmniejszą i największą (oddzielone spacją).', 'Read n and then n numbers; print the smallest and the largest (separated by a space).'), `main
    n: int = read_int()
    ~x: int = read_int()
    ~mn: int = x
    ~mx: int = x
    ~for i from 2 to n
        ~x = read_int()
        ~if x < mn
            ~mn = x
        ~if x > mx
            ~mx = x
    ~print(mn, mx)`, ['5\n7\n3\n9\n1\n6\n', '1\n4\n', '3\n-1\n-5\n-2\n']),
        PROG(3, T('Wczytuj liczby do zera i wypisz ich średnią z dwoma miejscami po przecinku (zera nie licz; zakładamy co najmniej jedną liczbę).', 'Read numbers until zero and print their mean with two decimals (do not count the zero; at least one number is given).'), `main
    ~s: int = 0
    ~k: int = 0
    ~x: int = read_int()
    ~while x != 0
        ~s += x
        ~k += 1
        ~x = read_int()
    ~print(fmt(double(s) / k, 2))`, ['4\n6\n0\n', '5\n0\n', '1\n2\n2\n0\n']),
        BUG(2, `func mini(t: int[]) -> int
    m: int = 0
    for i from 0 to len(t) - 1
        if t[i] < m
            m = t[i]
    return m

main
    t: int[] = [5, 3, 9]
    print(mini(t))`.replace('    m: int = 0\n    for i from 0', '    m: int = t[0]\n    for i from 1'), 'm: int = t[0]', 'm: int = 0', T('Dla samych dodatnich liczb minimum „0” byłoby złe – zaczynamy od pierwszego elementu.', 'For all-positive numbers a “0” minimum is wrong – start with the first element.')),
        FILL(3, T('Uzupełnij aktualizację maksimum.', 'Fill in the maximum update.'), MINMAX.replace('        if x > mx\n            mx = x', '        if __{x > mx}__\n            mx = __{x}__'), T('Nowe maksimum, gdy x jest większe.', 'A new maximum when x is larger.'), { show: 'pseudo', stdin: '5\n7\n3\n9\n1\n6\n', stdins: ['5\n7\n3\n9\n1\n6\n', '3\n-1\n-5\n-2\n'], alt: [['mx < x'], []] }),
      ],
    }),
    LES('ki-cyfry', T('Palindromy liczbowe, Armstrong, Collatz', 'Numeric palindromes, Armstrong, Collatz'), {
      theory: T(`<p><b>Palindrom liczbowy</b> czyta się tak samo od przodu i od tyłu (121, 4004). Sprawdzamy go, odwracając liczbę w pętli i porównując z oryginałem.</p>
${REPR(PALIN_L, { fn: 'palindrom_liczba' })}
<p><b>Liczba Armstronga</b> (narcystyczna) to liczba równa sumie swoich cyfr podniesionych do potęgi równej liczbie cyfr: 153 = 1³ + 5³ + 3³. Algorytm ma dwie pętle: najpierw liczy cyfry, potem sumuje potęgi.</p>
${REPR(ARM, { fn: 'armstrong' })}`,
      `<p>A <b>numeric palindrome</b> reads the same forwards and backwards (121, 4004). We check it by reversing the number in a loop and comparing with the original.</p>
${REPR(PALIN_L, { fn: 'palindrom_liczba' })}
<p>An <b>Armstrong</b> (narcissistic) number equals the sum of its digits raised to the power of the number of digits: 153 = 1³ + 5³ + 3³. The algorithm has two loops: count the digits, then sum the powers.</p>
${REPR(ARM, { fn: 'armstrong' })}`),
      ex: [
        EX(PALIN_L + `

main
    if palindrom_liczba(1221)
        print("1221 +")`, { fn: 'palindrom_liczba', tab: 'steps', cap: T('Odwracamy 1221 cyfra po cyfrze: 1, 12, 122, 1221.', 'Reversing 1221 digit by digit: 1, 12, 122, 1221.') }),
      ],
      tasks: [
        QZ(1, T('Która liczba jest palindromem?', 'Which number is a palindrome?'), ['12321', '12312', '1230', '100'], T('12321 od tyłu to 12321.', '12321 backwards is 12321.')),
        QZ(2, T('Która liczba jest liczbą Armstronga?', 'Which number is an Armstrong number?'), ['153', '154', '100', '99'], T('1 + 125 + 27 = 153.', '1 + 125 + 27 = 153.')),
        VAL(1, PALIN_L, ['palindrom_liczba', 1230], ['true'], T('1230 od tyłu to 321 – nie jest palindromem.', '1230 backwards is 321 – not a palindrome.'), { show: 'steps' }),
        FN(1, T('Napisz funkcję <code>palindrom_liczba</code>.', 'Write <code>palindrom_liczba</code>.'), PALIN_L, 'palindrom_liczba', [[121], [1221], [1230], [7], [10]]),
        FN(3, T('Napisz funkcję <code>armstrong</code>.', 'Write <code>armstrong</code>.'), ARM, 'armstrong', [[153], [370], [154], [9], [9474], [100]]),
        FN(2, T('Napisz funkcję <code>cyfrowy_pierwiastek</code>: sumuj cyfry, dopóki wynik ma więcej niż jedną cyfrę (9875 → 29 → 11 → 2).', 'Write <code>cyfrowy_pierwiastek</code>: sum the digits until one digit is left (9875 → 29 → 11 → 2).'), `func cyfrowy_pierwiastek(n: int) -> int
    while n >= 10
        s: int = 0
        while n > 0
            s += n % 10
            n = n / 10
        n = s
    return n`, 'cyfrowy_pierwiastek', [[9875], [5], [10], [999999]]),
        FN(3, T('Napisz funkcję <code>collatz</code>: ile kroków potrzeba, by dojść od n do 1 (parzyste: n / 2, nieparzyste: 3n + 1).', 'Write <code>collatz</code>: how many steps it takes to get from n to 1 (even: n / 2, odd: 3n + 1).'), `func collatz(n: int) -> int
    k: int = 0
    while n != 1
        if n % 2 == 0
            n = n / 2
        else
            n = 3 * n + 1
        k += 1
    return k`, 'collatz', [[1], [6], [7], [27]]),
        PROG(3, T('Wczytaj a i b i wypisz (w jednej linii) wszystkie palindromy z przedziału [a, b].', 'Read a and b and print (in one line) all palindromes in [a, b].'), PALIN_L + `

main
    a: int = read_int()
    b: int = read_int()
    ~for x from a to b
        ~if palindrom_liczba(x)
            ~write(str(x) + " ")
    ~print()`, ['100\n200\n', '1\n12\n', '990\n1010\n']),
        MATCH(3, T('Która lista kroków odpowiada funkcji palindrom_liczba?', 'Which list of steps matches palindrom_liczba?'), PALIN_L, [PALIN_L.replace('        w = w * 10 + k % 10', '        w = w + k % 10'), PALIN_L.replace('    return w == n', '    return w == k')], 'pseudo', 'steps', T('Odwracanie: w ← w · 10 + ostatnia cyfra, na końcu porównanie z n.', 'Reversing: w ← w · 10 + the last digit, then compare with n.'), { fn: 'palindrom_liczba', sameOk: true }),
        BUG(3, PALIN_L + `

main
    if palindrom_liczba(121)
        print("121 +")
    else
        print("121 -")`, '    k: int = n', '    k: int = n / 10', T('Odwracamy całą liczbę – zaczynamy od k = n.', 'We reverse the whole number – start with k = n.')),
      ],
    }),
  ],
});
