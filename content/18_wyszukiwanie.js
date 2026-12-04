// Dział 18: Wyszukiwanie i struktury danych
const LINIOWE = `func liniowe(t: int[], x: int) -> int
    for i from 0 to len(t) - 1
        if t[i] == x
            return i
    return -1`;
const WARTOWNIK = `func wartownik(t: int[], n: int, x: int) -> int
    t[n] = x
    i: int = 0
    while t[i] != x
        i += 1
    if i < n
        return i
    return -1`;
const BINARNE = `func binarne(t: int[], x: int) -> int
    lewy: int = 0
    prawy: int = len(t) - 1
    while lewy <= prawy
        s: int = (lewy + prawy) / 2
        if t[s] == x
            return s
        if t[s] < x
            lewy = s + 1
        else
            prawy = s - 1
    return -1`;
const INTERP = `func interpolacyjne(t: int[], x: int) -> int
    lewy: int = 0
    prawy: int = len(t) - 1
    while lewy <= prawy and x >= t[lewy] and x <= t[prawy]
        if t[prawy] == t[lewy]
            if t[lewy] == x
                return lewy
            return -1
        s: int = lewy + (x - t[lewy]) * (prawy - lewy) / (t[prawy] - t[lewy])
        if t[s] == x
            return s
        if t[s] < x
            lewy = s + 1
        else
            prawy = s - 1
    return -1`;
const LIDER = `func lider(t: int[]) -> int
    kand: int = t[0]
    ile: int = 0
    for i from 0 to len(t) - 1
        if ile == 0
            kand = t[i]
            ile = 1
        elif t[i] == kand
            ile += 1
        else
            ile -= 1
    k: int = 0
    for i from 0 to len(t) - 1
        if t[i] == kand
            k += 1
    if 2 * k > len(t)
        return kand
    return -1`;
const NAWIASY = `func nawiasy(s: string) -> bool
    stos: char[] = new char[len(s)]
    szczyt: int = 0
    for i from 0 to len(s) - 1
        c: char = s[i]
        if c == '(' or c == '['
            stos[szczyt] = c
            szczyt += 1
        elif c == ')' or c == ']'
            if szczyt == 0
                return false
            szczyt -= 1
            if (c == ')' and stos[szczyt] != '(') or (c == ']' and stos[szczyt] != '[')
                return false
    return szczyt == 0`;
const ONP = `func onp(s: string) -> int
    stos: int[] = new int[len(s)]
    szczyt: int = 0
    for i from 0 to len(s) - 1
        c: char = s[i]
        if is_digit(c)
            stos[szczyt] = ord(c) - ord('0')
            szczyt += 1
        else
            b: int = stos[szczyt - 1]
            a: int = stos[szczyt - 2]
            szczyt -= 2
            w: int = 0
            if c == '+'
                w = a + b
            elif c == '-'
                w = a - b
            elif c == '*'
                w = a * b
            else
                w = a / b
            stos[szczyt] = w
            szczyt += 1
    return stos[0]`;
const BFS = `func bfs(g: int[][], s: int) -> int[]
    n: int = len(g)
    odl: int[] = new int[n]
    for i from 0 to n - 1
        odl[i] = -1
    kolejka: int[] = new int[n]
    glowa: int = 0
    ogon: int = 0
    kolejka[ogon] = s
    ogon += 1
    odl[s] = 0
    while glowa < ogon
        v: int = kolejka[glowa]
        glowa += 1
        for u from 0 to n - 1
            if g[v][u] == 1 and odl[u] == -1
                odl[u] = odl[v] + 1
                kolejka[ogon] = u
                ogon += 1
    return odl`;
const DIJKSTRA = `func dijkstra(g: int[][], s: int) -> int[]
    n: int = len(g)
    d: int[] = new int[n]
    gotowy: bool[] = new bool[n]
    for i from 0 to n - 1
        d[i] = 1000000
    d[s] = 0
    for k from 1 to n
        v: int = -1
        for i from 0 to n - 1
            if not gotowy[i] and (v == -1 or d[i] < d[v])
                v = i
        gotowy[v] = true
        for u from 0 to n - 1
            if g[v][u] > 0 and d[v] + g[v][u] < d[u]
                d[u] = d[v] + g[v][u]
    return d`;
const PRIM = `func prim(g: int[][]) -> int
    n: int = len(g)
    w: int[] = new int[n]
    drzewo: bool[] = new bool[n]
    for i from 0 to n - 1
        w[i] = 1000000
    w[0] = 0
    suma_wag: int = 0
    for k from 1 to n
        v: int = -1
        for i from 0 to n - 1
            if not drzewo[i] and (v == -1 or w[i] < w[v])
                v = i
        drzewo[v] = true
        suma_wag += w[v]
        for u from 0 to n - 1
            if g[v][u] > 0 and not drzewo[u] and g[v][u] < w[u]
                w[u] = g[v][u]
    return suma_wag`;
const BST = `func wstaw(k: int[], l: int[], p: int[], n: int, x: int)
    k[n] = x
    l[n] = -1
    p[n] = -1
    if n == 0
        return
    v: int = 0
    while true
        if x < k[v]
            if l[v] == -1
                l[v] = n
                return
            v = l[v]
        else
            if p[v] == -1
                p[v] = n
                return
            v = p[v]

func szukaj_bst(k: int[], l: int[], p: int[], x: int) -> bool
    v: int = 0
    while v != -1
        if k[v] == x
            return true
        if x < k[v]
            v = l[v]
        else
            v = p[v]
    return false`;
