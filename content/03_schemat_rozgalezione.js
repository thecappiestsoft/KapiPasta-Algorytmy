// Dział 3: Schematy blokowe – algorytmy rozgałęzione
const MAX3 = `func maks3(a: int, b: int, c: int) -> int
    m: int = a
    if b > m
        m = b
    if c > m
        m = c
    return m`;
const PRZEST = `func przestepny(r: int) -> bool
    if r % 400 == 0
        return true
    if r % 100 == 0
        return false
    return r % 4 == 0`;
CH({
  id: 'schemat-rozg', icon: { neutral: '🔶', bilety: '🎟️', odkrywca: '🔀', plywak: '🏁' },
  name: { neutral: T('Schematy blokowe: algorytmy rozgałęzione', 'Flowcharts: branching algorithms'), bilety: T('Bilet normalny czy ulgowy? Rozgałęzienia', 'Full fare or reduced? Branching'), odkrywca: T('Rozwidlenie szlaku: rozgałęzienia', 'A fork in the trail: branching'), plywak: T('Start czy falstart? Rozgałęzienia', 'Start or false start? Branching') },
  topic: T('warunek (romb), TAK/NIE, warunki złożone (i, lub, nie), zagnieżdżanie, wybór wielokrotny', 'the condition (diamond), YES/NO, compound conditions (and, or, not), nesting, multiple choice'),
  lessons: [
    LES('sr-warunek', T('Romb: maksimum, moduł, parzystość', 'The diamond: maximum, absolute value, parity'), {
      theory: T(`<p>Algorytm <b>rozgałęziony</b> wybiera dalszą drogę zależnie od <b>warunku</b>. W schemacie warunek wpisujemy w <b>romb</b> – ma on dwa wyjścia: <b>TAK</b> (warunek prawdziwy) i <b>NIE</b> (fałszywy). Obie drogi łączą się potem z powrotem.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    if a > b
        print(a)
    else
        print(b)`)}
<p>Gałąź NIE może być pusta – wtedy przy fałszywym warunku nic się nie dzieje (instrukcja „jeżeli” bez „w przeciwnym razie”).</p>
${TABLE(['Relacja', 'Pseudokod', 'Kod'], [['równe', 'a = b', 'a == b'], ['różne', 'a ≠ b', 'a != b'], ['mniejsze / większe', 'a < b, a > b', 'a < b, a > b'], ['nie większe / nie mniejsze', 'a ≤ b, a ≥ b', 'a <= b, a >= b']])}
${EXAM('częsty błąd: w kodzie porównanie to <code>==</code>, a pojedyncze <code>=</code> to przypisanie.')}`,
      `<p>A <b>branching</b> algorithm chooses its way depending on a <b>condition</b>. In a flowchart the condition goes into a <b>diamond</b> with two exits: <b>YES</b> (true) and <b>NO</b> (false). Both paths join again afterwards.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    if a > b
        print(a)
    else
        print(b)`)}
<p>The NO branch may be empty – then nothing happens when the condition is false (an “if” without “else”).</p>
${TABLE(['Relation', 'Pseudocode', 'Code'], [['equal', 'a = b', 'a == b'], ['not equal', 'a ≠ b', 'a != b'], ['less / greater', 'a < b, a > b', 'a < b, a > b'], ['not greater / not less', 'a ≤ b, a ≥ b', 'a <= b, a >= b']])}
${EXAM('a common mistake: in code comparison is <code>==</code>, a single <code>=</code> is assignment.')}`),
      ex: [
        EX(`main
    a: int = read_int()
    b: int = read_int()
    if a > b
        print(a)
    else
        print(b)`, { stdin: '7\n12\n', tab: 'flow', cap: T('Który czas był lepszy? Romb wybiera drogę TAK albo NIE.', 'Which time was better? The diamond picks YES or NO.') }),
        EX(`main
    n: int = read_int()
    if n < 0
        n = -n
    print(n)`, { stdin: '-8\n', tab: 'flow', cap: T('Wartość bezwzględna: gałąź NIE jest pusta – przy n ≥ 0 nic nie zmieniamy.', 'Absolute value: the NO branch is empty – for n ≥ 0 nothing changes.') }),
      ],
      tasks: [
        QZ(1, T('Ile wyjść ma romb w schemacie blokowym?', 'How many exits does a flowchart diamond have?'), [T('dwa: TAK i NIE', 'two: YES and NO'), T('jedno', 'one'), T('trzy', 'three'), T('żadnego', 'none')], T('Warunek jest prawdziwy albo fałszywy.', 'A condition is either true or false.')),
        QZ(1, T('Który zapis w kodzie <b>porównuje</b> a i b?', 'Which code <b>compares</b> a and b?'), ['a == b', 'a = b', 'a := b', 'a <- b'], T('== porównuje, = przypisuje.', '== compares, = assigns.')),
        OUT(1, `main
    a: int = 7
    b: int = 12
    if a > b
        print(a)
    else
        print(b)`, ['7', '7\n12', '19'], T('7 > 12 to fałsz, więc gałąź NIE: wypisz b = 12.', '7 > 12 is false, so the NO branch: print b = 12.'), { show: 'flow' }),
        OUT(1, `main
    n: int = -8
    if n < 0
        n = -n
    print(n)`, ['-8', '0', '-16'], T('n < 0, więc n ← −n = 8.', 'n < 0, so n ← −n = 8.'), { show: 'flow' }),
        OUT(2, `main
    x: int = 5
    if x % 2 == 0
        print(«"parzysta"|"even"»)
    print(«"koniec"|"end"»)`, [T('parzysta\nkoniec', 'even\nend'), T('parzysta', 'even'), T('nieparzysta\nkoniec', 'odd\nend')], T('5 mod 2 = 1, więc „parzysta” się nie wypisze, a „koniec” – zawsze.', '5 mod 2 = 1, so “even” is skipped and “end” is always printed.'), { show: 'flow' }),
        BUILD(1, T('Ułóż schemat: wczytaj a i b, wypisz większą liczbę.', 'Build the flowchart: read a and b, print the larger one.'), `main
    a: int = read_int()
    b: int = read_int()
    if a > b
        print(a)
    else
        print(b)`, ['7\n12\n', '20\n3\n', '5\n5\n'], T('Romb a > b: TAK → wypisz a, NIE → wypisz b.', 'Diamond a > b: YES → print a, NO → print b.')),
        BUILD(2, T('Ułóż schemat wartości bezwzględnej: jeśli n < 0, zmień znak; wypisz n.', 'Build the absolute value flowchart: if n < 0, flip the sign; print n.'), `main
    n: int = read_int()
    if n < 0
        n = -n
    print(n)`, ['-8\n', '5\n', '0\n'], T('Gałąź NIE prowadzi od razu do „wypisz n”.', 'The NO branch goes straight to “print n”.')),
        FBLANK(2, T('Jaki warunek trzeba wpisać w romb, żeby schemat wypisywał „parzysta” dla liczb parzystych?', 'Which condition goes into the diamond so that “even” is printed for even numbers?'), `main
    n: int = read_int()
    if __{n % 2 == 0}__
        print(«"parzysta"|"even"»)
    else
        print(«"nieparzysta"|"odd"»)`, ['n % 2 == 1', 'n / 2 == 0', 'n % 2 != 0'], T('Liczba jest parzysta, gdy reszta z dzielenia przez 2 to 0.', 'A number is even when the remainder of division by 2 is 0.'), { stdins: ['4\n', '7\n', '0\n'] }),
        FN(1, T('Napisz funkcję <code>maks2</code> – większa z dwóch liczb.', 'Write <code>maks2</code> – the larger of two numbers.'), `func maks2(a: int, b: int) -> int
    if a > b
        return a
    return b`, 'maks2', [[7, 12], [20, 3], [5, 5], [-1, -9]]),
        FN(1, T('Napisz funkcję <code>modul</code> – wartość bezwzględna.', 'Write <code>modul</code> – the absolute value.'), `func modul(n: int) -> int
    if n < 0
        return -n
    return n`, 'modul', [[-8], [5], [0], [-1]]),
        FN(1, T('Napisz funkcję <code>czy_parzysta</code>.', 'Write <code>czy_parzysta</code>.'), `func czy_parzysta(n: int) -> bool
    return n % 2 == 0`, 'czy_parzysta', [[4], [7], [0], [100]]),
        PROG(2, T('Wczytaj liczbę i wypisz <code>dodatnia</code>, <code>ujemna</code> albo <code>zero</code>.', 'Read a number and print <code>positive</code>, <code>negative</code> or <code>zero</code>.'), `main
    n: int = read_int()
    ~if n > 0
        ~print(«"dodatnia"|"positive"»)
    ~elif n < 0
        ~print(«"ujemna"|"negative"»)
    ~else
        ~print(«"zero"|"zero"»)`, ['5\n', '-3\n', '0\n']),
        BUG(2, `main
    a: int = read_int()
    b: int = read_int()
    if a > b
        print(a)
    else
        print(b)`, 'if a > b', 'if a < b', T('Szukamy większej liczby – warunek ma być a > b.', 'We want the larger number – the condition must be a > b.'), { stdin: '7\n12\n' }),
      ],
    }),
    LES('sr-zlozone', T('Warunki złożone: max z 3, rok przestępny, trójkąt', 'Compound conditions: max of 3, leap year, triangle'), {
      theory: T(`<p>Warunki łączymy spójnikami logicznymi:</p>
${TABLE(['Spójnik', 'Pseudokod', 'C++ / C# / Java', 'Python', 'Prawdziwy, gdy…'], [['koniunkcja', 'i', '&&', 'and', 'oba warunki są prawdziwe'], ['alternatywa', 'lub', '||', 'or', 'co najmniej jeden jest prawdziwy'], ['negacja', 'nie', '!', 'not', 'warunek jest fałszywy']])}
<p>Przykład: rok jest <b>przestępny</b>, gdy dzieli się przez 4 i nie dzieli przez 100, albo dzieli się przez 400. Można to zapisać jednym warunkiem złożonym albo kilkoma rombami jeden po drugim (<b>zagnieżdżenie</b>):</p>
${REPR(PRZEST, { fn: 'przestepny' })}
<p>Największa z trzech liczb – „kandydat” m i dwa porównania:</p>
${REPR(MAX3, { fn: 'maks3' })}
${TIP('Trójkąt o bokach a, b, c istnieje, gdy każdy bok jest krótszy od sumy dwóch pozostałych: a + b > c i a + c > b i b + c > a.')}`,
      `<p>Conditions are joined with logical connectives:</p>
${TABLE(['Connective', 'Pseudocode', 'C++ / C# / Java', 'Python', 'True when…'], [['conjunction', 'and', '&&', 'and', 'both conditions are true'], ['disjunction', 'or', '||', 'or', 'at least one is true'], ['negation', 'not', '!', 'not', 'the condition is false']])}
<p>Example: a year is a <b>leap year</b> when it divides by 4 and not by 100, or divides by 400. It can be written as one compound condition or as several diamonds one after another (<b>nesting</b>):</p>
${REPR(PRZEST, { fn: 'przestepny' })}
<p>The largest of three numbers – a “candidate” m and two comparisons:</p>
${REPR(MAX3, { fn: 'maks3' })}
${TIP('A triangle with sides a, b, c exists when each side is shorter than the sum of the other two: a + b > c and a + c > b and b + c > a.')}`),
      ex: [
        EX(PRZEST + `

main
    print(przestepny(1900))
    print(przestepny(2024))`.replace(/print\(przestepny\((\d+)\)\)/g, 'if przestepny($1)\n        print($1, "+")\n    else\n        print($1, "-")'), { fn: 'przestepny', tab: 'flow', cap: T('Rok 1900 dzieli się przez 100, ale nie przez 400 – nie jest przestępny. 2024 – jest.', '1900 divides by 100 but not by 400 – not a leap year. 2024 is.') }),
        EX(MAX3 + `

main
    print(maks3(4, 9, 6))`, { fn: 'maks3', tab: 'flow', cap: T('Kandydat m zaczyna od a i podmienia się, gdy znajdzie większą liczbę.', 'The candidate m starts as a and is replaced when a larger number shows up.') }),
      ],
      tasks: [
        QZ(1, T('Kiedy warunek <code>a > 0 i b > 0</code> jest prawdziwy?', 'When is <code>a > 0 and b > 0</code> true?'), [T('gdy obie liczby są dodatnie', 'when both numbers are positive'), T('gdy choć jedna jest dodatnia', 'when at least one is positive'), T('gdy obie są ujemne', 'when both are negative'), T('zawsze', 'always')], T('Koniunkcja („i”) wymaga obu warunków.', 'Conjunction (“and”) needs both.')),
        QZ(2, T('Jak w C#, Javie i C++ zapisuje się „lub”?', 'How is “or” written in C#, Java and C++?'), ['||', '&&', 'or', '|'], T('|| to alternatywa logiczna.', '|| is the logical or.')),
        QZ(2, T('Który rok jest przestępny?', 'Which year is a leap year?'), ['2000', '1900', '2100', '2023'], T('2000 dzieli się przez 400.', '2000 divides by 400.')),
        VAL(1, MAX3, ['maks3', 4, 9, 6], ['4', '6', '19'], T('Największa z 4, 9, 6 to 9.', 'The largest of 4, 9, 6 is 9.'), { show: 'flow' }),
        VAL(2, PRZEST, ['przestepny', 1900], ['true'], T('1900 mod 100 = 0, ale 1900 mod 400 ≠ 0 – rok zwykły.', '1900 mod 100 = 0 but 1900 mod 400 ≠ 0 – a common year.'), { show: 'flow' }),
        OUT(2, `main
    a: int = 3
    b: int = 4
    c: int = 8
    if a + b > c and a + c > b and b + c > a
        print(«"jest"|"yes"»)
    else
        print(«"nie ma"|"no"»)`, [T('jest', 'yes'), T('jest\nnie ma', 'yes\nno'), '3 4 8'], T('3 + 4 = 7 nie jest większe od 8 – trójkąta nie ma.', '3 + 4 = 7 is not greater than 8 – no triangle.'), { show: 'pseudo' }),
        MATCH(2, T('Który schemat odpowiada temu pseudokodowi?', 'Which flowchart matches this pseudocode?'), MAX3, [`func maks3(a: int, b: int, c: int) -> int
    m: int = a
    if b > m
        m = b
    if c < m
        m = c
    return m`, `func maks3(a: int, b: int, c: int) -> int
    m: int = a
    if b > m
        m = b
    return m`], 'pseudo', 'flow', T('Dwa porównania z kandydatem m, oba typu „większe”.', 'Two comparisons with the candidate m, both “greater”.'), { fn: 'maks3', sameOk: true }),
        FN(1, T('Napisz funkcję <code>maks3</code> – największa z trzech liczb.', 'Write <code>maks3</code> – the largest of three numbers.'), MAX3, 'maks3', [[4, 9, 6], [1, 2, 3], [3, 2, 1], [5, 5, 5], [-1, -7, -3]]),
        FN(2, T('Napisz funkcję <code>przestepny</code>.', 'Write <code>przestepny</code>.'), PRZEST, 'przestepny', [[2024], [1900], [2000], [2023], [2100]]),
        FN(2, T('Napisz funkcję <code>trojkat</code>: czy z boków a, b, c da się zbudować trójkąt?', 'Write <code>trojkat</code>: can a triangle be built from sides a, b, c?'), `func trojkat(a: int, b: int, c: int) -> bool
    return a + b > c and a + c > b and b + c > a`, 'trojkat', [[3, 4, 5], [3, 4, 8], [1, 1, 1], [2, 2, 4], [10, 3, 8]]),
        FN(3, T('Napisz funkcję <code>mini3</code> – najmniejsza z trzech liczb.', 'Write <code>mini3</code> – the smallest of three numbers.'), `func mini3(a: int, b: int, c: int) -> int
    m: int = a
    if b < m
        m = b
    if c < m
        m = c
    return m`, 'mini3', [[4, 9, 6], [3, 2, 1], [5, 5, 5], [-1, -7, -3]]),
        FN(3, T('Napisz funkcję <code>srodkowa</code> – środkowa (mediana) z trzech różnych liczb.', 'Write <code>srodkowa</code> – the middle (median) of three different numbers.'), `func srodkowa(a: int, b: int, c: int) -> int
    if (a < b and b < c) or (c < b and b < a)
        return b
    if (b < a and a < c) or (c < a and a < b)
        return a
    return c`, 'srodkowa', [[1, 2, 3], [3, 1, 2], [2, 3, 1], [9, -4, 0], [10, 30, 20]]),
        FILL(3, T('Uzupełnij warunek roku przestępnego jednym wyrażeniem.', 'Fill in the leap year condition as one expression.'), `func przestepny(r: int) -> bool
    return (r % 4 == 0 and __{r % 100 != 0}__) or __{r % 400 == 0}__

main
    if przestepny(2024)
        print("2024 +")
    if przestepny(1900)
        print("1900 +")`, T('Podzielny przez 4 i nie przez 100, albo podzielny przez 400.', 'Divisible by 4 and not by 100, or divisible by 400.')),
        BUG(3, MAX3 + `

main
    print(maks3(4, 2, 3))`, 'if c > m', 'if c > b', T('Trzecią liczbę porównujemy z dotychczasowym maksimum m, a nie z b.', 'The third number is compared with the current maximum m, not with b.')),
      ],
    }),
    LES('sr-wybor', T('Wybór wielokrotny: oceny, kalkulator, delta', 'Multiple choice: grades, calculator, discriminant'), {
      theory: T(`<p>Gdy możliwości jest więcej niż dwie, łączymy romby w <b>łańcuch</b>: „jeżeli … w przeciwnym razie jeżeli … w przeciwnym razie”. Sprawdzamy warunki po kolei – wykonuje się <b>pierwsza</b> gałąź z prawdziwym warunkiem.</p>
<p>Przykład: cena biletu zależna od wieku (do 4 lat – 0 zł, do 18 – 5 zł, od 65 – 4 zł, pozostali – 10 zł).</p>
${REPR(`func cena_biletu(wiek: int) -> int
    if wiek < 4
        return 0
    elif wiek < 18
        return 5
    elif wiek >= 65
        return 4
    else
        return 10`, { fn: 'cena_biletu' })}
<p>Kolejność rombów ma znaczenie: dla wieku 2 lata warunek „wiek &lt; 18” też jest prawdziwy, ale nie dojdzie do sprawdzenia – wcześniej zadziała „wiek &lt; 4”.</p>
${EXAM('przy przedziałach (oceny, cenniki, progi podatkowe) sprawdzaj granice: co się stanie dla wartości dokładnie równej progowi?')}`,
      `<p>When there are more than two options we chain diamonds: “if … else if … else”. Conditions are checked in order – the <b>first</b> branch with a true condition runs.</p>
<p>Example: the ticket price depends on age (under 4 – 0, under 18 – 5, 65 and over – 4, others – 10).</p>
${REPR(`func cena_biletu(wiek: int) -> int
    if wiek < 4
        return 0
    elif wiek < 18
        return 5
    elif wiek >= 65
        return 4
    else
        return 10`, { fn: 'cena_biletu' })}
<p>The order matters: for age 2 the condition “age &lt; 18” is also true, but it is never checked – “age &lt; 4” fires first.</p>
${EXAM('with ranges (grades, price lists, tax brackets) check the boundaries: what happens for a value exactly equal to the threshold?')}`),
      ex: [
        EX(`func cena_biletu(wiek: int) -> int
    if wiek < 4
        return 0
    elif wiek < 18
        return 5
    elif wiek >= 65
        return 4
    else
        return 10

main
    print(cena_biletu(70))`, { fn: 'cena_biletu', tab: 'flow', cap: T('Kapi sprzedaje bilet seniorowi (70 lat) – zobacz, przez ile rombów trzeba przejść.', 'Kapi sells a ticket to a senior (70) – see how many diamonds it takes.') }),
      ],
      tasks: [
        QZ(1, T('W łańcuchu „jeżeli … w przeciwnym razie jeżeli …” wykonuje się…', 'In an “if … else if …” chain, the branch executed is…'), [T('pierwsza gałąź z prawdziwym warunkiem', 'the first branch with a true condition'), T('wszystkie gałęzie z prawdziwym warunkiem', 'every branch with a true condition'), T('ostatnia gałąź', 'the last branch'), T('losowa gałąź', 'a random branch')], T('Po znalezieniu prawdziwego warunku pozostałe są pomijane.', 'After a true condition the rest are skipped.')),
        VAL(1, `func cena_biletu(wiek: int) -> int
    if wiek < 4
        return 0
    elif wiek < 18
        return 5
    elif wiek >= 65
        return 4
    else
        return 10`, ['cena_biletu', 18], ['5', '0', '4'], T('18 nie jest < 18, nie jest ≥ 65 – bilet normalny 10.', '18 is not < 18 nor ≥ 65 – the full fare 10.'), { show: 'flow' }),
        VAL(2, `func ocena(p: int) -> int
    if p >= 90
        return 5
    elif p >= 75
        return 4
    elif p >= 50
        return 3
    elif p >= 30
        return 2
    return 1`, ['ocena', 75], ['3', '5', '2'], T('75 ≥ 75 – ocena 4 (granica należy do wyższego przedziału).', '75 ≥ 75 – grade 4 (the boundary belongs to the higher range).'), { show: 'pseudo' }),
        OUT(2, `main
    t: int = 17
    if t > 20
        print(«"ciepło"|"warm"»)
    elif t > 10
        print(«"umiarkowanie"|"mild"»)
    elif t > 15
        print(«"chłodno"|"cool"»)
    else
        print(«"zimno"|"cold"»)`, [T('chłodno', 'cool'), T('umiarkowanie\nchłodno', 'mild\ncool'), T('zimno', 'cold')], T('17 > 10 – pierwsza prawdziwa gałąź to „umiarkowanie”; gałąź „> 15” nawet nie jest sprawdzana.', '17 > 10 – the first true branch is “mild”; “> 15” is never checked.'), { show: 'flow' }),
        BUILD(3, T('Ułóż schemat: wczytaj liczbę i wypisz <code>1</code> dla dodatniej, <code>-1</code> dla ujemnej, <code>0</code> dla zera.', 'Build the flowchart: read a number and print <code>1</code> for positive, <code>-1</code> for negative, <code>0</code> for zero.'), `main
    n: int = read_int()
    if n > 0
        print(1)
    elif n < 0
        print(-1)
    else
        print(0)`, ['5\n', '-3\n', '0\n'], T('Dwa romby: n > 0, a w gałęzi NIE – n < 0.', 'Two diamonds: n > 0 and, on NO, n < 0.')),
        FN(1, T('Napisz funkcję <code>cena_biletu</code> według cennika z teorii.', 'Write <code>cena_biletu</code> using the price list from the theory.'), `func cena_biletu(wiek: int) -> int
    if wiek < 4
        return 0
    elif wiek < 18
        return 5
    elif wiek >= 65
        return 4
    else
        return 10`, 'cena_biletu', [[2], [4], [17], [18], [40], [65], [90]]),
        FN(2, T('Napisz funkcję <code>ocena</code>: ≥ 90 pkt → 5, ≥ 75 → 4, ≥ 50 → 3, ≥ 30 → 2, mniej → 1.', 'Write <code>ocena</code>: ≥ 90 points → 5, ≥ 75 → 4, ≥ 50 → 3, ≥ 30 → 2, less → 1.'), `func ocena(p: int) -> int
    if p >= 90
        return 5
    elif p >= 75
        return 4
    elif p >= 50
        return 3
    elif p >= 30
        return 2
    return 1`, 'ocena', [[100], [90], [89], [75], [50], [49], [30], [0]]),
        FN(2, T('Napisz funkcję <code>kalkulator</code>: działanie <code>op</code> to znak <code>+ - * /</code> (dzielenie całkowite); dla innego znaku zwróć 0.', 'Write <code>kalkulator</code>: <code>op</code> is one of <code>+ - * /</code> (integer division); for any other character return 0.'), `func kalkulator(a: int, op: char, b: int) -> int
    if op == '+'
        return a + b
    elif op == '-'
        return a - b
    elif op == '*'
        return a * b
    elif op == '/'
        return a / b
    return 0`, 'kalkulator', [[7, '+', 3], [7, '-', 3], [7, '*', 3], [7, '/', 3], [7, '%', 3]]),
        FN(3, T('Napisz funkcję <code>liczba_pierwiastkow</code> równania ax² + bx + c = 0 (a ≠ 0): 2, 1 albo 0 – zależnie od delty.', 'Write <code>liczba_pierwiastkow</code> of ax² + bx + c = 0 (a ≠ 0): 2, 1 or 0 – depending on the discriminant.'), `func liczba_pierwiastkow(a: int, b: int, c: int) -> int
    d: int = b * b - 4 * a * c
    if d > 0
        return 2
    elif d == 0
        return 1
    return 0`, 'liczba_pierwiastkow', [[1, -3, 2], [1, 2, 1], [1, 0, 1], [2, 5, -3]]),
        FN(3, T('Napisz funkcję <code>rodzaj_trojkata</code>: 3 – równoboczny, 2 – równoramienny, 1 – różnoboczny (boki tworzą trójkąt).', 'Write <code>rodzaj_trojkata</code>: 3 – equilateral, 2 – isosceles, 1 – scalene (the sides form a triangle).'), `func rodzaj_trojkata(a: int, b: int, c: int) -> int
    if a == b and b == c
        return 3
    elif a == b or b == c or a == c
        return 2
    return 1`, 'rodzaj_trojkata', [[3, 3, 3], [3, 3, 5], [5, 3, 3], [3, 5, 3], [3, 4, 5]]),
        FN(3, T('Napisz funkcję <code>parking</code>: opłata za <code>h</code> godzin – pierwsza godzina 5 zł, każda następna 3 zł, maksymalnie 30 zł; 0 h → 0 zł.', 'Write <code>parking</code>: the fee for <code>h</code> hours – the first hour 5, each next 3, at most 30; 0 h → 0.'), `func parking(h: int) -> int
    if h == 0
        return 0
    k: int = 5 + (h - 1) * 3
    if k > 30
        k = 30
    return k`, 'parking', [[0], [1], [2], [5], [9], [10], [24]]),
        PROG(3, T('Wczytaj numer dnia tygodnia (1–7) i wypisz <code>roboczy</code> albo <code>weekend</code>; dla innej liczby – <code>błąd</code>.', 'Read a weekday number (1–7) and print <code>workday</code> or <code>weekend</code>; for any other number – <code>error</code>.'), `main
    d: int = read_int()
    ~if d >= 1 and d <= 5
        ~print(«"roboczy"|"workday"»)
    ~elif d == 6 or d == 7
        ~print("weekend")
    ~else
        ~print(«"błąd"|"error"»)`, ['1\n', '5\n', '6\n', '7\n', '0\n', '9\n']),
        FILL(2, T('Uzupełnij progi cennika tak, by bilet ulgowy (5 zł) był dla wieku 4–17.', 'Fill in the thresholds so the reduced ticket (5) is for ages 4–17.'), `func cena_biletu(wiek: int) -> int
    if wiek < __{4}__
        return 0
    elif wiek < __{18}__
        return 5
    return 10

main
    print(cena_biletu(3), cena_biletu(4), cena_biletu(17), cena_biletu(18))`, T('„wiek < 4” – darmowy, potem „wiek < 18” – ulgowy.', '“age < 4” – free, then “age < 18” – reduced.')),
        BUG(3, `func ocena(p: int) -> int
    if p >= 90
        return 5
    elif p >= 75
        return 4
    elif p >= 50
        return 3
    return 2

main
    print(ocena(60))`, 'elif p >= 75', 'elif p >= 50', T('Próg oceny 4 to 75 pkt. Z błędem 60 pkt daje 4 zamiast 3, a gałąź z oceną 3 nigdy się nie wykona.', 'The threshold for grade 4 is 75. With the bug 60 points give 4 instead of 3 and the grade-3 branch never runs.')),
      ],
    }),
  ],
});
