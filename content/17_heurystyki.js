// Dział 17: Heurystyki, problem komiwojażera, przeszukiwanie z nawrotami, programowanie dynamiczne
const ZACHLANNY = `func monety(nom: int[], kwota: int) -> int
    ile: int = 0
    for i from 0 to len(nom) - 1
        while kwota >= nom[i]
            kwota -= nom[i]
            ile += 1
    return ile`;
const NN = `func najblizszy(d: int[][]) -> int
    n: int = len(d)
    odw: bool[] = new bool[n]
    odw[0] = true
    v: int = 0
    trasa: int = 0
    for k from 1 to n - 1
        m: int = -1
        for u from 0 to n - 1
            if not odw[u] and (m == -1 or d[v][u] < d[v][m])
                m = u
        trasa += d[v][m]
        odw[m] = true
        v = m
    return trasa + d[v][0]`;
const TSP = `func tsp(d: int[][], odw: bool[], v: int, ile: int, koszt: int) -> int
    n: int = len(d)
    if ile == n
        return koszt + d[v][0]
    best: int = 1000000000
    for u from 1 to n - 1
        if not odw[u]
            odw[u] = true
            w: int = tsp(d, odw, u, ile + 1, koszt + d[v][u])
            if w < best
                best = w
            odw[u] = false
    return best`;
const HETMANY = `func hetmany(n: int, w: int[], r: int) -> int
    if r == n
        return 1
    k: int = 0
    for c from 0 to n - 1
        ok: bool = true
        for i from 0 to r - 1
            if w[i] == c or abs(w[i] - c) == r - i
                ok = false
        if ok
            w[r] = c
            k += hetmany(n, w, r + 1)
    return k`;
const PLECAK = `func plecak(wagi: int[], ceny: int[], poj: int) -> int
    dp: int[] = new int[poj + 1]
    for i from 0 to len(wagi) - 1
        for c from poj downto wagi[i]
            if dp[c - wagi[i]] + ceny[i] > dp[c]
                dp[c] = dp[c - wagi[i]] + ceny[i]
    return dp[poj]`;