const GW = `[[0, 4, 1, 0, 0], [4, 0, 2, 5, 0], [1, 2, 0, 8, 10], [0, 5, 8, 0, 2], [0, 0, 10, 2, 0]]`;
const W5 = [[0, 4, 1, 0, 0], [4, 0, 2, 5, 0], [1, 2, 0, 8, 10], [0, 5, 8, 0, 2], [0, 0, 10, 2, 0]];
const W4 = [[0, 1, 4, 0], [1, 0, 2, 6], [4, 2, 0, 3], [0, 6, 3, 0]];
const W3 = [[0, 7, 0], [7, 0, 1], [0, 1, 0]];
const G6 = [[0, 1, 1, 0, 0, 0], [1, 0, 0, 1, 0, 0], [1, 0, 0, 1, 1, 0], [0, 1, 1, 0, 0, 1], [0, 0, 1, 0, 0, 1], [0, 0, 0, 1, 1, 0]];
const GROZ = [[0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]];
const POS = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
CH({
  id: 'szukaj', icon: { neutral: '🔎', bilety: '🔎', odkrywca: '🗺️', plywak: '🔎' },
  name: { neutral: T('Wyszukiwanie i struktury danych', 'Searching and data structures'), bilety: T('Gdzie jest mój bilet? Wyszukiwanie', 'Where is my ticket? Searching'), odkrywca: T('Szlaki i mapy: wyszukiwanie i grafy', 'Trails and maps: searching and graphs'), plywak: T('Tory i sztafety: wyszukiwanie i struktury', 'Lanes and relays: searching and structures') },
  topic: T('wyszukiwanie liniowe, z wartownikiem, binarne, interpolacyjne; min i max, lider, operacje na tablicach; stos (nawiasy, ONP), kolejka; grafy: BFS, DFS, Dijkstra, minimalne drzewo rozpinające (Prim, Kruskal); drzewo BST', 'linear search, with a sentinel, binary, interpolation; min and max, the leader, array operations; the stack (brackets, RPN), the queue; graphs: BFS, DFS, Dijkstra, minimum spanning tree (Prim, Kruskal); the BST'),
  lessons: [
    LES('wy-tablice', T('Wyszukiwanie liniowe, z wartownikiem, binarne, interpolacyjne', 'Linear, sentinel, binary, interpolation search'), {
      theory: T(`<p><b>Wyszukiwanie liniowe</b> sprawdza elementy po kolei – działa dla każdej tablicy, O(n).</p>
${REPR(LINIOWE, { fn: 'liniowe' })}
<p><b>Wartownik</b>: na końcu tablicy (w dodatkowej komórce) wstawiamy szukaną liczbę. Pętla na pewno ją znajdzie, więc nie trzeba w każdym kroku sprawdzać, czy nie wyszliśmy poza tablicę – jedno porównanie mniej na krok.</p>
${REPR(WARTOWNIK, { fn: 'wartownik' })}
<p><b>Wyszukiwanie binarne</b> (połówkowe) w posortowanej tablicy – O(log n). <b>Interpolacyjne</b> zgaduje pozycję proporcjonalnie do wartości (jak szukanie hasła w słowniku): dla równomiernie rozłożonych danych średnio O(log log n).</p>
${REPR(BINARNE, { fn: 'binarne' })}
${TABLE(['Metoda', 'Wymaga', 'Złożoność'], [['liniowe', '–', 'O(n)'], ['z wartownikiem', 'wolnej komórki', 'O(n), mniej porównań'], ['binarne', 'posortowania', 'O(log n)'], ['interpolacyjne', 'posortowania, równomiernych danych', 'średnio O(log log n)']])}`,
      `<p><b>Linear search</b> checks elements one by one – works for any array, O(n).</p>
${REPR(LINIOWE, { fn: 'liniowe' })}
<p><b>A sentinel</b>: put the searched number at the end of the array (in an extra cell). The loop will surely find it, so there is no need to check the array bounds at each step – one comparison less per step.</p>
${REPR(WARTOWNIK, { fn: 'wartownik' })}
<p><b>Binary search</b> in a sorted array – O(log n). <b>Interpolation search</b> guesses the position proportionally to the value (like looking a word up in a dictionary): for evenly spread data on average O(log log n).</p>
${REPR(BINARNE, { fn: 'binarne' })}
${TABLE(['Method', 'Needs', 'Complexity'], [['linear', '–', 'O(n)'], ['with a sentinel', 'a free cell', 'O(n), fewer comparisons'], ['binary', 'sorted data', 'O(log n)'], ['interpolation', 'sorted, evenly spread data', 'on average O(log log n)']])}`),
      ex: [
        EX(BINARNE + `

main
    t: int[] = [${POS.join(', ')}]
    print(binarne(t, 72))`, { fn: 'binarne', viz: { bars: ['t'], ptr: ['lewy', 's', 'prawy'] }, cap: T('Każdy krok odrzuca połowę przedziału.', 'Every step discards half of the range.') }),
        EX(INTERP + `

main
    t: int[] = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
    print(interpolacyjne(t, 70))`, { fn: 'interpolacyjne', viz: { bars: ['t'], ptr: ['lewy', 's', 'prawy'] }, cap: T('Dla równomiernych danych interpolacja trafia od razu.', 'For evenly spread data interpolation hits at once.') }),
        EX(WARTOWNIK + `

main
    t: int[] = [7, 3, 9, 1, 0]
    print(wartownik(t, 4, 5))`, { fn: 'wartownik', viz: { bars: ['t'], ptr: ['i', 'n'] }, cap: T('Szukamy 5 – znajdziemy tylko wartownika na pozycji n, więc wynik −1.', 'Searching for 5 – only the sentinel at position n is found, so −1.') }),
      ],
      tasks: [
        QZ(1, T('Które wyszukiwanie działa na NIEposortowanej tablicy?', 'Which search works on an UNsorted array?'), [T('liniowe', 'linear'), T('binarne', 'binary'), T('interpolacyjne', 'interpolation'), T('żadne', 'none')], T('Binarne i interpolacyjne wymagają posortowania.', 'Binary and interpolation need sorted data.')),
        QZ(2, T('Po co jest wartownik?', 'What is the sentinel for?'), [T('żeby pętla nie musiała sprawdzać końca tablicy', 'so the loop need not check the array end'), T('żeby posortować tablicę', 'to sort the array'), T('żeby znaleźć maksimum', 'to find the maximum'), T('żeby szukać binarnie', 'to search in binary')], T('Szukana wartość na pewno zostanie znaleziona.', 'The value is certainly found.')),
        QZ(2, T('Ile najwyżej porównań ze środkiem wykona wyszukiwanie binarne w tablicy 1 000 000 elementów?', 'At most how many middle comparisons does binary search make in 1 000 000 elements?'), ['20', '1000', '500 000', '6'], T('2²⁰ ≈ 1 048 576.', '2²⁰ ≈ 1 048 576.')),
        VAL(1, LINIOWE, ['liniowe', [7, 3, 9, 3], 3], ['3', '-1', '2'], T('Pierwsze 3 jest na indeksie 1.', 'The first 3 is at index 1.')),
        VAL(2, BINARNE, ['binarne', POS, 91], ['10', '-1', '8'], T('91 to ostatni element – indeks 9.', '91 is the last element – index 9.'), { show: 'flow' }),
        FN(1, T('Napisz wyszukiwanie liniowe <code>liniowe</code>(t, x): indeks pierwszego x albo −1.', 'Write linear search <code>liniowe</code>(t, x): the index of the first x or −1.'), LINIOWE, 'liniowe', [[[7, 3, 9, 3], 3], [[7, 3, 9], 5], [[], 1], [[4], 4]]),
        FN(2, T('Napisz wyszukiwanie z wartownikiem <code>wartownik</code>(t, n, x) – tablica ma n elementów i jedną wolną komórkę na końcu.', 'Write sentinel search <code>wartownik</code>(t, n, x) – the array has n elements and one free cell at the end.'), WARTOWNIK, 'wartownik', [[[7, 3, 9, 1, 0], 4, 9], [[7, 3, 9, 1, 0], 4, 5], [[0], 0, 3], [[2, 2, 0], 2, 2]]),
        FN(2, T('Napisz iteracyjne wyszukiwanie binarne <code>binarne</code>(t, x).', 'Write iterative binary search <code>binarne</code>(t, x).'), BINARNE, 'binarne', [[POS, 72], [POS, 2], [POS, 91], [POS, 50], [[], 3]]),
        FN(3, T('Napisz wyszukiwanie interpolacyjne <code>interpolacyjne</code>(t, x).', 'Write interpolation search <code>interpolacyjne</code>(t, x).'), INTERP, 'interpolacyjne', [[[10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 70], [POS, 23], [POS, 24], [[5, 5, 5], 5], [[1, 2, 3], 9]]),
        FN(3, T('Napisz funkcję <code>pierwsze_wieksze</code>: indeks pierwszego elementu posortowanej tablicy większego od x (albo len(t)) – binarnie.', 'Write <code>pierwsze_wieksze</code>: the index of the first element of a sorted array greater than x (or len(t)) – in binary.'), `func pierwsze_wieksze(t: int[], x: int) -> int
    lewy: int = 0
    prawy: int = len(t)
    while lewy < prawy
        s: int = (lewy + prawy) / 2
        if t[s] <= x
            lewy = s + 1
        else
            prawy = s
    return lewy`, 'pierwsze_wieksze', [[[1, 3, 3, 5, 8], 3], [[1, 3, 3, 5, 8], 0], [[1, 3, 3, 5, 8], 8], [[], 4], [[2, 4, 6], 5]]),
        FN(2, T('Napisz funkcję <code>ile_krokow</code>: ile razy wyszukiwanie binarne sprawdzi środek, szukając x (także gdy go nie ma).', 'Write <code>ile_krokow</code>: how many times binary search checks the middle looking for x (also when absent).'), `func ile_krokow(t: int[], x: int) -> int
    lewy: int = 0
    prawy: int = len(t) - 1
    k: int = 0
    while lewy <= prawy
        s: int = (lewy + prawy) / 2
        k += 1
        if t[s] == x
            return k
        if t[s] < x
            lewy = s + 1
        else
            prawy = s - 1
    return k`, 'ile_krokow', [[POS, 16], [POS, 72], [POS, 2], [POS, 100], [[], 1]]),
        BUG(2, BINARNE + `

main
    t: int[] = [${POS.join(', ')}]
    print(binarne(t, 91))`, '    while lewy <= prawy', '    while lewy < prawy', T('Gdy lewy == prawy, został jeszcze jeden element do sprawdzenia.', 'When lewy == prawy one element is still left to check.')),
      ],
    }),
    LES('wy-operacje', T('Lider, min i max, odwracanie, duplikaty', 'The leader, min and max, reversing, duplicates'), {
      theory: T(`<p><b>Minimum i maksimum jednocześnie</b>: zwykłe dwa przejścia to ok. 2n porównań. Porównując elementy <b>parami</b> (mniejszy z pary z minimum, większy z maksimum) wystarczy ok. 1,5n porównań.</p>
<p><b>Lider</b> tablicy to wartość występująca w więcej niż połowie elementów. Algorytm Boyera–Moore’a (głosowania): trzymamy kandydata i licznik; równy element zwiększa licznik, różny zmniejsza, przy zerze nowy kandydat. Na końcu sprawdzamy, czy kandydat naprawdę jest liderem. O(n) i stała pamięć!</p>
${REPR(LIDER, { fn: 'lider', only: ['code', 'pseudo'] })}
<p>Inne typowe operacje: <b>odwracanie</b> tablicy (zamiana t[i] z t[n−1−i]), <b>przesunięcie cykliczne</b>, usuwanie <b>duplikatów</b> z posortowanej tablicy, <b>scalanie</b> posortowanych tablic.</p>`,
      `<p><b>Min and max at once</b>: two ordinary passes take about 2n comparisons. Comparing elements <b>in pairs</b> (the smaller of a pair with the minimum, the larger with the maximum) needs only about 1.5n.</p>
<p>The <b>leader</b> of an array is a value occurring in more than half of the elements. The Boyer–Moore (voting) algorithm: keep a candidate and a counter; an equal element increases the counter, a different one decreases it, at zero take a new candidate. Finally check that the candidate really is the leader. O(n) and constant memory!</p>
${REPR(LIDER, { fn: 'lider', only: ['code', 'pseudo'] })}
<p>Other typical operations: <b>reversing</b> an array (swap t[i] with t[n−1−i]), <b>cyclic shift</b>, removing <b>duplicates</b> from a sorted array, <b>merging</b> sorted arrays.</p>`),
      ex: [
        EX(LIDER + `

main
    t: int[] = [3, 1, 3, 2, 3, 3, 1]
    print(lider(t))`, { fn: 'lider', viz: { bars: ['t'], ptr: ['i'] }, cap: T('Kandydat 3 „przeżywa” głosowanie, a potem liczymy: 4 z 7 – lider.', 'The candidate 3 survives the vote, then we count: 4 of 7 – the leader.') }),
      ],
      tasks: [
        QZ(1, T('Co to jest lider tablicy?', 'What is the leader of an array?'), [T('wartość występująca w ponad połowie elementów', 'a value occurring in more than half of the elements'), T('największy element', 'the largest element'), T('pierwszy element', 'the first element'), T('mediana', 'the median')], T('Lider może nie istnieć.', 'A leader may not exist.')),
        QZ(2, T('Ile porównań wystarczy, by znaleźć jednocześnie min i max w tablicy 100 elementów metodą par?', 'How many comparisons find both min and max of 100 elements with the pairs method?'), [T('ok. 150', 'about 150'), T('ok. 200', 'about 200'), T('ok. 100', 'about 100'), T('ok. 50', 'about 50')], T('Na parę 3 porównania: 50 par · 3 ≈ 150.', '3 comparisons per pair: 50 pairs · 3 ≈ 150.')),
        QZ(3, T('Dlaczego po głosowaniu Boyera–Moore’a trzeba policzyć wystąpienia kandydata?', 'Why count the candidate after the Boyer–Moore vote?'), [T('bo lider może nie istnieć – kandydat to tylko „podejrzany”', 'because a leader may not exist – the candidate is just a “suspect”'), T('bo głosowanie zawsze się myli', 'because the vote is always wrong'), T('żeby posortować tablicę', 'to sort the array'), T('nie trzeba', 'it is not needed')], T('Dla [1, 2, 3] kandydatem będzie 3, ale lidera brak.', 'For [1, 2, 3] the candidate is 3 but there is no leader.')),
        VAL(2, LIDER, ['lider', [1, 2, 1, 2, 1]], ['2', '-1', '5'], T('1 występuje 3 razy z 5 – lider.', '1 occurs 3 times of 5 – the leader.')),
        FN(2, T('Napisz funkcję <code>lider</code>: lider tablicy albo −1 (algorytm głosowania + sprawdzenie).', 'Write <code>lider</code>: the leader or −1 (the voting algorithm + a check).'), LIDER, 'lider', [[[3, 1, 3, 2, 3, 3, 1]], [[1, 2, 3]], [[5]], [[1, 2, 1, 2]], [[2, 2, 1, 1, 2]]]),
        FN(1, T('Napisz funkcję <code>odwroc</code>(t): odwróć tablicę w miejscu i ją zwróć.', 'Write <code>odwroc</code>(t): reverse the array in place and return it.'), `func odwroc(t: int[]) -> int[]
    n: int = len(t)
    for i from 0 to n / 2 - 1
        tmp: int = t[i]
        t[i] = t[n - 1 - i]
        t[n - 1 - i] = tmp
    return t`, 'odwroc', [[[1, 2, 3, 4, 5]], [[1, 2]], [[7]], [[4, 3, 2, 1]]]),
        FN(2, T('Napisz funkcję <code>przesun</code>(t, k): nowa tablica przesunięta cyklicznie o k w prawo (0 ≤ k).', 'Write <code>przesun</code>(t, k): a new array cyclically shifted right by k (0 ≤ k).'), `func przesun(t: int[], k: int) -> int[]
    n: int = len(t)
    w: int[] = new int[n]
    for i from 0 to n - 1
        w[(i + k) % n] = t[i]
    return w`, 'przesun', [[[1, 2, 3, 4, 5], 2], [[1, 2, 3], 0], [[1, 2, 3], 4], [[9], 7]]),
        FN(2, T('Napisz funkcję <code>bez_duplikatow</code>: ile różnych wartości ma POSORTOWANA tablica.', 'Write <code>bez_duplikatow</code>: how many distinct values a SORTED array has.'), `func bez_duplikatow(t: int[]) -> int
    if len(t) == 0
        return 0
    k: int = 1
    for i from 1 to len(t) - 1
        if t[i] != t[i - 1]
            k += 1
    return k`, 'bez_duplikatow', [[[1, 1, 2, 3, 3, 3, 7]], [[5, 5, 5]], [[]], [[1, 2, 3]]]),
        FN(3, T('Napisz funkcję <code>min_max</code>: zwróć tablicę [min, max] metodą par (n ≥ 1).', 'Write <code>min_max</code>: return [min, max] using pairs (n ≥ 1).'), `func min_max(t: int[]) -> int[]
    n: int = len(t)
    mn: int = t[0]
    mx: int = t[0]
    i: int = n % 2
    if i == 0
        mn = 1000000000
        mx = -1000000000
    while i + 1 < n
        a: int = t[i]
        b: int = t[i + 1]
        if a > b
            tmp: int = a
            a = b
            b = tmp
        if a < mn
            mn = a
        if b > mx
            mx = b
        i += 2
    w: int[] = [mn, mx]
    return w`, 'min_max', [[[3, 8, 1, 9, 4]], [[5]], [[2, 7]], [[-3, -1, -7, -2]]]),
        FN(3, T('Napisz funkcję <code>czy_duplikat</code>: czy w NIEposortowanej tablicy liczb 0…999 któraś się powtarza (O(n), tablica znaczników).', 'Write <code>czy_duplikat</code>: does any value repeat in an UNsorted array of numbers 0…999 (O(n), a marker array).'), `func czy_duplikat(t: int[]) -> bool
    byl: bool[] = new bool[1000]
    for i from 0 to len(t) - 1
        if byl[t[i]]
            return true
        byl[t[i]] = true
    return false`, 'czy_duplikat', [[[3, 8, 1, 9, 4]], [[3, 8, 1, 3]], [[]], [[999, 0, 999]]]),
        FILL(2, T('Uzupełnij zmianę kandydata w algorytmie głosowania.', 'Complete changing the candidate in the voting algorithm.'), LIDER.replace('        if ile == 0\n            kand = t[i]', '        if __{ile == 0}__\n            kand = __{t[i]}__') + `

main
    t: int[] = [3, 1, 3, 2, 3, 3, 1]
    print(lider(t))`, T('Gdy licznik spadnie do zera, bieżący element zostaje nowym kandydatem.', 'When the counter drops to zero the current element becomes the new candidate.')),
        BUG(3, LIDER + `

main
    t: int[] = [1, 2, 3]
    print(lider(t))`, '    if 2 * k > len(t)', '    if k > 0', T('Kandydat jest liderem tylko, gdy występuje w ponad połowie elementów.', 'The candidate is the leader only if it occurs in more than half.')),
      ],
    }),
    LES('wy-stos', T('Stos i kolejka: nawiasy, ONP', 'The stack and the queue: brackets, RPN'), {
      theory: T(`<p><b>Stos</b> (LIFO – ostatni wszedł, pierwszy wyjdzie): operacje <i>push</i> (połóż na wierzch) i <i>pop</i> (zdejmij z wierzchu). W tablicy wystarczy indeks szczytu.</p>
<p>Zastosowanie: <b>sprawdzanie nawiasów</b> – otwierający kładziemy na stos, zamykający musi pasować do wierzchu stosu.</p>
${REPR(NAWIASY, { fn: 'nawiasy', only: ['code', 'pseudo'] })}
<p><b>Odwrotna notacja polska</b> (ONP): operator stoi <b>po</b> argumentach, np. <code>3 4 + 2 *</code> = (3 + 4) · 2. Nie potrzeba nawiasów! Liczby kładziemy na stos, operator zdejmuje dwie i kładzie wynik.</p>
${REPR(ONP, { fn: 'onp', only: ['code', 'pseudo'] })}
<p><b>Kolejka</b> (FIFO – pierwszy wszedł, pierwszy wyjdzie): dodajemy na <i>ogon</i>, zdejmujemy z <i>głowy</i> – jak kolejka do kasy. Używa jej m.in. przeszukiwanie wszerz (BFS).</p>`,
      `<p>A <b>stack</b> (LIFO – last in, first out): the operations <i>push</i> (put on top) and <i>pop</i> (take from the top). In an array a top index is enough.</p>
<p>Use: <b>checking brackets</b> – push an opening bracket, a closing one must match the top of the stack.</p>
${REPR(NAWIASY, { fn: 'nawiasy', only: ['code', 'pseudo'] })}
<p><b>Reverse Polish notation</b> (RPN): the operator comes <b>after</b> its arguments, e.g. <code>3 4 + 2 *</code> = (3 + 4) · 2. No brackets needed! Push numbers, an operator pops two and pushes the result.</p>
${REPR(ONP, { fn: 'onp', only: ['code', 'pseudo'] })}
<p>A <b>queue</b> (FIFO – first in, first out): add at the <i>tail</i>, remove from the <i>head</i> – like a ticket queue. Breadth-first search (BFS) uses it.</p>`),
      ex: [
        EX(NAWIASY + `

main
    if nawiasy("([()[]])")
        print("poprawne")
    else
        print("błędne")`, { fn: 'nawiasy', viz: { stack: { a: 'stos', top: 'szczyt' }, text: ['s'], ptr: ['i'] }, cap: T('Otwierające nawiasy rosną na stosie, zamykające zdejmują pasujący wierzch.', 'Opening brackets pile up, closing ones pop the matching top.') }),
        EX(ONP + `

main
    print(onp("34+2*"))`, { fn: 'onp', viz: { stack: { a: 'stos', top: 'szczyt' }, text: ['s'], ptr: ['i'] }, cap: T('3 4 + 2 * → 7 2 * → 14.', '3 4 + 2 * → 7 2 * → 14.') }),
      ],
      tasks: [
        QZ(1, T('Stos działa według zasady…', 'A stack works on the principle…'), ['LIFO', 'FIFO', T('losowo', 'random'), T('według wielkości', 'by size')], T('Ostatni położony jest zdejmowany pierwszy.', 'The last pushed is popped first.')),
        QZ(1, T('Kolejka działa według zasady…', 'A queue works on the principle…'), ['FIFO', 'LIFO', T('losowo', 'random'), T('według wielkości', 'by size')], T('Jak kolejka do kasy.', 'Like a ticket queue.')),
        QZ(2, T('Ile wynosi wyrażenie ONP „5 1 2 + 4 * + 3 −”?', 'What is the RPN expression “5 1 2 + 4 * + 3 −”?'), ['14', '12', '18', '17'], T('1 + 2 = 3, 3 · 4 = 12, 5 + 12 = 17, 17 − 3 = 14.', '1 + 2 = 3, 3 · 4 = 12, 5 + 12 = 17, 17 − 3 = 14.')),
        QZ(2, T('Jak zapisać (2 + 3) · (4 − 1) w ONP?', 'How is (2 + 3) · (4 − 1) written in RPN?'), ['2 3 + 4 1 − *', '2 + 3 * 4 − 1', '* + 2 3 − 4 1', '2 3 4 1 + − *'], T('Każde działanie po swoich argumentach.', 'Each operation after its arguments.')),
        VAL(2, ONP, ['onp', '93-2*'], ['3', '15', '7'], T('9 − 3 = 6, 6 · 2 = 12.', '9 − 3 = 6, 6 · 2 = 12.')),
        VAL(2, NAWIASY, ['nawiasy', '([)]'], ['true'], T('„)” nie pasuje do „[” na wierzchu.', '“)” does not match “[” on top.')),
        FN(2, T('Napisz funkcję <code>nawiasy</code>: czy nawiasy ( ) i [ ] w napisie są poprawnie sparowane (inne znaki pomijamy).', 'Write <code>nawiasy</code>: are ( ) and [ ] correctly paired (other characters ignored).'), NAWIASY, 'nawiasy', [['([()[]])'], ['([)]'], ['(('], [''], ['(a + b) * [c]'], ['())']]),
        FN(2, T('Napisz funkcję <code>glebokosc</code>: największe zagnieżdżenie nawiasów okrągłych w poprawnym napisie.', 'Write <code>glebokosc</code>: the deepest nesting of round brackets in a correct string.'), `func glebokosc(s: string) -> int
    g: int = 0
    mx: int = 0
    for i from 0 to len(s) - 1
        if s[i] == '('
            g += 1
            if g > mx
                mx = g
        elif s[i] == ')'
            g -= 1
    return mx`, 'glebokosc', [['(()(()))'], ['()()'], [''], ['((a))']]),
        FN(3, T('Napisz funkcję <code>onp</code>: wartość wyrażenia ONP z cyfr 0–9 i działań + − * / (dzielenie całkowite), bez spacji.', 'Write <code>onp</code>: the value of an RPN expression of digits 0–9 and + − * / (integer division), no spaces.'), ONP, 'onp', [['34+2*'], ['512+4*+3-'], ['93-2*'], ['7'], ['82/3-']]),
        FN(3, T('Napisz funkcję <code>odwroc_slowa</code>: odwróć kolejność słów oddzielonych pojedynczymi spacjami (użyj tablicy słów jak stosu).', 'Write <code>odwroc_slowa</code>: reverse the order of words separated by single spaces (use an array of words as a stack).'), `func odwroc_slowa(s: string) -> string
    stos: string[] = new string[len(s) + 1]
    szczyt: int = 0
    slowo: string = ""
    for i from 0 to len(s) - 1
        if s[i] == ' '
            stos[szczyt] = slowo
            szczyt += 1
            slowo = ""
        else
            slowo = slowo + s[i]
    stos[szczyt] = slowo
    szczyt += 1
    w: string = stos[szczyt - 1]
    for i from szczyt - 2 downto 0
        w = w + " " + stos[i]
    return w`, 'odwroc_slowa', [['Ala ma kota'], ['kapibara'], ['raz dwa trzy cztery']]),
        PROG(2, T('Symulacja kolejki do kasy: wczytaj n, potem n poleceń – liczba (osoba z tym numerem staje w kolejce) albo 0 (obsłuż pierwszą osobę: wypisz jej numer; gdy kolejka pusta – wypisz „pusto”).', 'A ticket-queue simulation: read n, then n commands – a number (that person joins the queue) or 0 (serve the first person: print their number; if empty – print “pusto”).'), `main
    n: int = read_int()
    kolejka: int[] = new int[n]
    glowa: int = 0
    ogon: int = 0
    for k from 1 to n
        x: int = read_int()
        if x != 0
            kolejka[ogon] = x
            ogon += 1
        elif glowa < ogon
            print(kolejka[glowa])
            glowa += 1
        else
            print("pusto")`, ['6\n5\n8\n0\n3\n0\n0\n', '3\n0\n1\n0\n', '4\n7\n7\n0\n0\n']),
        BUG(3, NAWIASY + `

main
    if nawiasy("((")
        print("poprawne")
    else
        print("błędne")`, '    return szczyt == 0', '    return true', T('Na końcu stos musi być pusty – inaczej został niezamknięty nawias.', 'At the end the stack must be empty – otherwise a bracket is unclosed.')),
      ],
    }),
    LES('wy-grafy', T('Grafy: BFS, Dijkstra, Prim, drzewo BST', 'Graphs: BFS, Dijkstra, Prim, BST'), {
      theory: T(`<p><b>Graf</b> to wierzchołki połączone krawędziami. Zapisujemy go <b>macierzą sąsiedztwa</b>: g[v][u] = 1 (albo waga krawędzi), 0 = brak krawędzi.</p>
<p><b>BFS</b> (przeszukiwanie wszerz) odwiedza wierzchołki warstwami: najpierw sąsiadów startu, potem ich sąsiadów… Używa <b>kolejki</b> i wyznacza najmniejszą liczbę krawędzi do każdego wierzchołka. <b>DFS</b> (w głąb) poznaliśmy przy rekurencji – używa stosu.</p>
${REPR(BFS, { fn: 'bfs', only: ['code', 'pseudo'] })}
<p><b>Algorytm Dijkstry</b>: najkrótsze drogi z wierzchołka s w grafie o <b>nieujemnych</b> wagach. Za każdym razem bierzemy nieprzetworzony wierzchołek o najmniejszej odległości i poprawiamy (<i>relaksujemy</i>) odległości jego sąsiadów. O(n²) w tej wersji.</p>
${REPR(DIJKSTRA, { fn: 'dijkstra', only: ['code', 'pseudo'] })}
<p><b>Minimalne drzewo rozpinające</b> łączy wszystkie wierzchołki krawędziami o najmniejszej łącznej wadze (np. najtańsza sieć kabli). <b>Prim</b>: rozbudowuj drzewo zawsze najtańszą krawędzią wychodzącą z drzewa. <b>Kruskal</b>: sortuj krawędzie od najlżejszej i dodawaj te, które nie tworzą cyklu.</p>
${REPR(PRIM, { fn: 'prim', only: ['code', 'pseudo'] })}
<p><b>Drzewo BST</b>: w lewym poddrzewie klucze mniejsze, w prawym większe lub równe. Wyszukiwanie i wstawianie schodzi od korzenia – średnio O(log n).</p>
${REPR(BST, { fn: 'szukaj_bst', only: ['code', 'pseudo'] })}`,
      `<p>A <b>graph</b> is vertices joined by edges. We store it as an <b>adjacency matrix</b>: g[v][u] = 1 (or the edge weight), 0 = no edge.</p>
<p><b>BFS</b> (breadth-first search) visits vertices in layers: first the start’s neighbours, then theirs… It uses a <b>queue</b> and finds the fewest edges to each vertex. <b>DFS</b> (depth-first) we met with recursion – it uses a stack.</p>
${REPR(BFS, { fn: 'bfs', only: ['code', 'pseudo'] })}
<p><b>Dijkstra’s algorithm</b>: shortest paths from s in a graph with <b>non-negative</b> weights. Each time take the unprocessed vertex with the smallest distance and improve (<i>relax</i>) its neighbours’ distances. O(n²) in this version.</p>
${REPR(DIJKSTRA, { fn: 'dijkstra', only: ['code', 'pseudo'] })}
<p>A <b>minimum spanning tree</b> joins all vertices with edges of the smallest total weight (e.g. the cheapest cable network). <b>Prim</b>: grow the tree always with the cheapest edge leaving it. <b>Kruskal</b>: sort edges from the lightest and add those that do not form a cycle.</p>
${REPR(PRIM, { fn: 'prim', only: ['code', 'pseudo'] })}
<p>A <b>BST</b>: keys in the left subtree are smaller, in the right greater or equal. Search and insertion go down from the root – on average O(log n).</p>
${REPR(BST, { fn: 'szukaj_bst', only: ['code', 'pseudo'] })}`),
      ex: [
        EX(BFS + `

main
    g: int[][] = [[0, 1, 1, 0, 0, 0], [1, 0, 0, 1, 0, 0], [1, 0, 0, 1, 1, 0], [0, 1, 1, 0, 0, 1], [0, 0, 1, 0, 0, 1], [0, 0, 0, 1, 1, 0]]
    odl: int[] = bfs(g, 0)
    for i from 0 to len(odl) - 1
        write(str(odl[i]) + " ")
    print()`, { fn: 'bfs', viz: { graph: { m: 'g', dist: 'odl', cur: 'v', weights: false }, queue: { a: 'kolejka', head: 'glowa', tail: 'ogon' } }, cap: T('Kolejka wypuszcza wierzchołki warstwami: A, potem B i C, potem D i E, na końcu F.', 'The queue releases vertices in layers: A, then B and C, then D and E, finally F.') }),
        EX(DIJKSTRA + `

main
    g: int[][] = ${GW}
    d: int[] = dijkstra(g, 0)
    for i from 0 to len(d) - 1
        write(str(d[i]) + " ")
    print()`, { fn: 'dijkstra', viz: { graph: { m: 'g', dist: 'd', vis: 'gotowy', cur: 'v' } }, cap: T('Pod wierzchołkami bieżące odległości; ∞ znaczy „jeszcze nieosiągnięty”.', 'Current distances under the vertices; ∞ means “not reached yet”.') }),
        EX(PRIM + `

main
    g: int[][] = ${GW}
    print(prim(g))`, { fn: 'prim', viz: { graph: { m: 'g', dist: 'w', vis: 'drzewo', cur: 'v' } }, cap: T('Drzewo rośnie najtańszymi krawędziami: A–C (1), C–B (2), B–D (5), D–E (2) = 10.', 'The tree grows by the cheapest edges: A–C (1), C–B (2), B–D (5), D–E (2) = 10.') }),
        EX(BST + `

main
    k: int[] = new int[6]
    l: int[] = new int[6]
    p: int[] = new int[6]
    x: int[] = [8, 3, 10, 1, 6, 14]
    for i from 0 to 5
        wstaw(k, l, p, i, x[i])
    if szukaj_bst(k, l, p, 6)
        print("jest")
    else
        print("brak")`, { fn: 'wstaw', viz: { tree: { key: 'k', left: 'l', right: 'p', cur: 'v' } }, cap: T('Wstawiamy 8, 3, 10, 1, 6, 14 – każdy nowy klucz schodzi w lewo lub w prawo.', 'Insert 8, 3, 10, 1, 6, 14 – each new key goes left or right.') }),
      ],
      tasks: [
        QZ(1, T('Jakiej struktury używa BFS?', 'Which structure does BFS use?'), [T('kolejki', 'a queue'), T('stosu', 'a stack'), T('drzewa BST', 'a BST'), T('kopca', 'a heap')], T('Wierzchołki przetwarzamy w kolejności odkrycia.', 'Vertices are processed in the order discovered.')),
        QZ(2, T('Dla jakich grafów algorytm Dijkstry daje poprawny wynik?', 'For which graphs does Dijkstra work correctly?'), [T('o nieujemnych wagach krawędzi', 'with non-negative edge weights'), T('o dowolnych wagach', 'with any weights'), T('tylko bez cykli', 'only acyclic ones'), T('tylko o wagach 1', 'only weights 1')], T('Ujemne wagi psują założenie, że przetworzona odległość jest ostateczna.', 'Negative weights break the assumption that a processed distance is final.')),
        QZ(2, T('Ile krawędzi ma drzewo rozpinające grafu o 10 wierzchołkach?', 'How many edges does a spanning tree of a 10-vertex graph have?'), ['9', '10', '45', '20'], T('Drzewo o n wierzchołkach ma n − 1 krawędzi.', 'A tree with n vertices has n − 1 edges.')),
        QZ(2, T('Którą metodę przejścia drzewa BST użyjesz, by wypisać klucze rosnąco?', 'Which BST traversal prints the keys in ascending order?'), ['in-order', 'pre-order', 'post-order', 'BFS'], T('Lewe (mniejsze), węzeł, prawe (większe).', 'Left (smaller), node, right (larger).')),
        QZ(3, T('Algorytm Kruskala dodaje krawędzie…', 'Kruskal’s algorithm adds edges…'), [T('od najlżejszej, pomijając te, które tworzą cykl', 'from the lightest, skipping those forming a cycle'), T('od najcięższej', 'from the heaviest'), T('w kolejności wierzchołków', 'in vertex order'), T('losowo', 'randomly')], T('Zachłannie – i tu zachłanność daje optimum.', 'Greedily – and here greedy is optimal.')),
        VAL(2, DIJKSTRA, ['dijkstra', W4, 0], ['0 1 4 7', '0 1 2 3', '0 1 3 9'], T('A–B 1, A–B–C 3, A–B–C–D 6.', 'A–B 1, A–B–C 3, A–B–C–D 6.'), { show: 'pseudo' }),
        FN(2, T('Napisz BFS <code>bfs</code>(g, s): zwróć tablicę liczby krawędzi od s do każdego wierzchołka (−1 = nieosiągalny).', 'Write BFS <code>bfs</code>(g, s): return the number of edges from s to each vertex (−1 = unreachable).'), BFS, 'bfs', [[G6, 0], [G6, 5], [GROZ, 0], [[[0]], 0]]),
        FN(3, T('Napisz algorytm Dijkstry <code>dijkstra</code>(g, s) (0 w macierzy = brak krawędzi; nieosiągalne zostają 1000000).', 'Write Dijkstra <code>dijkstra</code>(g, s) (0 in the matrix = no edge; unreachable stays 1000000).'), DIJKSTRA, 'dijkstra', [[W5, 0], [W4, 0], [W4, 3], [W3, 2], [[[0, 0], [0, 0]], 0]]),
        FN(3, T('Napisz algorytm Prima <code>prim</code>(g): łączna waga minimalnego drzewa rozpinającego grafu spójnego.', 'Write Prim’s <code>prim</code>(g): the total weight of the minimum spanning tree of a connected graph.'), PRIM, 'prim', [[W5], [W4], [W3], [[[0]]]]),
        FN(2, T('Napisz funkcję <code>stopnie</code>: tablica stopni wierzchołków (liczba krawędzi przy każdym) z macierzy sąsiedztwa.', 'Write <code>stopnie</code>: the array of vertex degrees from an adjacency matrix.'), `func stopnie(g: int[][]) -> int[]
    n: int = len(g)
    st: int[] = new int[n]
    for v from 0 to n - 1
        for u from 0 to n - 1
            if g[v][u] != 0
                st[v] += 1
    return st`, 'stopnie', [[G6], [GROZ], [W5]]),
        FN(3, T('Napisz funkcję <code>spojny</code>: czy graf jest spójny (BFS z wierzchołka 0 dociera do wszystkich).', 'Write <code>spojny</code>: is the graph connected (BFS from 0 reaches all).'), `func spojny(g: int[][]) -> bool
    n: int = len(g)
    odw: bool[] = new bool[n]
    kolejka: int[] = new int[n]
    glowa: int = 0
    ogon: int = 1
    odw[0] = true
    while glowa < ogon
        v: int = kolejka[glowa]
        glowa += 1
        for u from 0 to n - 1
            if g[v][u] != 0 and not odw[u]
                odw[u] = true
                kolejka[ogon] = u
                ogon += 1
    return ogon == n`, 'spojny', [[G6], [GROZ], [[[0]]], [W5]]),
        FN(3, T('Napisz funkcję <code>szukaj_bst</code>(k, l, p, x): czy klucz x jest w drzewie BST o korzeniu 0.', 'Write <code>szukaj_bst</code>(k, l, p, x): is the key x in the BST rooted at 0.'), `func szukaj_bst(k: int[], l: int[], p: int[], x: int) -> bool
    v: int = 0
    while v != -1
        if k[v] == x
            return true
        if x < k[v]
            v = l[v]
        else
            v = p[v]
    return false`, 'szukaj_bst', [[[8, 3, 10, 1, 6, 14], [1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], 6], [[8, 3, 10, 1, 6, 14], [1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], 7], [[8, 3, 10, 1, 6, 14], [1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], 14], [[5], [-1], [-1], 5]]),
        FN(3, T('Napisz funkcję <code>min_bst</code>: najmniejszy klucz drzewa BST o korzeniu 0 (idź ciągle w lewo).', 'Write <code>min_bst</code>: the smallest key of the BST rooted at 0 (keep going left).'), `func min_bst(k: int[], l: int[]) -> int
    v: int = 0
    while l[v] != -1
        v = l[v]
    return k[v]`, 'min_bst', [[[8, 3, 10, 1, 6, 14], [1, 3, -1, -1, -1, -1]], [[5], [-1]], [[5, 7, 9], [-1, -1, -1]]]),
        PROG(3, T('Wczytaj n, potem n kluczy (każdy w osobnej linii), wstaw je kolejno do drzewa BST i wypisz klucze rosnąco w jednej linii (in-order), rozdzielone spacjami.', 'Read n, then n keys (one per line), insert them into a BST and print the keys ascending on one line (in-order), separated by spaces.'), `func wstaw(k: int[], l: int[], p: int[], n: int, x: int)
    k[n] = x
    l[n] = -1
    p[n] = -1
    if n == 0
        return
    v: int = 0
    while true
        if x < k[v]
            if l[v] == -1
                l[v] = n
                return
            v = l[v]
        else
            if p[v] == -1
                p[v] = n
                return
            v = p[v]

func inorder(k: int[], l: int[], p: int[], v: int)
    if v == -1
        return
    inorder(k, l, p, l[v])
    write(str(k[v]) + " ")
    inorder(k, l, p, p[v])

main
    n: int = read_int()
    k: int[] = new int[n]
    l: int[] = new int[n]
    p: int[] = new int[n]
    for i from 0 to n - 1
        x: int = read_int()
        wstaw(k, l, p, i, x)
    inorder(k, l, p, 0)
    print()`, ['6\n8\n3\n10\n1\n6\n14\n', '3\n1\n2\n3\n', '4\n5\n5\n2\n9\n']),
        FILL(3, T('Uzupełnij relaksację krawędzi w algorytmie Dijkstry.', 'Complete edge relaxation in Dijkstra.'), DIJKSTRA.replace('            if g[v][u] > 0 and d[v] + g[v][u] < d[u]', '            if g[v][u] > 0 and __{d[v] + g[v][u]}__ < d[u]') + `

main
    g: int[][] = ${GW}
    d: int[] = dijkstra(g, 0)
    for i from 0 to len(d) - 1
        write(str(d[i]) + " ")
    print()`, T('Droga do u przez v to odległość do v plus waga krawędzi v–u.', 'The path to u via v is the distance to v plus the weight of v–u.'), { alt: [['g[v][u] + d[v]']] }),
        BUG(3, BFS + `

main
    g: int[][] = [[0, 1, 1, 0, 0, 0], [1, 0, 0, 1, 0, 0], [1, 0, 0, 1, 1, 0], [0, 1, 1, 0, 0, 1], [0, 0, 1, 0, 0, 1], [0, 0, 0, 1, 1, 0]]
    odl: int[] = bfs(g, 0)
    for i from 0 to len(odl) - 1
        write(str(odl[i]) + " ")
    print()`, '                odl[u] = odl[v] + 1', '                odl[u] = odl[u] + 1', T('Sąsiad jest o jedną krawędź dalej od v, a nie od swojej starej wartości (−1).', 'A neighbour is one edge further than v, not than its own old value (−1).')),
      ],
    }),
  ],
});
