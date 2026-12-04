// Dział 12: Implementacja algorytmów rekurencyjnych
const SUMA_R = `func suma(t: int[], n: int) -> int
    if n == 0
        return 0
    return suma(t, n - 1) + t[n - 1]`;
const BIN_R = `func szukaj(t: int[], x: int, lewy: int, prawy: int) -> int
    if lewy > prawy
        return -1
    srodek: int = (lewy + prawy) / 2
    if t[srodek] == x
        return srodek
    if t[srodek] < x
        return szukaj(t, x, srodek + 1, prawy)
    return szukaj(t, x, lewy, srodek - 1)`;
const FIB_M = `func fib(n: int, m: long[]) -> long
    if n < 2
        return n
    if m[n] != 0
        return m[n]
    m[n] = fib(n - 1, m) + fib(n - 2, m)
    return m[n]`;
const DRZEWO = `func inorder(k: int[], l: int[], p: int[], v: int)
    if v == -1
        return
    inorder(k, l, p, l[v])
    write(str(k[v]) + " ")
    inorder(k, l, p, p[v])`;
const DFS_R = `func dfs(g: int[][], odw: bool[], v: int)
    odw[v] = true
    write(str(v) + " ")
    for u from 0 to len(g) - 1
        if g[v][u] == 1 and not odw[u]
            dfs(g, odw, u)`;