const LCS = `func nwp(a: string, b: string) -> int
    n: int = len(a)
    m: int = len(b)
    dp: int[][] = new int[n + 1][m + 1]
    for i from 1 to n
        for j from 1 to m
            if a[i - 1] == b[j - 1]
                dp[i][j] = dp[i - 1][j - 1] + 1
            else
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[n][m]`;
const G5 = `[[0, 12, 10, 19, 8], [12, 0, 3, 7, 2], [10, 3, 0, 6, 20], [19, 7, 6, 0, 4], [8, 2, 20, 4, 0]]`;
const D4 = [[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]];
const D5 = [[0, 12, 10, 19, 8], [12, 0, 3, 7, 2], [10, 3, 0, 6, 20], [19, 7, 6, 0, 4], [8, 2, 20, 4, 0]];
const D3 = [[0, 1, 2], [1, 0, 3], [2, 3, 0]];
const DZLE = [[0, 1, 2, 100], [1, 0, 100, 2], [2, 100, 0, 1], [100, 2, 1, 0]];
CH({
  id: 'heur', icon: { neutral: '🧭', bilety: '🚌', odkrywca: '🧭', plywak: '🗺️' },
  name: { neutral: T('Heurystyki i problem komiwojażera', 'Heuristics and the travelling salesman'), bilety: T('Trasa konduktora: heurystyki', 'The conductor’s route: heuristics'), odkrywca: T('Wyprawa przez wszystkie oazy: heurystyki', 'An expedition through every oasis: heuristics'), plywak: T('Trasa obozu treningowego: heurystyki', 'The training camp route: heuristics') },
  topic: T('algorytmy zachłanne, heurystyki, problem komiwojażera (najbliższy sąsiad, przegląd zupełny), przeszukiwanie z nawrotami (hetmany), programowanie dynamiczne (plecak, NWP, monety), klasy złożoności', 'greedy algorithms, heuristics, the travelling salesman (nearest neighbour, brute force), backtracking (queens), dynamic programming (knapsack, LCS, coins), complexity classes'),
  lessons: [
    LES('he-zachlanne', T('Algorytmy zachłanne: monety, zajęcia, tankowanie', 'Greedy algorithms: coins, activities, refuelling'), {
      theory: T(`<p><b>Algorytm zachłanny</b> w każdym kroku wybiera to, co <b>teraz</b> wygląda najlepiej, i nigdy nie zmienia decyzji. Jest szybki, ale nie zawsze daje najlepszy wynik.</p>
${REPR(ZACHLANNY, { fn: 'monety' })}
<p>Dla nominałów 1, 2, 5 zachłanne wydawanie reszty jest optymalne. Ale dla nominałów 1, 3, 4 i kwoty 6 da 4 + 1 + 1 (3 monety), choć wystarczą 3 + 3 (2 monety)!</p>
<p><b>Heurystyka</b> to metoda, która szybko daje <b>dobre</b> (choć nie zawsze najlepsze) rozwiązanie. Stosujemy ją, gdy dokładne rozwiązanie trwałoby zbyt długo.</p>
${KEY('Zachłanny ≠ zawsze optymalny. Trzeba udowodnić, że dla danego problemu wybór lokalnie najlepszy prowadzi do optimum.')}`,
      `<p>A <b>greedy algorithm</b> chooses at each step what looks best <b>right now</b> and never changes a decision. It is fast but not always optimal.</p>
${REPR(ZACHLANNY, { fn: 'monety' })}
<p>For coins 1, 2, 5 greedy change-making is optimal. But for coins 1, 3, 4 and the amount 6 it gives 4 + 1 + 1 (3 coins), although 3 + 3 (2 coins) is enough!</p>
<p>A <b>heuristic</b> is a method that quickly gives a <b>good</b> (though not always the best) solution. We use it when the exact solution would take too long.</p>
${KEY('Greedy ≠ always optimal. One must prove that the locally best choice leads to the optimum for the given problem.')}`),
      ex: [
        EX(ZACHLANNY + `

main
    nom: int[] = [4, 3, 1]
    print(monety(nom, 6))`, { fn: 'monety', viz: { ptr: ['i'] }, cap: T('Nominały 4, 3, 1 i kwota 6: zachłannie 3 monety, choć optimum to 2.', 'Coins 4, 3, 1 and 6: greedily 3 coins, though the optimum is 2.') }),
      ],
      tasks: [
        QZ(1, T('Algorytm zachłanny w każdym kroku…', 'A greedy algorithm at each step…'), [T('wybiera opcję najlepszą w danej chwili', 'takes the option best at the moment'), T('sprawdza wszystkie możliwości', 'checks all possibilities'), T('cofa się do poprzednich decyzji', 'goes back to earlier decisions'), T('losuje', 'picks randomly')], T('Bez cofania decyzji.', 'Without undoing decisions.')),
        QZ(1, T('Czym jest heurystyka?', 'What is a heuristic?'), [T('szybką metodą dającą dobre, choć nie zawsze najlepsze rozwiązanie', 'a fast method giving a good, not always the best, solution'), T('dowodem poprawności', 'a correctness proof'), T('rodzajem pętli', 'a kind of loop'), T('błędem w programie', 'a bug')], T('Kompromis między czasem a jakością.', 'A trade-off between time and quality.')),
        QZ(2, T('Ile monet wyda zachłannie automat z nominałami 4, 3, 1 dla kwoty 6?', 'How many coins does a greedy machine with 4, 3, 1 give for 6?'), ['3', '2', '6', '1'], T('4 + 1 + 1 – a optimum to 3 + 3.', '4 + 1 + 1 – the optimum is 3 + 3.')),
        QZ(3, T('Masz zajęcia z godzinami końca. Którą regułę zachłanną wybrać, by zmieścić najwięcej niekolidujących zajęć?', 'You have activities with end times. Which greedy rule fits the most non-overlapping ones?'), [T('zawsze bierz zajęcia, które kończą się najwcześniej', 'always take the one ending earliest'), T('bierz najkrótsze', 'take the shortest'), T('bierz zaczynające się najwcześniej', 'take the earliest-starting'), T('bierz najdłuższe', 'take the longest')], T('Najwcześniejszy koniec zostawia najwięcej czasu na resztę – ta reguła jest optymalna.', 'The earliest end leaves the most time for the rest – this rule is optimal.')),
        VAL(1, ZACHLANNY, ['monety', [5, 2, 1], 13], ['13', '3', '5'], T('5 + 5 + 2 + 1 = 4 monety.', '5 + 5 + 2 + 1 = 4 coins.')),
        FN(1, T('Napisz zachłanną funkcję <code>monety</code>(nom, kwota) – nominały malejąco.', 'Write the greedy <code>monety</code>(nom, kwota) – coins in descending order.'), ZACHLANNY, 'monety', [[[5, 2, 1], 13], [[4, 3, 1], 6], [[200, 100, 50, 20, 10, 5, 2, 1], 388], [[1], 0]]),
        FN(2, T('Napisz funkcję <code>zajecia</code>: ile najwięcej niekolidujących zajęć wybierzesz zachłannie; tablice pocz i kon są posortowane rosnąco po końcu (zajęcie może zacząć się dokładnie, gdy poprzednie się kończy).', 'Write <code>zajecia</code>: the most non-overlapping activities chosen greedily; pocz and kon are sorted by end time (an activity may start exactly when the previous ends).'), `func zajecia(pocz: int[], kon: int[]) -> int
    ile: int = 0
    koniec: int = -1
    for i from 0 to len(pocz) - 1
        if pocz[i] >= koniec
            ile += 1
            koniec = kon[i]
    return ile`, 'zajecia', [[[1, 3, 0, 5, 8, 5], [2, 4, 6, 7, 9, 9]], [[0, 1, 2], [10, 11, 12]], [[1, 2, 3], [2, 3, 4]], [[], []]]),
        FN(2, T('Napisz funkcję <code>tankowania</code>: samochód z pełnym bakiem przejeżdża z km; stacje są w odległościach st (rosnąco) od startu, meta w odległości d. Ile najmniej tankowań (zachłannie: tankuj na ostatniej osiągalnej stacji)? Zwróć −1, gdy się nie da.', 'Write <code>tankowania</code>: a full tank lasts z km; stations at distances st (ascending), the finish at d. The fewest refuels (greedy: refuel at the last reachable station)? Return −1 if impossible.'), `func tankowania(st: int[], d: int, z: int) -> int
    poz: int = 0
    ile: int = 0
    i: int = 0
    while poz + z < d
        nast: int = poz
        while i < len(st) and st[i] <= poz + z
            nast = st[i]
            i += 1
        if nast == poz
            return -1
        poz = nast
        ile += 1
    return ile`, 'tankowania', [[[100, 200, 300, 400], 500, 200], [[50, 300], 500, 200], [[], 100, 150], [[150, 250, 400, 600], 700, 300]]),
        FN(3, T('Napisz funkcję <code>czy_zachlanny_ok</code>: czy dla nominałów nom (malejąco, ostatni = 1) zachłanne wydawanie każdej kwoty 1…k daje tyle monet co optimum? Optimum licz programowaniem dynamicznym.', 'Write <code>czy_zachlanny_ok</code>: for coins nom (descending, the last = 1) does greedy give the optimal number of coins for every amount 1…k? Compute the optimum with DP.'), `func czy_zachlanny_ok(nom: int[], k: int) -> bool
    dp: int[] = new int[k + 1]
    for x from 1 to k
        dp[x] = 1000000
        for j from 0 to len(nom) - 1
            if nom[j] <= x and dp[x - nom[j]] + 1 < dp[x]
                dp[x] = dp[x - nom[j]] + 1
        r: int = x
        z: int = 0
        for j from 0 to len(nom) - 1
            while r >= nom[j]
                r -= nom[j]
                z += 1
        if z != dp[x]
            return false
    return true`, 'czy_zachlanny_ok', [[[5, 2, 1], 50], [[4, 3, 1], 10], [[10, 6, 1], 30], [[1], 5]]),
        FILL(2, T('Uzupełnij warunek pętli wydającej monety.', 'Complete the coin loop condition.'), ZACHLANNY.replace('        while kwota >= nom[i]', '        while __{kwota >= nom[i]}__') + `

main
    nom: int[] = [5, 2, 1]
    print(monety(nom, 13))`, T('Wydajemy monetę, dopóki się mieści w kwocie.', 'Give the coin while it fits the amount.'), { alt: [['nom[i] <= kwota']] }),
        BUG(2, ZACHLANNY + `

main
    nom: int[] = [5, 2, 1]
    print(monety(nom, 13))`, '        while kwota >= nom[i]', '        if kwota >= nom[i]', T('„if” wyda każdą monetę najwyżej raz – potrzebna pętla.', '“if” gives each coin at most once – a loop is needed.')),
      ],
    }),
    LES('he-tsp', T('Komiwojażer: najbliższy sąsiad i przegląd zupełny', 'Travelling salesman: nearest neighbour and brute force'), {
      theory: T(`<p><b>Problem komiwojażera</b> (TSP): odwiedź każde z n miast dokładnie raz i wróć do startu, pokonując jak najkrótszą trasę. Odległości są w macierzy d[i][j].</p>
<p><b>Przegląd zupełny</b> (<i>brute force</i>) sprawdza wszystkie trasy – jest ich (n − 1)! Dla 10 miast to 362 880, dla 20 miast ponad 10¹⁷ – nierealne.</p>
${REPR(TSP, { fn: 'tsp', only: ['code', 'pseudo'] })}
<p><b>Heurystyka najbliższego sąsiada</b>: z bieżącego miasta zawsze jedź do najbliższego nieodwiedzonego. Złożoność O(n²) – błyskawicznie, ale wynik bywa gorszy od optymalnego.</p>
${REPR(NN, { fn: 'najblizszy', only: ['code', 'pseudo', 'flow'] })}
${TIP('TSP jest problemem NP-trudnym: nie znamy algorytmu, który rozwiąże go dokładnie w czasie wielomianowym. Dlatego w praktyce (logistyka, trasy kurierów) używa się heurystyk.')}`,
      `<p>The <b>travelling salesman problem</b> (TSP): visit each of n cities exactly once and return to the start along the shortest route. Distances are in the matrix d[i][j].</p>
<p><b>Brute force</b> checks all routes – there are (n − 1)! of them. For 10 cities that is 362 880, for 20 cities over 10¹⁷ – unrealistic.</p>
${REPR(TSP, { fn: 'tsp', only: ['code', 'pseudo'] })}
<p>The <b>nearest neighbour heuristic</b>: from the current city always go to the nearest unvisited one. O(n²) – instant, but the result can be worse than optimal.</p>
${REPR(NN, { fn: 'najblizszy', only: ['code', 'pseudo', 'flow'] })}
${TIP('TSP is NP-hard: no known algorithm solves it exactly in polynomial time. So in practice (logistics, courier routes) heuristics are used.')}`),
      ex: [
        EX(NN + `

main
    d: int[][] = ${G5}
    print(najblizszy(d))`, { fn: 'najblizszy', viz: { graph: { m: 'd', vis: 'odw', cur: 'v' } }, cap: T('Z A jedziemy do najbliższego E (8), potem B (2), C (3), D (6) i wracamy do A (19).', 'From A go to the nearest E (8), then B (2), C (3), D (6) and back to A (19).') }),
        EX(TSP + `

main
    d: int[][] = ${G5}
    odw: bool[] = new bool[5]
    odw[0] = true
    print(tsp(d, odw, 0, 1, 0))`, { fn: 'tsp', viz: { graph: { m: 'd', vis: 'odw', cur: 'v' } }, cap: T('Przegląd zupełny sprawdza wszystkie 24 trasy z nawrotami – optimum 32 jest lepsze od 38 z heurystyki.', 'Brute force tries all 24 routes with backtracking – the optimum 32 beats the heuristic’s 38.') }),
      ],
      tasks: [
        QZ(1, T('Na czym polega problem komiwojażera?', 'What is the travelling salesman problem?'), [T('najkrótsza trasa przez wszystkie miasta z powrotem do startu', 'the shortest route through all cities back to the start'), T('najkrótsza droga między dwoma miastami', 'the shortest path between two cities'), T('sortowanie miast', 'sorting cities'), T('kolorowanie mapy', 'colouring a map')], T('Każde miasto dokładnie raz, cykl.', 'Every city exactly once, a cycle.')),
        QZ(2, T('Ile tras sprawdza przegląd zupełny dla 6 miast (start ustalony)?', 'How many routes does brute force check for 6 cities (fixed start)?'), ['120', '720', '36', '6'], T('(6 − 1)! = 120.', '(6 − 1)! = 120.')),
        QZ(2, T('Jaką złożoność ma heurystyka najbliższego sąsiada?', 'What is the complexity of nearest neighbour?'), ['O(n²)', 'O(n!)', 'O(2ⁿ)', 'O(log n)'], T('n kroków, w każdym przegląd n miast.', 'n steps, each scanning n cities.')),
        QZ(3, T('Dlaczego dla 30 miast nie używamy przeglądu zupełnego?', 'Why not use brute force for 30 cities?'), [T('29! tras to astronomicznie dużo – obliczenia trwałyby miliardy lat', '29! routes is astronomical – it would take billions of years'), T('bo nie da się zapisać macierzy', 'the matrix cannot be stored'), T('bo wynik byłby błędny', 'the result would be wrong'), T('bo komputer nie umie dodawać tak dużych liczb', 'computers cannot add such numbers')], T('29! ≈ 8,8 · 10³⁰.', '29! ≈ 8.8 · 10³⁰.')),
        VAL(2, NN, ['najblizszy', D4], ['95', '65', '75'], T('A → B (10) → D (25) → C (30) → A (15) = 80.', 'A → B (10) → D (25) → C (30) → A (15) = 80.'), { show: 'pseudo' }),
        FN(2, T('Napisz heurystykę najbliższego sąsiada <code>najblizszy</code>(d): długość trasy od miasta 0 (przy remisie – miasto o mniejszym numerze).', 'Write the nearest neighbour heuristic <code>najblizszy</code>(d): the route length from city 0 (a tie – the lower-numbered city).'), NN, 'najblizszy', [[D4], [D5], [D3], [DZLE]]),
        FN(3, T('Napisz przegląd zupełny <code>tsp</code>(d, odw, v, ile, koszt) z nawrotami. Wywołanie startowe: odw[0] = true, v = 0, ile = 1, koszt = 0.', 'Write brute force <code>tsp</code>(d, odw, v, ile, koszt) with backtracking. Start: odw[0] = true, v = 0, ile = 1, koszt = 0.'), TSP, 'tsp', [[D4, [true, false, false, false], 0, 1, 0], [D5, [true, false, false, false, false], 0, 1, 0], [D3, [true, false, false], 0, 1, 0], [DZLE, [true, false, false, false], 0, 1, 0]]),
        FN(2, T('Napisz funkcję <code>dlugosc_trasy</code>: długość cyklu odwiedzającego miasta w kolejności z tablicy t (z powrotem do t[0]).', 'Write <code>dlugosc_trasy</code>: the length of the cycle visiting cities in the order of t (back to t[0]).'), `func dlugosc_trasy(d: int[][], t: int[]) -> int
    s: int = 0
    for i from 0 to len(t) - 2
        s += d[t[i]][t[i + 1]]
    return s + d[t[len(t) - 1]][t[0]]`, 'dlugosc_trasy', [[D4, [0, 1, 3, 2]], [D5, [0, 4, 1, 2, 3]], [D5, [0, 2, 3, 4, 1]], [D3, [0, 1, 2]]]),
        FN(3, T('Napisz funkcję <code>najblizszy_od</code>(d, s): heurystyka najbliższego sąsiada startująca z miasta s.', 'Write <code>najblizszy_od</code>(d, s): nearest neighbour starting from city s.'), `func najblizszy_od(d: int[][], s: int) -> int
    n: int = len(d)
    odw: bool[] = new bool[n]
    odw[s] = true
    v: int = s
    trasa: int = 0
    for k from 1 to n - 1
        m: int = -1
        for u from 0 to n - 1
            if not odw[u] and (m == -1 or d[v][u] < d[v][m])
                m = u
        trasa += d[v][m]
        odw[m] = true
        v = m
    return trasa + d[v][s]`, 'najblizszy_od', [[D5, 0], [D5, 2], [D4, 3], [DZLE, 1]]),
        MATCH(2, T('Która funkcja to heurystyka najbliższego sąsiada?', 'Which function is the nearest neighbour heuristic?'), NN + `

main
    d: int[][] = ${G5}
    print(najblizszy(d))`, [TSP + `

main
    d: int[][] = ${G5}
    odw: bool[] = new bool[5]
    odw[0] = true
    print(tsp(d, odw, 0, 1, 0))`], 'code', 'flow', T('Wybiera minimum odległości z bieżącego miasta, bez nawrotów.', 'It picks the minimum distance from the current city, no backtracking.'), { sameOk: true }),
        FILL(3, T('Uzupełnij cofnięcie decyzji (nawrót) w przeglądzie zupełnym.', 'Fill in undoing the decision (backtracking) in brute force.'), TSP.replace('            odw[u] = false', '            odw[u] = __{false}__') + `

main
    d: int[][] = ${G5}
    odw: bool[] = new bool[5]
    odw[0] = true
    print(tsp(d, odw, 0, 1, 0))`, T('Po sprawdzeniu tras przez u miasto znów jest wolne dla innych tras.', 'After trying routes through u the city is free again for other routes.')),
        BUG(3, NN + `

main
    d: int[][] = ${G5}
    print(najblizszy(d))`, '    return trasa + d[v][0]', '    return trasa', T('Komiwojażer musi wrócić do miasta startowego.', 'The salesman must return to the start city.')),
      ],
    }),
    LES('he-nawroty', T('Nawroty i programowanie dynamiczne: hetmany, plecak, NWP', 'Backtracking and DP: queens, knapsack, LCS'), {
      theory: T(`<p><b>Przeszukiwanie z nawrotami</b> (<i>backtracking</i>) buduje rozwiązanie krok po kroku, a gdy dalej się nie da – cofa ostatnią decyzję. Przykład: ustaw n <b>hetmanów</b> na szachownicy n × n tak, by się nie atakowały. w[r] to kolumna hetmana w wierszu r.</p>
${REPR(HETMANY, { fn: 'hetmany', only: ['code', 'pseudo'] })}
<p><b>Programowanie dynamiczne</b> rozwiązuje problem, zapisując w tablicy wyniki mniejszych podproblemów (jak spamiętywanie, ale od dołu). <b>Problem plecakowy</b>: przedmioty mają wagi i ceny, plecak ma pojemność – jaka największa wartość się zmieści? dp[c] = najlepsza wartość dla pojemności c.</p>
${REPR(PLECAK, { fn: 'plecak' })}
<p><b>Najdłuższy wspólny podciąg</b> (NWP, <i>LCS</i>) dwóch napisów: dp[i][j] to NWP pierwszych i znaków a i j znaków b.</p>
${REPR(LCS, { fn: 'nwp', only: ['code', 'pseudo'] })}
${TABLE(['Klasa', 'Przykład', 'Czas dla n = 20'], [['O(n²)', 'najbliższy sąsiad', '400 kroków'], ['O(n·W)', 'plecak dynamicznie', 'zależy od pojemności W'], ['O(2ⁿ)', 'wszystkie podzbiory', 'ok. milion'], ['O(n!)', 'TSP przegląd zupełny', 'ok. 2,4 · 10¹⁸']])}`,
      `<p><b>Backtracking</b> builds a solution step by step and when it cannot go on – undoes the last decision. Example: place n <b>queens</b> on an n × n board so none attack each other. w[r] is the queen’s column in row r.</p>
${REPR(HETMANY, { fn: 'hetmany', only: ['code', 'pseudo'] })}
<p><b>Dynamic programming</b> solves a problem by storing the results of smaller subproblems in an array (like memoisation, but bottom-up). The <b>knapsack problem</b>: items have weights and values, the bag has a capacity – what is the highest value that fits? dp[c] = the best value for capacity c.</p>
${REPR(PLECAK, { fn: 'plecak' })}
<p>The <b>longest common subsequence</b> (LCS) of two strings: dp[i][j] is the LCS of the first i characters of a and the first j of b.</p>
${REPR(LCS, { fn: 'nwp', only: ['code', 'pseudo'] })}
${TABLE(['Class', 'Example', 'Time for n = 20'], [['O(n²)', 'nearest neighbour', '400 steps'], ['O(n·W)', 'knapsack by DP', 'depends on the capacity W'], ['O(2ⁿ)', 'all subsets', 'about a million'], ['O(n!)', 'TSP brute force', 'about 2.4 · 10¹⁸']])}`),
      ex: [
        EX(HETMANY + `

main
    w: int[] = new int[4]
    print(hetmany(4, w, 0))`, { fn: 'hetmany', viz: { ptr: ['r', 'c'] }, cap: T('Dla 4 hetmanów są dokładnie 2 ustawienia – obserwuj, jak algorytm cofa się z ślepych zaułków.', 'For 4 queens there are exactly 2 placements – watch the algorithm back out of dead ends.') }),
        EX(PLECAK + `

main
    wagi: int[] = [1, 3, 4, 5]
    ceny: int[] = [1, 4, 5, 7]
    print(plecak(wagi, ceny, 7))`, { fn: 'plecak', viz: { bars: ['dp'], ptr: ['c'] }, cap: T('dp rośnie z każdym przedmiotem; pętla od końca zapobiega dwukrotnemu wzięciu tego samego.', 'dp grows with every item; the backwards loop prevents taking the same item twice.') }),
        EX(LCS + `

main
    print(nwp("KAPIBARA", "KARABIN"))`, { fn: 'nwp', cap: T('Tabela dp wypełnia się wiersz po wierszu.', 'The dp table fills row by row.') }),
      ],
      tasks: [
        QZ(1, T('Na czym polega przeszukiwanie z nawrotami?', 'What is backtracking?'), [T('budujemy rozwiązanie krokami i cofamy się, gdy utkniemy', 'build the solution step by step and go back when stuck'), T('zawsze wybieramy najtańszy krok', 'always take the cheapest step'), T('sortujemy dane', 'sort the data'), T('dzielimy tablicę na pół', 'split the array in half')], T('Np. hetmany, sudoku, labirynt.', 'E.g. queens, sudoku, a maze.')),
        QZ(2, T('Czym programowanie dynamiczne różni się od zwykłej rekurencji?', 'How does dynamic programming differ from plain recursion?'), [T('zapamiętuje wyniki podproblemów i nie liczy ich ponownie', 'it stores subproblem results and does not recompute them'), T('nie używa tablic', 'it uses no arrays'), T('zawsze jest wolniejsze', 'it is always slower'), T('działa tylko na napisach', 'it only works on strings')], T('Każdy podproblem raz.', 'Each subproblem once.')),
        QZ(2, T('Na ile sposobów można ustawić 4 hetmany na szachownicy 4 × 4?', 'In how many ways can 4 queens be placed on a 4 × 4 board?'), ['2', '1', '4', '0'], T('Kolumny 1 3 0 2 oraz 2 0 3 1.', 'Columns 1 3 0 2 and 2 0 3 1.')),
        QZ(3, T('Jaki jest najdłuższy wspólny podciąg napisów „ABCBDAB” i „BDCABA” (długość)?', 'What is the LCS length of “ABCBDAB” and “BDCABA”?'), ['4', '3', '5', '6'], T('Np. BCBA.', 'E.g. BCBA.')),
        VAL(2, PLECAK, ['plecak', [1, 3, 4, 5], [1, 4, 5, 7], 7], ['7', '17', '12'], T('Przedmioty o wagach 3 i 4: 4 + 5 = 9.', 'Items of weights 3 and 4: 4 + 5 = 9.')),
        FN(3, T('Napisz funkcję <code>hetmany</code>(n, w, r): liczba ustawień n hetmanów (wywołanie: tablica w długości n, r = 0).', 'Write <code>hetmany</code>(n, w, r): the number of placements of n queens (call: an array w of length n, r = 0).'), HETMANY, 'hetmany', [[4, [0, 0, 0, 0], 0], [1, [0], 0], [5, [0, 0, 0, 0, 0], 0], [6, [0, 0, 0, 0, 0, 0], 0]]),
        FN(3, T('Napisz dynamiczny <code>plecak</code>(wagi, ceny, poj) – każdy przedmiot można wziąć najwyżej raz.', 'Write the DP <code>plecak</code>(wagi, ceny, poj) – each item at most once.'), PLECAK, 'plecak', [[[1, 3, 4, 5], [1, 4, 5, 7], 7], [[5], [10], 4], [[2, 2, 2], [3, 3, 3], 5], [[1, 2, 3], [6, 10, 12], 5]]),
        FN(3, T('Napisz funkcję <code>nwp</code>(a, b): długość najdłuższego wspólnego podciągu.', 'Write <code>nwp</code>(a, b): the length of the longest common subsequence.'), LCS, 'nwp', [['ABCBDAB', 'BDCABA'], ['KAPIBARA', 'KARABIN'], ['ABC', 'XYZ'], ['', 'ABC'], ['AAAA', 'AA']]),
        FN(3, T('Napisz funkcję <code>min_monet</code>(nom, k): najmniejsza liczba monet dla kwoty k (programowanie dynamiczne; zakładamy, że jest moneta 1).', 'Write <code>min_monet</code>(nom, k): the fewest coins for the amount k (dynamic programming; a coin 1 exists).'), `func min_monet(nom: int[], k: int) -> int
    dp: int[] = new int[k + 1]
    for x from 1 to k
        dp[x] = 1000000
        for j from 0 to len(nom) - 1
            if nom[j] <= x and dp[x - nom[j]] + 1 < dp[x]
                dp[x] = dp[x - nom[j]] + 1
    return dp[k]`, 'min_monet', [[[4, 3, 1], 6], [[5, 2, 1], 13], [[10, 6, 1], 12], [[1], 0]]),
        FN(2, T('Napisz funkcję <code>sciezki</code>(w, k): na ile sposobów można przejść z lewego górnego rogu siatki w × k do prawego dolnego, idąc tylko w prawo lub w dół (dynamicznie).', 'Write <code>sciezki</code>(w, k): in how many ways can you go from the top-left to the bottom-right of a w × k grid moving only right or down (by DP).'), `func sciezki(w: int, k: int) -> long
    dp: long[][] = new long[w][k]
    for i from 0 to w - 1
        for j from 0 to k - 1
            if i == 0 or j == 0
                dp[i][j] = 1
            else
                dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
    return dp[w - 1][k - 1]`, 'sciezki', [[2, 2], [3, 3], [1, 5], [10, 10], [17, 17]]),
        PROG(3, T('Wczytaj n i wypisz wszystkie ustawienia n hetmanów, każde w osobnej linii jako kolumny w[0] … w[n−1] rozdzielone spacjami, w kolejności znajdowania (nawroty); na końcu linię „razem: k”.', 'Read n and print all placements of n queens, one per line as columns w[0] … w[n−1] separated by spaces, in the order found (backtracking); finally the line “razem: k”.'), `func hetmany(n: int, w: int[], r: int) -> int
    if r == n
        for i from 0 to n - 1
            if i > 0
                write(" ")
            write(str(w[i]))
        print()
        return 1
    k: int = 0
    for c from 0 to n - 1
        ok: bool = true
        for i from 0 to r - 1
            if w[i] == c or abs(w[i] - c) == r - i
                ok = false
        if ok
            w[r] = c
            k += hetmany(n, w, r + 1)
    return k

main
    n: int = read_int()
    w: int[] = new int[n]
    k: int = hetmany(n, w, 0)
    print("razem: " + str(k))`, ['4\n', '5\n', '3\n']),
        FILL(3, T('Uzupełnij warunek ataku po przekątnej w problemie hetmanów.', 'Complete the diagonal attack condition of the queens problem.'), HETMANY.replace('            if w[i] == c or abs(w[i] - c) == r - i', '            if w[i] == c or __{abs(w[i] - c) == r - i}__') + `

main
    w: int[] = new int[6]
    print(hetmany(6, w, 0))`, T('Na tej samej przekątnej różnica kolumn równa się różnicy wierszy.', 'On the same diagonal the column difference equals the row difference.'), { alt: [['r - i == abs(w[i] - c)', 'abs(c - w[i]) == r - i']] }),
        BUG(3, PLECAK + `

main
    wagi: int[] = [2, 3]
    ceny: int[] = [3, 4]
    print(plecak(wagi, ceny, 6))`, '        for c from poj downto wagi[i]', '        for c from wagi[i] to poj', T('Pętla w górę pozwala wziąć ten sam przedmiot wiele razy – w plecaku 0/1 idziemy od końca.', 'An upward loop lets the same item be taken many times – for 0/1 knapsack go from the end.')),
      ],
    }),
  ],
});
