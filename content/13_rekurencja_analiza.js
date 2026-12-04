// Dział 13: Analiza algorytmów rekurencyjnych
const WYW_FIB = `func ile_wywolan(n: int) -> int
    if n < 2
        return 1
    return 1 + ile_wywolan(n - 1) + ile_wywolan(n - 2)`;
const SLAD = `func odliczaj(n: int)
    if n == 0
        print("start!")
        return
    print("wejście " + str(n))
    odliczaj(n - 1)
    print("powrót " + str(n))`;
const SILNIA_R = `func silnia(n: int) -> long
    if n <= 1
        return 1
    return n * silnia(n - 1)`;
const SILNIA_I = `func silnia(n: int) -> long
    w: long = 1
    for i from 2 to n
        w = w * i
    return w`;
const POT_SZ = `func potega(a: long, n: int) -> long
    if n == 0
        return 1
    p: long = potega(a, n / 2)
    if n % 2 == 0
        return p * p
    return p * p * a`;
CH({
  id: 'rek-anal', icon: { neutral: '🔬', bilety: '🧮', odkrywca: '🔭', plywak: '⏱️' },
  name: { neutral: T('Analiza algorytmów rekurencyjnych', 'Analysing recursive algorithms'), bilety: T('Kontrola biletów: ile to kosztuje?', 'Ticket inspection: what does it cost?'), odkrywca: T('Mapa wywołań: analiza rekurencji', 'A map of calls: analysing recursion'), plywak: T('Mierzymy czas: analiza rekurencji', 'Timing the laps: analysing recursion') },
  topic: T('śledzenie wywołań, stos wywołań i głębokość rekurencji, liczba wywołań, złożoność O(…), przepełnienie stosu, zamiana rekurencji na iterację', 'tracing calls, the call stack and recursion depth, the number of calls, O(…) complexity, stack overflow, turning recursion into iteration'),
  lessons: [
    LES('ra-slad', T('Stos wywołań i głębokość rekurencji', 'The call stack and recursion depth'), {
      theory: T(`<p>Każde wywołanie funkcji odkłada na <b>stos wywołań</b> ramkę z jej parametrami i zmiennymi. Ramka znika, gdy funkcja się zakończy. Instrukcje <b>przed</b> wywołaniem rekurencyjnym wykonują się „w drodze w dół”, a te <b>po</b> nim – „w drodze powrotnej”, w odwrotnej kolejności.</p>
${REPR(SLAD, { fn: 'odliczaj' })}
<p><b>Głębokość rekurencji</b> to największa liczba ramek jednocześnie na stosie. Dla silni z n to n ramek. Gdy stos się skończy, program kończy się błędem <b>przepełnienia stosu</b> (<i>stack overflow</i>) – najczęściej przez brak lub zły warunek zakończenia.</p>
${KEY('Instrukcje po wywołaniu rekurencyjnym wykonują się w odwrotnej kolejności niż wywołania – tak działa stos (LIFO).')}`,
      `<p>Every function call pushes onto the <b>call stack</b> a frame with its parameters and variables. The frame disappears when the function ends. Instructions <b>before</b> the recursive call run “on the way down”, those <b>after</b> it – “on the way back”, in reverse order.</p>
${REPR(SLAD, { fn: 'odliczaj' })}
<p>The <b>recursion depth</b> is the largest number of frames on the stack at once. For factorial of n it is n frames. When the stack runs out the program fails with a <b>stack overflow</b> – usually because the stop condition is missing or wrong.</p>
${KEY('Instructions after the recursive call run in the reverse order of the calls – that is how a stack (LIFO) works.')}`),
      ex: [
        EX(SLAD + `

main
    odliczaj(3)`, { fn: 'odliczaj', cap: T('Obserwuj panel „Stos wywołań”: rośnie do 4 ramek, potem maleje.', 'Watch the “Call stack” panel: it grows to 4 frames, then shrinks.') }),
        EX(SILNIA_R + `

main
    print(silnia(5))`, { fn: 'silnia', cap: T('silnia(5) czeka na silnia(4), ta na silnia(3)… mnożenia dzieją się w drodze powrotnej.', 'factorial(5) waits for factorial(4), which waits for factorial(3)… the multiplications happen on the way back.') }),
      ],
      tasks: [
        QZ(1, T('Gdzie zapisywane są parametry kolejnych wywołań rekurencyjnych?', 'Where are the parameters of consecutive recursive calls stored?'), [T('na stosie wywołań', 'on the call stack'), T('w pliku', 'in a file'), T('w kolejce', 'in a queue'), T('na dysku', 'on the disk')], T('Każde wywołanie to nowa ramka na stosie.', 'Each call is a new stack frame.')),
        QZ(1, T('Co oznacza błąd „stack overflow”?', 'What does a “stack overflow” error mean?'), [T('zabrakło miejsca na stosie wywołań – zbyt głęboka rekurencja', 'the call stack ran out of space – recursion too deep'), T('dzielenie przez zero', 'division by zero'), T('za długi napis', 'a string too long'), T('brak pliku', 'a missing file')], T('Najczęściej przez brak warunku zakończenia.', 'Usually because the stop condition is missing.')),
        QZ(2, T('Jaka jest głębokość rekurencji (najwięcej ramek naraz) dla silnia(6) z teorii?', 'What is the recursion depth (most frames at once) for factorial(6) from the theory?'), ['6', '1', '36', '720'], T('silnia(6) → silnia(5) → … → silnia(1): 6 ramek.', 'factorial(6) → … → factorial(1): 6 frames.')),
        QZ(2, T('Stos wywołań działa według zasady…', 'The call stack works on the principle…'), [T('LIFO – ostatni wszedł, pierwszy wyszedł', 'LIFO – last in, first out'), T('FIFO – pierwszy wszedł, pierwszy wyszedł', 'FIFO – first in, first out'), T('losowo', 'random'), T('według priorytetu', 'by priority')], T('Ostatnio wywołana funkcja kończy się pierwsza.', 'The last called function ends first.')),
        OUT(2, SLAD + `

main
    odliczaj(2)`, ['wejście 2\nwejście 1\nstart!\npowrót 2\npowrót 1', 'wejście 2\npowrót 2\nwejście 1\npowrót 1\nstart!', 'start!\nwejście 1\nwejście 2\npowrót 1\npowrót 2'], T('W dół: wejście 2, wejście 1, start!; w górę w odwrotnej kolejności: powrót 1, powrót 2.', 'Down: enter 2, enter 1, start!; back up in reverse: back 1, back 2.')),
        OUT(2, `func f(n: int)
    if n > 0
        f(n - 1)
        write(str(n) + " ")

main
    f(4)
    print()`, ['4 3 2 1', '0 1 2 3 4', '4 3 2 1 0'], T('Wypisywanie jest PO wywołaniu – liczby wychodzą w drodze powrotnej: 1 2 3 4.', 'Printing is AFTER the call – numbers come out on the way back: 1 2 3 4.')),
        OUT(3, `func f(n: int)
    if n > 0
        write(str(n) + " ")
        f(n - 1)
        write(str(n) + " ")

main
    f(3)
    print()`, ['3 2 1', '3 2 1 3 2 1', '1 2 3 3 2 1'], T('W dół 3 2 1, w drodze powrotnej 1 2 3.', 'Down 3 2 1, back up 1 2 3.')),
        FN(2, T('Napisz funkcję <code>glebokosc</code>: ile ramek jednocześnie na stosie zajmie rekurencyjny NWD(a, b) (wywołanie z b = 0 też liczymy).', 'Write <code>glebokosc</code>: how many frames at once recursive GCD(a, b) uses (the call with b = 0 counts too).'), `func glebokosc(a: int, b: int) -> int
    if b == 0
        return 1
    return 1 + glebokosc(b, a % b)`, 'glebokosc', [[48, 18], [10, 0], [7, 5], [89, 55]]),
        PROG(3, T('Wczytaj n ≥ 1 i wypisz jego cyfry od ostatniej do pierwszej, każdą w osobnej linii – rekurencyjną funkcją <code>odwrotnie</code>.', 'Read n ≥ 1 and print its digits from the last to the first, one per line – with the recursive function <code>odwrotnie</code>.'), `func odwrotnie(n: int)
    print(n % 10)
    if n >= 10
        odwrotnie(n / 10)

main
    n: int = read_int()
    odwrotnie(n)`, ['123\n', '7\n', '9050\n']),
        PROG(3, T('Wczytaj n ≥ 1 i wypisz jego cyfry od pierwszej do ostatniej, każdą w osobnej linii – rekurencyjną funkcją <code>po_kolei</code>, która wypisuje w drodze powrotnej.', 'Read n ≥ 1 and print its digits from first to last, one per line – with the recursive function <code>po_kolei</code> printing on the way back.'), `func po_kolei(n: int)
    if n >= 10
        po_kolei(n / 10)
    print(n % 10)

main
    n: int = read_int()
    po_kolei(n)`, ['123\n', '7\n', '9050\n']),
        BUG(2, SLAD + `

main
    odliczaj(3)`, '    odliczaj(n - 1)', '    odliczaj(n + 1)', T('Przy n + 1 nigdy nie dojdziemy do 0 – rekurencja bez końca przepełni stos.', 'With n + 1 we never reach 0 – endless recursion overflows the stack.'), { cause: true }),
      ],
    }),
    LES('ra-zlozonosc', T('Liczba wywołań i złożoność: Fibonacci, Hanoi, szybka potęga', 'Calls and complexity: Fibonacci, Hanoi, fast power'), {
      theory: T(`<p>Czas działania algorytmu rekurencyjnego zależy od <b>liczby wywołań</b> i pracy w każdym z nich. Opisujemy go <b>notacją O</b> – jak szybko rośnie czas, gdy rośnie n.</p>
${TABLE(['Algorytm', 'Wywołań', 'Złożoność'], [['silnia(n)', 'n', 'O(n)'], ['NWD Euklidesa', 'ok. log n', 'O(log n)'], ['szybkie potęgowanie', 'ok. log₂ n', 'O(log n)'], ['wyszukiwanie binarne', 'ok. log₂ n', 'O(log n)'], ['Fibonacci „naiwnie”', 'ok. 1,6ⁿ', 'O(2ⁿ)'], ['wieże Hanoi', '2ⁿ − 1 ruchów', 'O(2ⁿ)'], ['Fibonacci ze spamiętywaniem', 'ok. 2n', 'O(n)']])}
<p>Liczbę wywołań też można policzyć rekurencyjnie: wywołanie fib(n) to 1 + wywołania fib(n − 1) + wywołania fib(n − 2).</p>
${REPR(WYW_FIB, { fn: 'ile_wywolan' })}
<p><b>Szybkie potęgowanie</b> dzieli wykładnik na pół: aⁿ = (a^(n/2))², a dla nieparzystego n dodatkowo · a.</p>
${REPR(POT_SZ, { fn: 'potega' })}`,
      `<p>The running time of a recursive algorithm depends on the <b>number of calls</b> and the work in each. We describe it with <b>O notation</b> – how fast time grows when n grows.</p>
${TABLE(['Algorithm', 'Calls', 'Complexity'], [['factorial(n)', 'n', 'O(n)'], ['Euclid’s GCD', 'about log n', 'O(log n)'], ['fast power', 'about log₂ n', 'O(log n)'], ['binary search', 'about log₂ n', 'O(log n)'], ['“naive” Fibonacci', 'about 1.6ⁿ', 'O(2ⁿ)'], ['towers of Hanoi', '2ⁿ − 1 moves', 'O(2ⁿ)'], ['memoised Fibonacci', 'about 2n', 'O(n)']])}
<p>The number of calls can be counted recursively too: a call fib(n) is 1 + the calls of fib(n − 1) + the calls of fib(n − 2).</p>
${REPR(WYW_FIB, { fn: 'ile_wywolan' })}
<p><b>Fast power</b> halves the exponent: aⁿ = (a^(n/2))², and for odd n additionally · a.</p>
${REPR(POT_SZ, { fn: 'potega' })}`),
      ex: [
        EX(WYW_FIB + `

main
    for n from 0 to 10
        print("fib(" + str(n) + "): " + str(ile_wywolan(n)) + " wywołań")`, { cap: T('Liczba wywołań rośnie prawie jak sam ciąg Fibonacciego – wykładniczo.', 'The number of calls grows almost like the Fibonacci sequence itself – exponentially.') }),
        EX(POT_SZ + `

main
    print(potega(3, 13))`, { fn: 'potega', cap: T('3¹³: wykładniki 13 → 6 → 3 → 1 → 0 – tylko 5 wywołań zamiast 13 mnożeń.', '3¹³: exponents 13 → 6 → 3 → 1 → 0 – only 5 calls instead of 13 multiplications.') }),
      ],
      tasks: [
        QZ(1, T('Jaką złożoność ma rekurencyjna silnia(n)?', 'What is the complexity of recursive factorial(n)?'), ['O(n)', 'O(1)', 'O(2ⁿ)', 'O(n²)'], T('n wywołań, każde ze stałą pracą.', 'n calls, each with constant work.')),
        QZ(2, T('Dlaczego „naiwny” rekurencyjny Fibonacci jest wolny?', 'Why is the “naive” recursive Fibonacci slow?'), [T('wielokrotnie liczy te same wyrazy', 'it computes the same terms many times'), T('używa mnożenia', 'it uses multiplication'), T('ma zbyt mało parametrów', 'it has too few parameters'), T('nie ma warunku zakończenia', 'it has no stop condition')], T('fib(n − 2) liczy się w obu gałęziach – liczba wywołań rośnie wykładniczo.', 'fib(n − 2) is computed in both branches – the number of calls grows exponentially.')),
        QZ(2, T('Jaką złożoność ma szybkie potęgowanie aⁿ?', 'What is the complexity of fast power aⁿ?'), ['O(log n)', 'O(n)', 'O(n²)', 'O(1)'], T('Wykładnik maleje o połowę w każdym wywołaniu.', 'The exponent halves with each call.')),
        QZ(3, T('Ile ruchów wykonają wieże Hanoi dla 10 krążków?', 'How many moves for the towers of Hanoi with 10 disks?'), ['1023', '1024', '100', '20'], T('2¹⁰ − 1 = 1023.', '2¹⁰ − 1 = 1023.')),
        QZ(3, T('Algorytm wykonuje 1000 kroków dla n = 10. Ile mniej więcej wykona dla n = 20, jeśli ma złożoność O(n²)?', 'An algorithm takes 1000 steps for n = 10. About how many for n = 20 if it is O(n²)?'), ['4000', '2000', '1 000 000', '1010'], T('Podwojenie n w O(n²) to 2² = 4 razy więcej.', 'Doubling n in O(n²) means 2² = 4 times more.')),
        VAL(2, WYW_FIB, ['ile_wywolan', 4], ['5', '4', '8'], T('w(4) = 1 + w(3) + w(2) = 1 + 5 + 3 = 9.', 'c(4) = 1 + c(3) + c(2) = 1 + 5 + 3 = 9.')),
        VAL(2, POT_SZ, ['potega', 2, 10], ['20', '100', '512'], T('2¹⁰ = 1024.', '2¹⁰ = 1024.')),
        FN(2, T('Napisz funkcję <code>ile_wywolan</code> naiwnego Fibonacciego (dla n < 2 jedno wywołanie).', 'Write <code>ile_wywolan</code> of the naive Fibonacci (one call for n < 2).'), WYW_FIB, 'ile_wywolan', [[0], [1], [4], [10], [20]]),
        FN(2, T('Napisz funkcję <code>ruchy</code>: liczba ruchów w wieżach Hanoi dla n krążków, rekurencyjnie: R(0) = 0, R(n) = 2·R(n − 1) + 1.', 'Write <code>ruchy</code>: the number of Hanoi moves for n disks, recursively: R(0) = 0, R(n) = 2·R(n − 1) + 1.'), `func ruchy(n: int) -> long
    if n == 0
        return 0
    return 2 * ruchy(n - 1) + 1`, 'ruchy', [[0], [1], [3], [10], [40]]),
        FN(3, T('Napisz szybkie potęgowanie <code>potega</code>(a, n) rekurencyjnie (wynik long).', 'Write fast power <code>potega</code>(a, n) recursively (a long result).'), POT_SZ, 'potega', [[2, 10], [3, 13], [5, 0], [7, 1], [2, 40]]),
        FN(3, T('Napisz funkcję <code>ile_mnozen</code>: ile wywołań wykona szybkie potęgowanie dla wykładnika n (łącznie z wywołaniem dla 0).', 'Write <code>ile_mnozen</code>: how many calls fast power makes for exponent n (including the call for 0).'), `func ile_mnozen(n: int) -> int
    if n == 0
        return 1
    return 1 + ile_mnozen(n / 2)`, 'ile_mnozen', [[0], [1], [13], [1000], [1000000]]),
        MATCH(3, T('Która wersja potęgowania ma złożoność O(log n)?', 'Which power version is O(log n)?'), POT_SZ + `

main
    print(potega(3, 13))`, [`func potega(a: long, n: int) -> long
    if n == 0
        return 1
    return a * potega(a, n - 1)

main
    print(potega(3, 13))`, `func potega(a: long, n: int) -> long
    if n == 0
        return 1
    return potega(a, n / 2) * potega(a, n / 2) * a

main
    print(potega(3, 13))`], 'code', 'pseudo', T('Tylko jedno wywołanie z n/2 i ponowne użycie wyniku daje log n kroków; wersja z n − 1 jest liniowa, a druga daje błędny wynik dla parzystych n.', 'Only one call with n/2 and reusing its result gives log n steps; the n − 1 version is linear, the other is wrong for even n.'), { sameOk: true }),
        FILL(3, T('Uzupełnij szybkie potęgowanie dla nieparzystego n.', 'Complete fast power for odd n.'), POT_SZ.replace('    return p * p * a', '    return __{p * p * a}__') + `

main
    print(potega(3, 13))`, T('aⁿ = a^(n/2) · a^(n/2) · a dla nieparzystego n.', 'aⁿ = a^(n/2) · a^(n/2) · a for odd n.'), { alt: [['a * p * p', 'p * a * p']] }),
      ],
    }),
    LES('ra-iteracja', T('Z rekurencji na iterację: silnia, Hanoi, potęgowanie', 'From recursion to iteration: factorial, Hanoi, power'), {
      theory: T(`<p>Gdy wywołanie rekurencyjne jest <b>ostatnią</b> operacją (tzw. rekurencja ogonowa), łatwo zamienić je na pętlę: parametry wywołania stają się nowymi wartościami zmiennych.</p>
${TABLE(['Rekurencyjnie', 'Iteracyjnie'], [['silnia(n) = n · silnia(n − 1)', 'w = 1; dla i = 2..n: w = w · i'], ['nwd(a, b) = nwd(b, a mod b)', 'dopóki b ≠ 0: (a, b) = (b, a mod b)'], ['suma(n) = n + suma(n − 1)', 's = 0; dla i = 1..n: s = s + i']])}
${REPR(SILNIA_I, { fn: 'silnia' })}
${TIP('Wybieraj iterację, gdy głębokość rekurencji może być bardzo duża (np. miliony elementów). Rekurencja jest wygodna przy drzewach, „dziel i zwyciężaj” i przeszukiwaniu z nawrotami.')}`,
      `<p>When the recursive call is the <b>last</b> operation (tail recursion), it is easy to turn into a loop: the call’s arguments become the new values of variables.</p>
${TABLE(['Recursive', 'Iterative'], [['fact(n) = n · fact(n − 1)', 'w = 1; for i = 2..n: w = w · i'], ['gcd(a, b) = gcd(b, a mod b)', 'while b ≠ 0: (a, b) = (b, a mod b)'], ['sum(n) = n + sum(n − 1)', 's = 0; for i = 1..n: s = s + i']])}
${REPR(SILNIA_I, { fn: 'silnia' })}
${TIP('Choose iteration when the recursion could get very deep (e.g. millions of elements). Recursion is handy for trees, divide and conquer and backtracking.')}`),
      ex: [
        EX(SILNIA_I + `

main
    print(silnia(6))`, { fn: 'silnia', cap: T('Ta sama silnia pętlą – stos ma zawsze tylko jedną ramkę.', 'The same factorial with a loop – the stack always has just one frame.') }),
      ],
      tasks: [
        QZ(1, T('Która wersja silni nie grozi przepełnieniem stosu dla dużych n?', 'Which factorial version cannot overflow the stack for large n?'), [T('iteracyjna', 'iterative'), T('rekurencyjna', 'recursive'), T('obie grożą', 'both can'), T('żadna nie działa', 'neither works')], T('Pętla nie tworzy nowych ramek.', 'A loop creates no new frames.')),
        QZ(2, T('Co to jest rekurencja ogonowa?', 'What is tail recursion?'), [T('wywołanie rekurencyjne jest ostatnią operacją funkcji', 'the recursive call is the last operation of the function'), T('funkcja wywołuje się dwa razy', 'the function calls itself twice'), T('rekurencja bez warunku zakończenia', 'recursion without a stop condition'), T('funkcja bez parametrów', 'a function without parameters')], T('Po powrocie nic już nie trzeba liczyć.', 'Nothing remains to compute after it returns.')),
        ORDER(2, T('Ułóż iteracyjną wersję silni.', 'Put the iterative factorial in order.'), SILNIA_I, 'pseudo', 'flow', T('Wynik = 1, pętla mnoży, na końcu zwróć.', 'Result = 1, the loop multiplies, return at the end.'), { fn: 'silnia' }),
        FN(1, T('Zamień rekurencyjną silnię na iteracyjną funkcję <code>silnia</code>.', 'Turn recursive factorial into the iterative <code>silnia</code>.'), SILNIA_I, 'silnia', [[0], [1], [5], [20]]),
        FN(2, T('Napisz iteracyjną funkcję <code>suma_cyfr</code> (bez rekurencji).', 'Write the iterative <code>suma_cyfr</code> (no recursion).'), `func suma_cyfr(n: int) -> int
    s: int = 0
    while n > 0
        s += n % 10
        n = n / 10
    return s`, 'suma_cyfr', [[0], [7], [1234], [99999]]),
        FN(2, T('Napisz iteracyjną funkcję <code>ruchy_it</code>: liczba ruchów Hanoi (R(0) = 0, R(n) = 2·R(n − 1) + 1) pętlą.', 'Write the iterative <code>ruchy_it</code>: the Hanoi move count (R(0) = 0, R(n) = 2·R(n − 1) + 1) with a loop.'), `func ruchy_it(n: int) -> long
    r: long = 0
    for i from 1 to n
        r = 2 * r + 1
    return r`, 'ruchy_it', [[0], [1], [10], [40]]),
        FN(3, T('Napisz iteracyjne szybkie potęgowanie <code>potega_it</code>(a, n): dopóki n > 0 – jeśli n nieparzyste, wynik *= a; a *= a; n /= 2.', 'Write iterative fast power <code>potega_it</code>(a, n): while n > 0 – if n is odd, result *= a; a *= a; n /= 2.'), `func potega_it(a: long, n: int) -> long
    w: long = 1
    while n > 0
        if n % 2 == 1
            w = w * a
        a = a * a
        n = n / 2
    return w`, 'potega_it', [[2, 10], [3, 13], [5, 0], [2, 31], [10, 9]]),
        PROG(2, T('Wczytaj n i wypisz silnie liczb od 1 do n (każdą w osobnej linii) – pętlą, bez rekurencji i bez liczenia każdej silni od nowa.', 'Read n and print the factorials of 1…n (one per line) – with a loop, no recursion, not recomputing each factorial.'), `main
    n: int = read_int()
    w: long = 1
    for i from 1 to n
        w = w * i
        print(w)`, ['1\n', '5\n', '15\n']),
        MATCH(2, T('Który kod robi to samo co rekurencyjne NWD?', 'Which code does the same as recursive GCD?'), `func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a

main
    print(nwd(48, 18))`, [`func nwd(a: int, b: int) -> int
    while b != 0
        a = b
        b = a % b
    return a

main
    print(nwd(48, 18))`, `func nwd(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return b

main
    print(nwd(48, 18))`], 'code', 'pseudo', T('Potrzebna zmienna pomocnicza r, a wynikiem jest a.', 'A helper variable r is needed and the result is a.'), { sameOk: true }),
        BUG(3, `func potega_it(a: long, n: int) -> long
    w: long = 1
    while n > 0
        if n % 2 == 1
            w = w * a
        a = a * a
        n = n / 2
    return w

main
    print(potega_it(3, 5))`, '            w = w * a', '            w = a * a', T('Do wyniku mnożymy bieżące a, a nie nadpisujemy wyniku kwadratem.', 'Multiply the result by the current a, do not overwrite it with a square.')),
      ],
    }),
  ],
});