CH({
  id: 'rek-impl', icon: { neutral: '🧩', bilety: '🗂️', odkrywca: '🌳', plywak: '🧩' },
  name: { neutral: T('Implementacja algorytmów rekurencyjnych', 'Implementing recursive algorithms'), bilety: T('Archiwum biletów: rekurencja w praktyce', 'The ticket archive: recursion in practice'), odkrywca: T('Drzewo genealogiczne odkrywców: rekurencja', 'The explorers’ family tree: recursion'), plywak: T('Sztafeta wywołań: rekurencja w praktyce', 'A relay of calls: recursion in practice') },
  topic: T('rekurencja na tablicach, wyszukiwanie binarne, spamiętywanie, rekurencja a iteracja, przechodzenie drzewa (pre/in/post-order), DFS', 'recursion on arrays, binary search, memoisation, recursion vs iteration, tree traversal (pre/in/post-order), DFS'),
  lessons: [
    LES('ri-tablice', T('Rekurencja na tablicach: suma, maksimum, wyszukiwanie binarne', 'Recursion on arrays: sum, maximum, binary search'), {
      theory: T(`<p>Tablicę też można przetwarzać rekurencyjnie: suma n elementów to suma pierwszych n − 1 elementów plus ostatni.</p>
${REPR(SUMA_R, { fn: 'suma' })}
<p><b>Wyszukiwanie binarne</b> w posortowanej tablicy: patrzymy na środek; jeśli to szukana liczba – koniec, jeśli jest mniejsza – szukamy w prawej połowie, w przeciwnym razie – w lewej. To klasyczne <b>„dziel i zwyciężaj”</b>.</p>
${REPR(BIN_R, { fn: 'szukaj' })}
${KEY('Każde wywołanie wyszukiwania binarnego dwukrotnie zmniejsza przedział – dla miliona elementów wystarczy ok. 20 kroków (log₂ 1 000 000 ≈ 20).')}`,
      `<p>An array can be processed recursively too: the sum of n elements is the sum of the first n − 1 elements plus the last one.</p>
${REPR(SUMA_R, { fn: 'suma' })}
<p><b>Binary search</b> in a sorted array: look at the middle; if it is the number – done, if it is smaller – search the right half, otherwise – the left half. A classic <b>“divide and conquer”</b>.</p>
${REPR(BIN_R, { fn: 'szukaj' })}
${KEY('Each binary search call halves the range – for a million elements about 20 steps are enough (log₂ 1 000 000 ≈ 20).')}`),
      ex: [
        EX(BIN_R + `

main
    t: int[] = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]
    print(szukaj(t, 23, 0, len(t) - 1))`, { fn: 'szukaj', viz: { bars: ['t'], ptr: ['lewy', 'prawy', 'srodek'] }, cap: T('Szukamy 23 w 10 posortowanych czasach – wskaźniki lewy, środek, prawy pod słupkami.', 'Searching for 23 among 10 sorted times – the left, middle and right pointers under the bars.') }),
        EX(SUMA_R + `

main
    t: int[] = [4, 7, 1, 9]
    print(suma(t, len(t)))`, { fn: 'suma', viz: { ptr: ['n'] }, cap: T('suma(t, 4) = suma(t, 3) + 9 = …', 'sum(t, 4) = sum(t, 3) + 9 = …') }),
      ],
      tasks: [
        QZ(1, T('Wyszukiwanie binarne działa tylko wtedy, gdy tablica jest…', 'Binary search only works when the array is…'), [T('posortowana', 'sorted'), T('krótka', 'short'), T('bez zer', 'without zeros'), T('dwuwymiarowa', 'two-dimensional')], T('Tylko w posortowanej tablicy wiemy, w którą połowę iść.', 'Only in a sorted array we know which half to take.')),
        QZ(2, T('Ile najwyżej porównań ze środkiem wykona wyszukiwanie binarne w tablicy 1000 elementów?', 'At most how many middle comparisons does binary search make in 1000 elements?'), ['10', '1000', '500', '100'], T('2¹⁰ = 1024 ≥ 1000.', '2¹⁰ = 1024 ≥ 1000.')),
        VAL(1, SUMA_R, ['suma', [4, 7, 1, 9], 4], ['9', '4', '20'], T('4 + 7 + 1 + 9 = 21.', '4 + 7 + 1 + 9 = 21.')),
        VAL(2, BIN_R, ['szukaj', [2, 5, 8, 12, 16, 23, 38], 5, 0, 6], ['5', '2', '-1'], T('Środek 12 > 5 → lewa połowa, środek 5 = x na indeksie 1.', 'The middle 12 > 5 → the left half, the middle 5 = x at index 1.'), { show: 'pseudo' }),
        FN(1, T('Napisz rekurencyjną funkcję <code>suma</code> pierwszych n elementów tablicy.', 'Write the recursive function <code>suma</code> of the first n elements.'), SUMA_R, 'suma', [[[4, 7, 1, 9], 4], [[4, 7, 1, 9], 2], [[5], 0], [[-3, 3, 10], 3]]),
        FN(2, T('Napisz rekurencyjną funkcję <code>maks</code>: największy z pierwszych n ≥ 1 elementów.', 'Write the recursive function <code>maks</code>: the largest of the first n ≥ 1 elements.'), `func maks(t: int[], n: int) -> int
    if n == 1
        return t[0]
    m: int = maks(t, n - 1)
    if t[n - 1] > m
        return t[n - 1]
    return m`, 'maks', [[[4, 7, 1, 9], 4], [[4, 7, 1, 9], 3], [[5], 1], [[-3, -1, -10], 3]]),
        FN(2, T('Napisz rekurencyjne wyszukiwanie binarne <code>szukaj</code> (zwraca indeks albo −1).', 'Write recursive binary search <code>szukaj</code> (returns the index or −1).'), BIN_R, 'szukaj', [[[2, 5, 8, 12, 16, 23, 38], 23, 0, 6], [[2, 5, 8, 12, 16, 23, 38], 2, 0, 6], [[2, 5, 8, 12, 16, 23, 38], 7, 0, 6], [[1], 1, 0, 0], [[1, 3], 4, 0, 1]]),
        FN(3, T('Napisz rekurencyjną funkcję <code>ile_parzystych</code> wśród pierwszych n elementów.', 'Write the recursive function <code>ile_parzystych</code> among the first n elements.'), `func ile_parzystych(t: int[], n: int) -> int
    if n == 0
        return 0
    k: int = 0
    if t[n - 1] % 2 == 0
        k = 1
    return k + ile_parzystych(t, n - 1)`, 'ile_parzystych', [[[4, 7, 1, 8], 4], [[1, 3], 2], [[2, 2, 2], 3], [[5], 0]]),
        FN(3, T('Napisz rekurencyjną funkcję <code>czy_rosnaca</code>: czy pierwsze n elementów tworzy ciąg niemalejący?', 'Write the recursive function <code>czy_rosnaca</code>: are the first n elements non-decreasing?'), `func czy_rosnaca(t: int[], n: int) -> bool
    if n <= 1
        return true
    if t[n - 2] > t[n - 1]
        return false
    return czy_rosnaca(t, n - 1)`, 'czy_rosnaca', [[[1, 2, 2, 5], 4], [[1, 3, 2], 3], [[7], 1], [[5, 4], 2]]),
        FILL(2, T('Uzupełnij wywołanie dla prawej połowy w wyszukiwaniu binarnym.', 'Fill in the call for the right half.'), BIN_R.replace('        return szukaj(t, x, srodek + 1, prawy)', '        return szukaj(t, x, __{srodek + 1}__, __{prawy}__)') + `

main
    t: int[] = [2, 5, 8, 12, 16, 23, 38]
    print(szukaj(t, 23, 0, 6))`, T('Środek już sprawdziliśmy – prawa połowa zaczyna się od srodek + 1.', 'The middle was already checked – the right half starts at middle + 1.')),
        BUG(3, BIN_R + `

main
    t: int[] = [2, 5, 8, 12, 16, 23, 38]
    print(szukaj(t, 5, 0, 6))`, '    return szukaj(t, x, lewy, srodek - 1)', '    return szukaj(t, x, srodek + 1, prawy)', T('Gdy t[środek] > x, szukamy w LEWEJ połowie.', 'When t[middle] > x, search the LEFT half.')),
      ],
    }),
    LES('ri-memo', T('Spamiętywanie: Fibonacci, schody, dwumian Newtona', 'Memoisation: Fibonacci, stairs, binomial coefficient'), {
      theory: T(`<p>Rekurencyjny Fibonacci liczy te same wartości wiele razy. <b>Spamiętywanie</b> (memoizacja) zapisuje każdy policzony wynik w tablicy – przy kolejnym zapytaniu od razu go zwracamy.</p>
${REPR(FIB_M, { fn: 'fib' })}
<p>Każdy algorytm rekurencyjny da się zapisać <b>iteracyjnie</b> (pętlą). Iteracja nie zużywa stosu wywołań, rekurencja bywa krótsza i bliższa definicji matematycznej.</p>
${TABLE(['', 'Rekurencja', 'Iteracja'], [['zapis', 'krótki, jak definicja', 'zwykle dłuższy'], ['pamięć', 'stos wywołań (głębokość)', 'stała'], ['ryzyko', 'przepełnienie stosu', 'pętla nieskończona'], ['przykład', 'wieże Hanoi, drzewa, DFS', 'sumy, silnia, Fibonacci']])}`,
      `<p>Recursive Fibonacci computes the same values many times. <b>Memoisation</b> stores every computed result in an array – the next time it is returned at once.</p>
${REPR(FIB_M, { fn: 'fib' })}
<p>Every recursive algorithm can be written <b>iteratively</b> (with a loop). Iteration uses no call stack, recursion is often shorter and closer to the mathematical definition.</p>
${TABLE(['', 'Recursion', 'Iteration'], [['code', 'short, like the definition', 'usually longer'], ['memory', 'the call stack (depth)', 'constant'], ['risk', 'stack overflow', 'an infinite loop'], ['example', 'Hanoi, trees, DFS', 'sums, factorial, Fibonacci']])}`),
      ex: [
        EX(FIB_M + `

main
    m: long[] = new long[8]
    print(fib(7, m))`, { fn: 'fib', cap: T('fib(7) ze spamiętywaniem – tablica m wypełnia się od dołu, a zapisane wartości nie są liczone ponownie.', 'fib(7) with memoisation – the array m fills up and stored values are not computed again.') }),
      ],
      tasks: [
        QZ(1, T('Na czym polega spamiętywanie?', 'What is memoisation?'), [T('zapisujemy policzone wyniki i używamy ich ponownie', 'we store computed results and reuse them'), T('usuwamy warunek zakończenia', 'we remove the stop condition'), T('zamieniamy liczby na napisy', 'we turn numbers into strings'), T('sortujemy dane', 'we sort the data')], T('Każdy pod-problem liczymy raz.', 'Each sub-problem is computed once.')),
        QZ(2, T('Co jest główną wadą rekurencji w porównaniu z iteracją?', 'What is the main drawback of recursion compared to iteration?'), [T('zużywa stos wywołań (może go przepełnić)', 'it uses the call stack (may overflow it)'), T('zawsze daje złe wyniki', 'it always gives wrong results'), T('nie działa w C++', 'it does not work in C++'), T('nie może mieć parametrów', 'it cannot have parameters')], T('Każde wywołanie zajmuje miejsce na stosie.', 'Every call takes space on the stack.')),
        FN(2, T('Napisz funkcję <code>fib</code> ze spamiętywaniem (tablica m zer o długości n + 1 jest podawana).', 'Write <code>fib</code> with memoisation (an array m of zeros of length n + 1 is given).'), FIB_M, 'fib', [[10, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [1, [0, 0]], [50, Array(51).fill(0)], [0, [0]]]),
        FN(1, T('Napisz iteracyjną funkcję <code>fib_it</code> (bez rekurencji).', 'Write the iterative function <code>fib_it</code> (no recursion).'), `func fib_it(n: int) -> long
    a: long = 0
    b: long = 1
    for i from 1 to n
        c: long = a + b
        a = b
        b = c
    return a`, 'fib_it', [[0], [1], [10], [50], [70]]),
        FN(2, T('Napisz iteracyjną wersję NWD (<code>nwd_it</code>) – bez rekurencji.', 'Write an iterative GCD (<code>nwd_it</code>) – no recursion.'), `func nwd_it(a: int, b: int) -> int
    while b != 0
        r: int = a % b
        a = b
        b = r
    return a`, 'nwd_it', [[48, 18], [7, 5], [10, 0], [12, 36]]),
        FN(3, T('Napisz funkcję <code>drogi</code>: na ile sposobów można wejść po n schodach, robiąc kroki o 1 albo 2 stopnie (spamiętywanie w tablicy m zer długości n + 1).', 'Write <code>drogi</code>: in how many ways can you climb n stairs taking 1 or 2 steps (memoise in an array m of zeros of length n + 1).'), `func drogi(n: int, m: long[]) -> long
    if n <= 1
        return 1
    if m[n] != 0
        return m[n]
    m[n] = drogi(n - 1, m) + drogi(n - 2, m)
    return m[n]`, 'drogi', [[1, [0, 0]], [4, [0, 0, 0, 0, 0]], [10, Array(11).fill(0)], [40, Array(41).fill(0)]]),
        FN(3, T('Napisz funkcję <code>dwumian</code>: C(n, k) rekurencyjnie ze wzoru Pascala C(n, k) = C(n−1, k−1) + C(n−1, k), C(n, 0) = C(n, n) = 1.', 'Write <code>dwumian</code>: C(n, k) recursively with Pascal’s rule C(n, k) = C(n−1, k−1) + C(n−1, k), C(n, 0) = C(n, n) = 1.'), `func dwumian(n: int, k: int) -> int
    if k == 0 or k == n
        return 1
    return dwumian(n - 1, k - 1) + dwumian(n - 1, k)`, 'dwumian', [[4, 2], [5, 0], [5, 5], [10, 3], [12, 6]]),
        VAL(2, FIB_M, ['fib', 6, [0, 0, 0, 0, 0, 0, 0]], ['13', '6', '5'], T('F(6) = 8.', 'F(6) = 8.')),
        FILL(2, T('Uzupełnij sprawdzenie, czy wynik jest już zapamiętany.', 'Fill in the check whether the result is already stored.'), FIB_M.replace('    if m[n] != 0\n        return m[n]', '    if __{m[n] != 0}__\n        return __{m[n]}__') + `

main
    m: long[] = new long[11]
    print(fib(10, m))`, T('Zero oznacza „jeszcze nie policzone”.', 'Zero means “not computed yet”.'), { alt: [['0 != m[n]', 'm[n] > 0'], []] }),
        BUG(3, FIB_M + `

main
    m: long[] = new long[11]
    print(fib(10, m))`, '    m[n] = fib(n - 1, m) + fib(n - 2, m)', '    m[n] = fib(n - 1, m) + fib(n - 1, m)', T('Wyraz to suma dwóch poprzednich: n − 1 i n − 2.', 'A term is the sum of n − 1 and n − 2.')),
      ],
    }),
    LES('ri-drzewa', T('Drzewa i grafy: in-order, wysokość drzewa, DFS', 'Trees and graphs: in-order, tree height, DFS'), {
      theory: T(`<p><b>Drzewo binarne</b> zapisujemy w tablicach: klucz[v], lewy[v], prawy[v] (−1 = brak dziecka). Przechodzenie drzewa jest naturalnie rekurencyjne:</p>
${TABLE(['Metoda', 'Kolejność', 'Zastosowanie'], [['pre-order', 'węzeł, lewe, prawe', 'kopiowanie drzewa'], ['in-order', 'lewe, węzeł, prawe', 'w drzewie BST daje klucze rosnąco'], ['post-order', 'lewe, prawe, węzeł', 'usuwanie, obliczanie wyrażeń']])}
${REPR(DRZEWO, { fn: 'inorder' })}
<p><b>DFS</b> (przeszukiwanie w głąb) grafu: odwiedź wierzchołek, a potem rekurencyjnie każdego nieodwiedzonego sąsiada. Graf zapisujemy macierzą sąsiedztwa g[v][u] = 1, gdy jest krawędź.</p>
${REPR(DFS_R, { fn: 'dfs' })}`,
      `<p>A <b>binary tree</b> is stored in arrays: key[v], left[v], right[v] (−1 = no child). Tree traversal is naturally recursive:</p>
${TABLE(['Method', 'Order', 'Use'], [['pre-order', 'node, left, right', 'copying a tree'], ['in-order', 'left, node, right', 'in a BST gives the keys in order'], ['post-order', 'left, right, node', 'deleting, evaluating expressions']])}
${REPR(DRZEWO, { fn: 'inorder' })}
<p><b>DFS</b> (depth-first search) of a graph: visit a vertex, then recursively every unvisited neighbour. The graph is an adjacency matrix: g[v][u] = 1 when there is an edge.</p>
${REPR(DFS_R, { fn: 'dfs' })}`),
      ex: [
        EX(DRZEWO + `

main
    k: int[] = [8, 3, 10, 1, 6, 14]
    l: int[] = [1, 3, -1, -1, -1, -1]
    p: int[] = [2, 4, 5, -1, -1, -1]
    inorder(k, l, p, 0)
    print()`, { fn: 'inorder', viz: { tree: { key: 'k', left: 'l', right: 'p', root: 'korzen', cur: 'v' } }, cap: T('Drzewo BST: in-order wypisuje 1 3 6 8 10 14 – rosnąco.', 'A BST: in-order prints 1 3 6 8 10 14 – ascending.') }),
        EX(DFS_R + `

main
    g: int[][] = [[0, 1, 1, 0, 0], [1, 0, 0, 1, 0], [1, 0, 0, 1, 0], [0, 1, 1, 0, 1], [0, 0, 0, 1, 0]]
    odw: bool[] = new bool[5]
    dfs(g, odw, 0)
    print()`, { fn: 'dfs', viz: { graph: { m: 'g', vis: 'odw', cur: 'v', weights: false, names: '01234' } }, cap: T('DFS od wierzchołka 0: idziemy jak najgłębiej, a potem się cofamy.', 'DFS from vertex 0: go as deep as possible, then backtrack.') }),
      ],
      tasks: [
        QZ(1, T('W jakiej kolejności odwiedza węzły metoda in-order?', 'In what order does in-order visit nodes?'), [T('lewe poddrzewo, węzeł, prawe poddrzewo', 'left subtree, node, right subtree'), T('węzeł, lewe, prawe', 'node, left, right'), T('lewe, prawe, węzeł', 'left, right, node'), T('poziomami', 'level by level')], T('In-order: węzeł „w środku”.', 'In-order: the node “in the middle”.')),
        QZ(2, T('Która metoda przejścia drzewa BST wypisuje klucze rosnąco?', 'Which traversal of a BST prints the keys in ascending order?'), ['in-order', 'pre-order', 'post-order', T('żadna', 'none')], T('Lewe poddrzewo ma mniejsze klucze, prawe – większe.', 'The left subtree has smaller keys, the right – larger.')),
        OUT(2, `func preorder(k: int[], l: int[], p: int[], v: int)
    if v == -1
        return
    write(str(k[v]) + " ")
    preorder(k, l, p, l[v])
    preorder(k, l, p, p[v])

main
    k: int[] = [8, 3, 10, 1, 6, 14]
    l: int[] = [1, 3, -1, -1, -1, -1]
    p: int[] = [2, 4, 5, -1, -1, -1]
    preorder(k, l, p, 0)
    print()`, ['1 3 6 8 10 14', '1 6 3 14 10 8', '8 10 14 3 1 6'], T('Pre-order: 8, potem lewe (3, 1, 6), potem prawe (10, 14).', 'Pre-order: 8, then the left (3, 1, 6), then the right (10, 14).')),
        OUT(2, DFS_R + `

main
    g: int[][] = [[0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0]]
    odw: bool[] = new bool[4]
    dfs(g, odw, 0)
    print()`, ['0 1 2 3', '0 2 1 3', '0 1 2'], T('0 → 1 → 3 (głęboko), cofamy się do 0 → 2.', '0 → 1 → 3 (deep), back to 0 → 2.')),
        FN(2, T('Napisz rekurencyjną funkcję <code>rozmiar</code>: liczba węzłów drzewa o korzeniu v (−1 = puste).', 'Write the recursive function <code>rozmiar</code>: the number of nodes in the tree rooted at v (−1 = empty).'), `func rozmiar(l: int[], p: int[], v: int) -> int
    if v == -1
        return 0
    return 1 + rozmiar(l, p, l[v]) + rozmiar(l, p, p[v])`, 'rozmiar', [[[1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], 0], [[1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], 1], [[-1], [-1], 0], [[1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], -1]]),
        FN(3, T('Napisz rekurencyjną funkcję <code>wysokosc</code> drzewa (liczba poziomów; puste = 0).', 'Write the recursive function <code>wysokosc</code> of a tree (the number of levels; empty = 0).'), `func wysokosc(l: int[], p: int[], v: int) -> int
    if v == -1
        return 0
    return 1 + max(wysokosc(l, p, l[v]), wysokosc(l, p, p[v]))`, 'wysokosc', [[[1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], 0], [[-1], [-1], 0], [[1, 2, 3, -1], [-1, -1, -1, -1], 0], [[1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], 2]]),
        FN(3, T('Napisz funkcję <code>suma_kluczy</code> drzewa rekurencyjnie.', 'Write <code>suma_kluczy</code> of a tree recursively.'), `func suma_kluczy(k: int[], l: int[], p: int[], v: int) -> int
    if v == -1
        return 0
    return k[v] + suma_kluczy(k, l, p, l[v]) + suma_kluczy(k, l, p, p[v])`, 'suma_kluczy', [[[8, 3, 10, 1, 6, 14], [1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], 0], [[5], [-1], [-1], 0], [[8, 3, 10, 1, 6, 14], [1, 3, -1, -1, -1, -1], [2, 4, 5, -1, -1, -1], 1]]),
        FN(3, T('Napisz rekurencyjną funkcję <code>ile_osiagalnych</code>: ile wierzchołków grafu odwiedzi DFS od wierzchołka v (włącznie z v); tablica odw ma same false.', 'Write the recursive <code>ile_osiagalnych</code>: how many vertices DFS visits from v (including v); odw is all false.'), `func ile_osiagalnych(g: int[][], odw: bool[], v: int) -> int
    odw[v] = true
    k: int = 1
    for u from 0 to len(g) - 1
        if g[v][u] == 1 and not odw[u]
            k += ile_osiagalnych(g, odw, u)
    return k`, 'ile_osiagalnych', [[[[0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]], [false, false, false, false], 0], [[[0, 1, 1], [1, 0, 1], [1, 1, 0]], [false, false, false], 2], [[[0]], [false], 0]]),
        PROG(3, T('Wczytaj n, potem macierz sąsiedztwa n × n (wiersz po wierszu, każda liczba w osobnej linii) i wypisz kolejność DFS od wierzchołka 0.', 'Read n, then an n × n adjacency matrix (row by row, each number on its own line) and print the DFS order from vertex 0.'), DFS_R + `

main
    n: int = read_int()
    g: int[][] = new int[n][n]
    for i from 0 to n - 1
        for j from 0 to n - 1
            g[i][j] = read_int()
    ~odw: bool[] = new bool[n]
    ~dfs(g, odw, 0)
    ~print()`, ['3\n0\n1\n0\n1\n0\n1\n0\n1\n0\n', '4\n0\n0\n1\n0\n0\n0\n0\n1\n1\n0\n0\n1\n0\n1\n1\n0\n']),
        FILL(2, T('Uzupełnij kolejność wywołań w in-order.', 'Fill in the call order of in-order.'), DRZEWO.replace('    inorder(k, l, p, l[v])\n', '    inorder(k, l, p, __{l[v]}__)\n').replace('    inorder(k, l, p, p[v])', '    inorder(k, l, p, __{p[v]}__)') + `

main
    k: int[] = [8, 3, 10, 1, 6, 14]
    l: int[] = [1, 3, -1, -1, -1, -1]
    p: int[] = [2, 4, 5, -1, -1, -1]
    inorder(k, l, p, 0)
    print()`, T('Najpierw lewe dziecko, potem prawe.', 'First the left child, then the right.')),
        BUG(3, DFS_R + `

main
    g: int[][] = [[0, 1, 1, 0], [1, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0]]
    odw: bool[] = new bool[4]
    dfs(g, odw, 0)
    print()`, '        if g[v][u] == 1 and not odw[u]', '        if g[v][u] == 1', T('Bez sprawdzania „odwiedzony” DFS wraca do już odwiedzonych wierzchołków w nieskończoność.', 'Without the “visited” check DFS keeps going back to visited vertices forever.'), { cause: true }),
      ],
    }),
  ],
});
