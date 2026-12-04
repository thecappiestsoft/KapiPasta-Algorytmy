// Dział 15: Sortowanie
const BABEL = `func babelkowe(t: int[], n: int)
    for i from 0 to n - 2
        for j from 0 to n - 2 - i
            if t[j] > t[j + 1]
                tmp: int = t[j]
                t[j] = t[j + 1]
                t[j + 1] = tmp`;
const WYBOR = `func wybieranie(t: int[], n: int)
    for i from 0 to n - 2
        m: int = i
        for j from i + 1 to n - 1
            if t[j] < t[m]
                m = j
        tmp: int = t[i]
        t[i] = t[m]
        t[m] = tmp`;
const WSTAW = `func wstawianie(t: int[], n: int)
    for i from 1 to n - 1
        x: int = t[i]
        j: int = i - 1
        while j >= 0 and t[j] > x
            t[j + 1] = t[j]
            j -= 1
        t[j + 1] = x`;
const SHELL = `func shell(t: int[], n: int)
    h: int = n / 2
    while h > 0
        for i from h to n - 1
            x: int = t[i]
            j: int = i
            while j >= h and t[j - h] > x
                t[j] = t[j - h]
                j -= h
            t[j] = x
        h = h / 2`;
const ZLICZ = `func zliczanie(t: int[], n: int, maks: int)
    ile: int[] = new int[maks + 1]
    for i from 0 to n - 1
        ile[t[i]] += 1
    k: int = 0
    for v from 0 to maks
        for r from 1 to ile[v]
            t[k] = v
            k += 1`;
const SCAL2 = `func scal(a: int[], b: int[]) -> int[]
    w: int[] = new int[len(a) + len(b)]
    i: int = 0
    j: int = 0
    k: int = 0
    while i < len(a) and j < len(b)
        if a[i] <= b[j]
            w[k] = a[i]
            i += 1
        else
            w[k] = b[j]
            j += 1
        k += 1
    while i < len(a)
        w[k] = a[i]
        i += 1
        k += 1
    while j < len(b)
        w[k] = b[j]
        j += 1
        k += 1
    return w`;
const MERGE = `func scalanie(t: int[], lewy: int, prawy: int)
    if lewy >= prawy
        return
    s: int = (lewy + prawy) / 2
    scalanie(t, lewy, s)
    scalanie(t, s + 1, prawy)
    pom: int[] = new int[prawy - lewy + 1]
    i: int = lewy
    j: int = s + 1
    k: int = 0
    while i <= s or j <= prawy
        if j > prawy or (i <= s and t[i] <= t[j])
            pom[k] = t[i]
            i += 1
        else
            pom[k] = t[j]
            j += 1
        k += 1
    for q from 0 to k - 1
        t[lewy + q] = pom[q]`;
const QUICK = `func szybkie(t: int[], lewy: int, prawy: int)
    if lewy >= prawy
        return
    piwot: int = t[prawy]
    g: int = lewy
    for i from lewy to prawy - 1
        if t[i] < piwot
            tmp: int = t[i]
            t[i] = t[g]
            t[g] = tmp
            g += 1
    tmp2: int = t[g]
    t[g] = t[prawy]
    t[prawy] = tmp2
    szybkie(t, lewy, g - 1)
    szybkie(t, g + 1, prawy)`;
const KOPIEC = `func przesiej(t: int[], n: int, i: int)
    while 2 * i + 1 < n
        m: int = 2 * i + 1
        if m + 1 < n and t[m + 1] > t[m]
            m += 1
        if t[i] >= t[m]
            return
        tmp: int = t[i]
        t[i] = t[m]
        t[m] = tmp
        i = m

func kopcowanie(t: int[], n: int)
    for i from n / 2 - 1 downto 0
        przesiej(t, n, i)
    for k from n - 1 downto 1
        tmp: int = t[0]
        t[0] = t[k]
        t[k] = tmp
        przesiej(t, k, 0)`;
const SORT_MAIN = (fn, call) => `

main
    t: int[] = [29, 10, 14, 37, 13, 5, 41, 22]
    ${call || fn + '(t, len(t))'}
    for i from 0 to len(t) - 1
        write(str(t[i]) + " ")
    print()`;
// przypadki dla funkcji sortujących w miejscu (pokazujemy tablicę po sortowaniu)
const SC = (...arrs) => arrs.map(a => ({ a: [a, a.length], show: 0 }));
const SCR = (...arrs) => arrs.map(a => ({ a: [a, 0, a.length - 1], show: 0 }));
const DANE = [[29, 10, 14, 37, 13, 5], [1, 2, 3, 4], [4, 3, 2, 1], [7], [5, 1, 5, 1, 5], [-3, 8, 0, -10, 2]];
CH({
  id: 'sort', icon: { neutral: '📊', bilety: '🎟️', odkrywca: '🗿', plywak: '🏅' },
  name: { neutral: T('Sortowanie', 'Sorting'), bilety: T('Porządek w kolejce do kasy: sortowanie', 'Order in the ticket queue: sorting'), odkrywca: T('Katalogowanie znalezisk: sortowanie', 'Cataloguing finds: sorting'), plywak: T('Ranking zawodników: sortowanie', 'Ranking the swimmers: sorting') },
  topic: T('sortowanie bąbelkowe, przez wybieranie, przez wstawianie, Shella, przez zliczanie, kubełkowe, scalanie tablic, przez scalanie, szybkie, przez kopcowanie; „dziel i zwyciężaj”; złożoność i stabilność', 'bubble, selection, insertion, Shell, counting, bucket sort, merging arrays, merge sort, quicksort, heap sort; divide and conquer; complexity and stability'),
  lessons: [
    LES('so-proste', T('Sortowanie bąbelkowe, przez wybieranie i wstawianie', 'Bubble, selection and insertion sort'), {
      theory: T(`<p><b>Sortowanie bąbelkowe</b>: porównujemy sąsiadów i zamieniamy, gdy są w złej kolejności. Po każdym przebiegu największy element „wypływa” na koniec.</p>
${REPR(BABEL, { fn: 'babelkowe' })}
<p><b>Sortowanie przez wybieranie</b>: znajdź najmniejszy element w nieposortowanej części i zamień go z pierwszym jej elementem.</p>
${REPR(WYBOR, { fn: 'wybieranie' })}
<p><b>Sortowanie przez wstawianie</b>: bierzemy kolejny element i wsuwamy go w odpowiednie miejsce posortowanej części (jak karty w ręce). Bardzo szybkie dla danych prawie posortowanych.</p>
${REPR(WSTAW, { fn: 'wstawianie' })}
${TABLE(['Algorytm', 'Złożoność', 'Stabilny?'], [['bąbelkowe', 'O(n²)', 'tak'], ['przez wybieranie', 'O(n²)', 'nie'], ['przez wstawianie', 'O(n²), dla posortowanych O(n)', 'tak']])}
${KEY('Sortowanie jest <b>stabilne</b>, gdy równe elementy zachowują swoją pierwotną kolejność.')}`,
      `<p><b>Bubble sort</b>: compare neighbours and swap them when they are in the wrong order. After each pass the largest element “bubbles up” to the end.</p>
${REPR(BABEL, { fn: 'babelkowe' })}
<p><b>Selection sort</b>: find the smallest element of the unsorted part and swap it with that part’s first element.</p>
${REPR(WYBOR, { fn: 'wybieranie' })}
<p><b>Insertion sort</b>: take the next element and slide it into its place in the sorted part (like cards in your hand). Very fast for almost sorted data.</p>
${REPR(WSTAW, { fn: 'wstawianie' })}
${TABLE(['Algorithm', 'Complexity', 'Stable?'], [['bubble', 'O(n²)', 'yes'], ['selection', 'O(n²)', 'no'], ['insertion', 'O(n²), sorted input O(n)', 'yes']])}
${KEY('A sort is <b>stable</b> when equal elements keep their original order.')}`),
      ex: [
        EX(BABEL + SORT_MAIN('babelkowe'), { fn: 'babelkowe', viz: { bars: ['t'], ptr: ['j', 'i'] }, cap: T('Bąbelki: sąsiednie słupki zamieniają się, największy wędruje na koniec.', 'Bubbles: neighbouring bars swap, the largest travels to the end.') }),
        EX(WYBOR + SORT_MAIN('wybieranie'), { fn: 'wybieranie', viz: { bars: ['t'], ptr: ['i', 'j', 'm'] }, cap: T('m wskazuje dotychczasowe minimum – na końcu przebiegu trafia na pozycję i.', 'm points at the minimum so far – at the end of a pass it goes to position i.') }),
        EX(WSTAW + SORT_MAIN('wstawianie'), { fn: 'wstawianie', viz: { bars: ['t'], ptr: ['i', 'j'] }, cap: T('Element x przesuwa się w lewo, aż trafi na mniejszy.', 'The element x moves left until it meets a smaller one.') }),
      ],
      tasks: [
        QZ(1, T('Jaką złożoność ma sortowanie bąbelkowe?', 'What is the complexity of bubble sort?'), ['O(n²)', 'O(n log n)', 'O(n)', 'O(log n)'], T('Dwie zagnieżdżone pętle po ok. n.', 'Two nested loops of about n.')),
        QZ(1, T('Który element trafia na swoje miejsce po pierwszym przebiegu sortowania bąbelkowego (rosnąco)?', 'Which element is in place after the first bubble sort pass (ascending)?'), [T('największy – na końcu', 'the largest – at the end'), T('najmniejszy – na początku', 'the smallest – at the start'), T('środkowy', 'the middle one'), T('żaden', 'none')], T('Największy „wypływa” jak bąbel.', 'The largest bubbles up.')),
        QZ(2, T('Które sortowanie jest najszybsze dla tablicy już prawie posortowanej?', 'Which sort is the fastest for an almost sorted array?'), [T('przez wstawianie', 'insertion'), T('przez wybieranie', 'selection'), T('bąbelkowe bez przerywania', 'bubble without early stop'), T('wszystkie tak samo', 'all the same')], T('Wstawianie prawie nic nie przesuwa – blisko O(n).', 'Insertion hardly moves anything – close to O(n).')),
        QZ(2, T('Co znaczy, że sortowanie jest stabilne?', 'What does a stable sort mean?'), [T('równe elementy zachowują kolejność', 'equal elements keep their order'), T('zawsze działa w O(n)', 'it always runs in O(n)'), T('nie używa pamięci', 'it uses no memory'), T('nigdy się nie zawiesza', 'it never hangs')], T('Ważne np. przy sortowaniu po kilku kluczach.', 'Important e.g. when sorting by several keys.')),
        QZ(3, T('Tablica [5, 1, 4, 2]. Jak wygląda po PIERWSZYM przebiegu sortowania przez wybieranie?', 'The array [5, 1, 4, 2]. What does it look like after the FIRST selection pass?'), ['1 5 4 2', '1 4 2 5', '1 2 4 5', '5 1 2 4'], T('Minimum 1 zamienia się z t[0] = 5.', 'The minimum 1 swaps with t[0] = 5.')),
        OUT(2, BABEL.replace('for i from 0 to n - 2', 'for i from 0 to 0') + `

main
    t: int[] = [5, 1, 4, 2]
    babelkowe(t, 4)
    for i from 0 to 3
        write(str(t[i]) + " ")
    print()`, ['1 2 4 5', '1 5 4 2', '5 1 4 2'], T('Jeden przebieg: 5↔1, 5↔4, 5↔2 → 1 4 2 5.', 'One pass: 5↔1, 5↔4, 5↔2 → 1 4 2 5.')),
        FN(1, T('Napisz sortowanie bąbelkowe <code>babelkowe</code>(t, n) rosnąco.', 'Write bubble sort <code>babelkowe</code>(t, n) ascending.'), BABEL, 'babelkowe', SC(...DANE)),
        FN(1, T('Napisz sortowanie przez wybieranie <code>wybieranie</code>(t, n).', 'Write selection sort <code>wybieranie</code>(t, n).'), WYBOR, 'wybieranie', SC(...DANE)),
        FN(2, T('Napisz sortowanie przez wstawianie <code>wstawianie</code>(t, n).', 'Write insertion sort <code>wstawianie</code>(t, n).'), WSTAW, 'wstawianie', SC(...DANE)),
        FN(2, T('Napisz sortowanie bąbelkowe <code>malejaco</code>(t, n) – od największego.', 'Write bubble sort <code>malejaco</code>(t, n) – largest first.'), BABEL.replace('babelkowe', 'malejaco').replace('t[j] > t[j + 1]', 't[j] < t[j + 1]'), 'malejaco', SC(...DANE)),
        FN(3, T('Napisz ulepszone bąbelkowe <code>babel_stop</code>(t, n), które zwraca liczbę wykonanych przebiegów i kończy, gdy w przebiegu nie było zamiany.', 'Write improved bubble sort <code>babel_stop</code>(t, n) returning the number of passes made and stopping when a pass had no swap.'), `func babel_stop(t: int[], n: int) -> int
    przebiegi: int = 0
    zamiana: bool = true
    while zamiana
        zamiana = false
        przebiegi += 1
        for j from 0 to n - 2
            if t[j] > t[j + 1]
                tmp: int = t[j]
                t[j] = t[j + 1]
                t[j + 1] = tmp
                zamiana = true
    return przebiegi`, 'babel_stop', [[[1, 2, 3, 4], 4], [[2, 1, 3, 4], 4], [[4, 3, 2, 1], 4], [[7], 1]]),
        FN(3, T('Napisz funkcję <code>ile_zamian</code>: ile zamian wykona sortowanie bąbelkowe tablicy (to liczba inwersji).', 'Write <code>ile_zamian</code>: how many swaps bubble sort makes (the number of inversions).'), `func ile_zamian(t: int[], n: int) -> int
    k: int = 0
    for i from 0 to n - 2
        for j from 0 to n - 2 - i
            if t[j] > t[j + 1]
                tmp: int = t[j]
                t[j] = t[j + 1]
                t[j + 1] = tmp
                k += 1
    return k`, 'ile_zamian', [[[1, 2, 3, 4], 4], [[4, 3, 2, 1], 4], [[5, 1, 4, 2], 4], [[7], 1]]),
        ORDER(2, T('Ułóż sortowanie przez wstawianie.', 'Put insertion sort in order.'), WSTAW, 'pseudo', 'code', T('Weź x, przesuwaj większe w prawo, wstaw x.', 'Take x, shift larger ones right, insert x.'), { fn: 'wstawianie' }),
        FILL(2, T('Uzupełnij warunek zamiany w sortowaniu bąbelkowym.', 'Fill in the swap condition of bubble sort.'), BABEL.replace('            if t[j] > t[j + 1]', '            if __{t[j] > t[j + 1]}__') + SORT_MAIN('babelkowe'), T('Zamieniamy, gdy lewy jest większy od prawego.', 'Swap when the left one is bigger than the right.'), { alt: [['t[j + 1] < t[j]']] }),
        BUG(2, WSTAW + SORT_MAIN('wstawianie'), '        while j >= 0 and t[j] > x', '        while j > 0 and t[j] > x', T('Warunek j > 0 nigdy nie porównuje x z t[0] – najmniejszy element nie trafi na początek.', 'The condition j > 0 never compares x with t[0] – the smallest element never reaches the front.')),
      ],
    }),
    LES('so-shell', T('Sortowanie Shella, przez zliczanie i kubełkowe', 'Shell, counting and bucket sort'), {
      theory: T(`<p><b>Sortowanie Shella</b> to wstawianie z „odstępem” h: najpierw sortujemy elementy odległe o h, potem zmniejszamy h aż do 1. Duże elementy szybko przeskakują daleko.</p>
${REPR(SHELL, { fn: 'shell', only: ['code', 'pseudo'] })}
<p><b>Sortowanie przez zliczanie</b> działa dla liczb całkowitych z małego zakresu 0…maks: liczymy, ile razy wystąpiła każda wartość, i wypisujemy je po kolei. Złożoność O(n + maks) – <b>bez porównywania</b> elementów!</p>
${REPR(ZLICZ, { fn: 'zliczanie' })}
<p><b>Sortowanie kubełkowe</b>: dzielimy zakres wartości na kubełki (np. 0–9, 10–19, …), wrzucamy każdą liczbę do swojego kubełka, sortujemy kubełki osobno (np. przez wstawianie) i łączymy. Dla równomiernie rozłożonych danych działa w czasie bliskim O(n).</p>`,
      `<p><b>Shell sort</b> is insertion with a “gap” h: first sort elements h apart, then shrink h down to 1. Large elements quickly jump far.</p>
${REPR(SHELL, { fn: 'shell', only: ['code', 'pseudo'] })}
<p><b>Counting sort</b> works for integers in a small range 0…max: count how many times each value occurs and write them out in order. Complexity O(n + max) – <b>without comparing</b> elements!</p>
${REPR(ZLICZ, { fn: 'zliczanie' })}
<p><b>Bucket sort</b>: split the range into buckets (e.g. 0–9, 10–19, …), put every number into its bucket, sort each bucket (e.g. by insertion) and join them. For evenly spread data it runs close to O(n).</p>`),
      ex: [
        EX(SHELL + SORT_MAIN('shell'), { fn: 'shell', viz: { bars: ['t'], ptr: ['i', 'j', 'h'] }, cap: T('Odstępy h = 4, 2, 1 – pod koniec tablica jest już prawie posortowana.', 'Gaps h = 4, 2, 1 – near the end the array is almost sorted.') }),
        EX(ZLICZ + `

main
    t: int[] = [3, 1, 4, 1, 5, 2, 3, 0, 5, 3]
    zliczanie(t, len(t), 5)
    for i from 0 to len(t) - 1
        write(str(t[i]) + " ")
    print()`, { fn: 'zliczanie', viz: { bars: ['t'], ptr: ['k'] }, cap: T('Tablica ile zlicza wystąpienia wartości 0…5.', 'The array ile counts values 0…5.') }),
      ],
      tasks: [
        QZ(1, T('Kiedy można użyć sortowania przez zliczanie?', 'When can counting sort be used?'), [T('dla liczb całkowitych z niewielkiego zakresu', 'for integers from a small range'), T('dla dowolnych liczb rzeczywistych', 'for any real numbers'), T('tylko dla napisów', 'only for strings'), T('tylko dla posortowanych tablic', 'only for sorted arrays')], T('Potrzebna tablica liczników o rozmiarze zakresu.', 'It needs a counter array the size of the range.')),
        QZ(2, T('Jaką złożoność ma sortowanie przez zliczanie dla n liczb z zakresu 0…k?', 'What is the complexity of counting sort for n numbers in 0…k?'), ['O(n + k)', 'O(n²)', 'O(n log n)', 'O(k²)'], T('Jedno przejście po danych i jedno po licznikach.', 'One pass over the data and one over the counters.')),
        QZ(2, T('Jaki ostatni odstęp h musi mieć sortowanie Shella?', 'What final gap h must Shell sort use?'), ['1', '0', 'n', 'n / 2'], T('h = 1 to zwykłe sortowanie przez wstawianie – gwarantuje wynik.', 'h = 1 is plain insertion sort – it guarantees the result.')),
        QZ(3, T('Do którego kubełka (0–9, 10–19, …, 90–99) trafi liczba 47?', 'Which bucket (0–9, 10–19, …, 90–99) does 47 go to?'), [T('nr 4 (40–49)', 'no. 4 (40–49)'), T('nr 7', 'no. 7'), T('nr 47', 'no. 47'), T('nr 5', 'no. 5')], T('Numer kubełka = 47 div 10 = 4.', 'Bucket number = 47 div 10 = 4.')),
        FN(2, T('Napisz sortowanie przez zliczanie <code>zliczanie</code>(t, n, maks) dla liczb 0…maks.', 'Write counting sort <code>zliczanie</code>(t, n, maks) for numbers 0…maks.'), ZLICZ, 'zliczanie', [{ a: [[3, 1, 4, 1, 5, 2, 3, 0, 5, 3], 10, 5], show: 0 }, { a: [[0, 0, 0], 3, 0], show: 0 }, { a: [[9, 1], 2, 9], show: 0 }, { a: [[2, 7, 2, 7, 1], 5, 7], show: 0 }]),
        FN(2, T('Napisz funkcję <code>histogram</code>: zwraca tablicę liczników wystąpień wartości 0…maks.', 'Write <code>histogram</code>: returns the array of counts of values 0…maks.'), `func histogram(t: int[], maks: int) -> int[]
    ile: int[] = new int[maks + 1]
    for i from 0 to len(t) - 1
        ile[t[i]] += 1
    return ile`, 'histogram', [[[3, 1, 4, 1, 5, 2, 3, 0, 5, 3], 5], [[0, 0], 2], [[6], 6]]),
        FN(3, T('Napisz sortowanie Shella <code>shell</code>(t, n) z odstępami n/2, n/4, …, 1.', 'Write Shell sort <code>shell</code>(t, n) with gaps n/2, n/4, …, 1.'), SHELL, 'shell', SC(...DANE)),
        FN(3, T('Napisz funkcję <code>oceny</code>: posortuj malejąco oceny 1–6 metodą zliczania.', 'Write <code>oceny</code>: sort grades 1–6 in descending order with counting sort.'), `func oceny(t: int[], n: int)
    ile: int[] = new int[7]
    for i from 0 to n - 1
        ile[t[i]] += 1
    k: int = 0
    for v from 6 downto 1
        for r from 1 to ile[v]
            t[k] = v
            k += 1`, 'oceny', SC([3, 5, 1, 6, 5, 2], [1, 1], [6, 1, 6, 1], [4])),
        PROG(2, T('Wczytaj n, potem n liczb 0–9 (każda w osobnej linii) i wypisz je posortowane rosnąco w jednej linii, rozdzielone spacjami – przez zliczanie.', 'Read n, then n numbers 0–9 (one per line) and print them sorted ascending on one line, separated by spaces – by counting.'), `main
    n: int = read_int()
    ile: int[] = new int[10]
    for i from 1 to n
        x: int = read_int()
        ile[x] += 1
    pierwszy: bool = true
    for v from 0 to 9
        for r from 1 to ile[v]
            if not pierwszy
                write(" ")
            write(str(v))
            pierwszy = false
    print()`, ['5\n3\n1\n4\n1\n5\n', '3\n0\n0\n0\n', '4\n9\n8\n7\n6\n']),
        FILL(2, T('Uzupełnij zliczanie wystąpień.', 'Complete counting occurrences.'), ZLICZ.replace('        ile[t[i]] += 1', '        ile[__{t[i]}__] += 1') + `

main
    t: int[] = [3, 1, 4, 1, 5, 2]
    zliczanie(t, len(t), 5)
    for i from 0 to len(t) - 1
        write(str(t[i]) + " ")
    print()`, T('Indeksem licznika jest sama wartość elementu.', 'The counter index is the element’s value.')),
        BUG(3, SHELL + SORT_MAIN('shell'), '        h = h / 2', '        h = h - 2', T('Odstęp musi skończyć się na 1; przy odejmowaniu 2 może przeskoczyć z 2 na 0 i pominąć h = 1… albo nigdy nie dojść do zera.', 'The gap must end at 1; subtracting 2 can jump from 2 to 0 and skip h = 1… or never reach zero.')),
      ],
    }),
    LES('so-dziel', T('Sortowanie przez scalanie i szybkie (dziel i zwyciężaj)', 'Merge sort and quicksort (divide and conquer)'), {
      theory: T(`<p>Metoda <b>„dziel i zwyciężaj”</b>: podziel problem na mniejsze części, rozwiąż je (rekurencyjnie) i połącz wyniki.</p>
<p><b>Scalanie dwóch posortowanych tablic</b>: porównujemy pierwsze nieużyte elementy obu tablic i mniejszy przepisujemy do wyniku – O(n + m).</p>
${REPR(SCAL2, { fn: 'scal', only: ['code', 'pseudo'] })}
<p><b>Sortowanie przez scalanie</b> (<i>merge sort</i>): podziel tablicę na połowy, posortuj każdą rekurencyjnie i scal. Zawsze O(n log n), stabilne, ale potrzebuje dodatkowej tablicy.</p>
${REPR(MERGE, { fn: 'scalanie', only: ['code', 'pseudo'] })}
<p><b>Sortowanie szybkie</b> (<i>quicksort</i>): wybierz <b>piwot</b>, przenieś mniejsze elementy na lewo, większe na prawo i posortuj obie części rekurencyjnie. Średnio O(n log n), w najgorszym przypadku (zły piwot) O(n²); w praktyce zwykle najszybsze.</p>
${REPR(QUICK, { fn: 'szybkie', only: ['code', 'pseudo'] })}`,
      `<p><b>Divide and conquer</b>: split the problem into smaller parts, solve them (recursively) and combine the results.</p>
<p><b>Merging two sorted arrays</b>: compare the first unused elements of both and copy the smaller to the result – O(n + m).</p>
${REPR(SCAL2, { fn: 'scal', only: ['code', 'pseudo'] })}
<p><b>Merge sort</b>: split the array into halves, sort each recursively and merge. Always O(n log n), stable, but needs an extra array.</p>
${REPR(MERGE, { fn: 'scalanie', only: ['code', 'pseudo'] })}
<p><b>Quicksort</b>: choose a <b>pivot</b>, move smaller elements to its left, larger to its right and sort both parts recursively. On average O(n log n), in the worst case (bad pivot) O(n²); usually the fastest in practice.</p>
${REPR(QUICK, { fn: 'szybkie', only: ['code', 'pseudo'] })}`),
      ex: [
        EX(MERGE + SORT_MAIN('scalanie', 'scalanie(t, 0, len(t) - 1)'), { fn: 'scalanie', viz: { bars: ['t'], ptr: ['lewy', 's', 'prawy'] }, cap: T('Najpierw dzielimy aż do pojedynczych elementów, potem scalamy coraz większe posortowane kawałki.', 'First split down to single elements, then merge ever bigger sorted pieces.') }),
        EX(QUICK + SORT_MAIN('szybkie', 'szybkie(t, 0, len(t) - 1)'), { fn: 'szybkie', viz: { bars: ['t'], ptr: ['lewy', 'g', 'i', 'prawy'] }, cap: T('Piwot to ostatni element przedziału; g oddziela elementy mniejsze od piwota.', 'The pivot is the last element of the range; g separates the elements smaller than the pivot.') }),
      ],
      tasks: [
        QZ(1, T('Na czym polega metoda „dziel i zwyciężaj”?', 'What is divide and conquer?'), [T('dzielimy problem na mniejsze, rozwiązujemy je i łączymy wyniki', 'split the problem, solve the parts and combine the results'), T('sprawdzamy wszystkie możliwości', 'try all possibilities'), T('wybieramy zawsze najlepszy krok lokalnie', 'always take the locally best step'), T('losujemy rozwiązanie', 'guess a random solution')], T('Np. sortowanie przez scalanie, szybkie, wyszukiwanie binarne.', 'E.g. merge sort, quicksort, binary search.')),
        QZ(2, T('Jaką złożoność ma sortowanie przez scalanie?', 'What is the complexity of merge sort?'), ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'], T('log n poziomów podziału, na każdym scalanie O(n).', 'log n levels of splitting, O(n) merging on each.')),
        QZ(2, T('Kiedy sortowanie szybkie działa najgorzej (O(n²))?', 'When does quicksort run worst (O(n²))?'), [T('gdy piwot jest zawsze najmniejszy lub największy', 'when the pivot is always the smallest or largest'), T('gdy tablica jest losowa', 'when the array is random'), T('gdy wszystkie liczby są różne', 'when all numbers differ'), T('nigdy', 'never')], T('Np. piwot = ostatni element dla tablicy już posortowanej.', 'E.g. pivot = the last element for an already sorted array.')),
        QZ(3, T('Które sortowanie ZAWSZE ma złożoność O(n log n), ale potrzebuje dodatkowej tablicy?', 'Which sort is ALWAYS O(n log n) but needs an extra array?'), [T('przez scalanie', 'merge sort'), T('szybkie', 'quicksort'), T('bąbelkowe', 'bubble'), T('przez wstawianie', 'insertion')], T('Scalanie przepisuje elementy do tablicy pomocniczej.', 'Merging copies elements into a helper array.')),
        VAL(2, SCAL2, ['scal', [1, 4, 9], [2, 3, 10]], ['1 4 9 2 3 10', '1 2 3 4 9', '10 9 4 3 2 1'], T('Zawsze bierzemy mniejszy z początków: 1 2 3 4 9 10.', 'Always take the smaller of the fronts: 1 2 3 4 9 10.')),
        FN(2, T('Napisz funkcję <code>scal</code>: scal dwie posortowane tablice w jedną posortowaną.', 'Write <code>scal</code>: merge two sorted arrays into one sorted array.'), SCAL2, 'scal', [[[1, 4, 9], [2, 3, 10]], [[], [1, 2]], [[5], []], [[1, 1, 2], [1, 3]]]),
        FN(3, T('Napisz sortowanie przez scalanie <code>scalanie</code>(t, lewy, prawy).', 'Write merge sort <code>scalanie</code>(t, lewy, prawy).'), MERGE, 'scalanie', SCR(...DANE)),
        FN(3, T('Napisz sortowanie szybkie <code>szybkie</code>(t, lewy, prawy) (piwot = ostatni element).', 'Write quicksort <code>szybkie</code>(t, lewy, prawy) (pivot = the last element).'), QUICK, 'szybkie', SCR(...DANE)),
        FN(3, T('Napisz funkcję <code>podzial</code>: podział Lomuto przedziału lewy…prawy względem piwota t[prawy]; zwróć końcową pozycję piwota.', 'Write <code>podzial</code>: Lomuto partition of lewy…prawy around the pivot t[prawy]; return the pivot’s final position.'), `func podzial(t: int[], lewy: int, prawy: int) -> int
    piwot: int = t[prawy]
    g: int = lewy
    for i from lewy to prawy - 1
        if t[i] < piwot
            tmp: int = t[i]
            t[i] = t[g]
            t[g] = tmp
            g += 1
    tmp2: int = t[g]
    t[g] = t[prawy]
    t[prawy] = tmp2
    return g`, 'podzial', [[[29, 10, 14, 37, 13, 22], 0, 5], [[1, 2, 3], 0, 2], [[3, 2, 1], 0, 2], [[5], 0, 0]]),
        FN(3, T('Napisz funkcję <code>wspolne</code>: liczba wartości wspólnych dwóch posortowanych rosnąco tablic bez powtórzeń (metodą scalania, O(n + m)).', 'Write <code>wspolne</code>: the number of common values of two ascending arrays without repeats (merge-style, O(n + m)).'), `func wspolne(a: int[], b: int[]) -> int
    i: int = 0
    j: int = 0
    k: int = 0
    while i < len(a) and j < len(b)
        if a[i] == b[j]
            k += 1
            i += 1
            j += 1
        elif a[i] < b[j]
            i += 1
        else
            j += 1
    return k`, 'wspolne', [[[1, 3, 5, 7], [3, 4, 5, 6, 7]], [[1, 2], [3, 4]], [[], [1]], [[2, 4, 6], [2, 4, 6]]]),
        MATCH(2, T('Który kod to sortowanie przez scalanie?', 'Which code is merge sort?'), MERGE + SORT_MAIN('scalanie', 'scalanie(t, 0, len(t) - 1)'), [QUICK + SORT_MAIN('szybkie', 'szybkie(t, 0, len(t) - 1)'), WSTAW + SORT_MAIN('wstawianie')], 'pseudo', 'code', T('Dzieli w połowie (s) i scala przez tablicę pomocniczą.', 'It splits in the middle (s) and merges through a helper array.'), { sameOk: true }),
        FILL(3, T('Uzupełnij wywołania rekurencyjne sortowania szybkiego.', 'Fill in quicksort’s recursive calls.'), QUICK.replace('    szybkie(t, lewy, g - 1)\n    szybkie(t, g + 1, prawy)', '    szybkie(t, lewy, __{g - 1}__)\n    szybkie(t, __{g + 1}__, prawy)') + SORT_MAIN('szybkie', 'szybkie(t, 0, len(t) - 1)'), T('Piwot stoi już na miejscu g – sortujemy części po obu jego stronach.', 'The pivot is already at g – sort the parts on both sides.')),
        BUG(3, SCAL2 + `

main
    a: int[] = [1, 4, 9]
    b: int[] = [2, 3, 10, 11]
    w: int[] = scal(a, b)
    for i from 0 to len(w) - 1
        write(str(w[i]) + " ")
    print()`, '    while j < len(b)', '    while j < len(a)', T('Resztę tablicy b kopiujemy, dopóki j < len(b).', 'Copy the rest of b while j < len(b).')),
      ],
    }),
    LES('so-kopiec', T('Sortowanie przez kopcowanie, porównanie metod', 'Heap sort, comparing the methods'), {
      theory: T(`<p><b>Kopiec</b> (max) to drzewo binarne zapisane w tablicy: dzieci elementu i są na pozycjach 2i + 1 i 2i + 2, a każdy rodzic jest ≥ od swoich dzieci. Największy element jest więc w t[0].</p>
<p><b>Sortowanie przez kopcowanie</b>: zbuduj kopiec, a potem n − 1 razy zamień korzeń (maksimum) z ostatnim elementem kopca, zmniejsz kopiec o 1 i <b>przesiej</b> nowy korzeń w dół. Zawsze O(n log n) i bez dodatkowej tablicy.</p>
${REPR(KOPIEC, { fn: 'kopcowanie', only: ['code', 'pseudo'] })}
${TABLE(['Algorytm', 'Średnio', 'Najgorzej', 'Pamięć', 'Stabilny'], [['bąbelkowe / wybieranie / wstawianie', 'O(n²)', 'O(n²)', 'O(1)', 'tak / nie / tak'], ['Shella', 'ok. O(n^1,3)', 'O(n²)', 'O(1)', 'nie'], ['przez zliczanie', 'O(n + k)', 'O(n + k)', 'O(k)', 'tak'], ['przez scalanie', 'O(n log n)', 'O(n log n)', 'O(n)', 'tak'], ['szybkie', 'O(n log n)', 'O(n²)', 'O(log n)', 'nie'], ['przez kopcowanie', 'O(n log n)', 'O(n log n)', 'O(1)', 'nie']])}`,
      `<p>A (max) <b>heap</b> is a binary tree stored in an array: the children of i are at 2i + 1 and 2i + 2, and every parent is ≥ its children. So the largest element is t[0].</p>
<p><b>Heap sort</b>: build a heap, then n − 1 times swap the root (the maximum) with the last heap element, shrink the heap by 1 and <b>sift</b> the new root down. Always O(n log n) and without an extra array.</p>
${REPR(KOPIEC, { fn: 'kopcowanie', only: ['code', 'pseudo'] })}
${TABLE(['Algorithm', 'Average', 'Worst', 'Memory', 'Stable'], [['bubble / selection / insertion', 'O(n²)', 'O(n²)', 'O(1)', 'yes / no / yes'], ['Shell', 'about O(n^1.3)', 'O(n²)', 'O(1)', 'no'], ['counting', 'O(n + k)', 'O(n + k)', 'O(k)', 'yes'], ['merge', 'O(n log n)', 'O(n log n)', 'O(n)', 'yes'], ['quick', 'O(n log n)', 'O(n²)', 'O(log n)', 'no'], ['heap', 'O(n log n)', 'O(n log n)', 'O(1)', 'no']])}`),
      ex: [
        EX(KOPIEC + SORT_MAIN('kopcowanie'), { fn: 'kopcowanie', viz: { bars: ['t'], ptr: ['i', 'm', 'k'] }, cap: T('Najpierw budowa kopca (maksimum na początku), potem maksimum wędruje na koniec.', 'First the heap is built (the maximum at the front), then the maximum goes to the end.') }),
      ],
      tasks: [
        QZ(1, T('Gdzie w kopcu typu max jest największy element?', 'Where is the largest element of a max heap?'), [T('w korzeniu, t[0]', 'at the root, t[0]'), T('na końcu tablicy', 'at the end of the array'), T('w środku', 'in the middle'), T('w dowolnym miejscu', 'anywhere')], T('Każdy rodzic ≥ dzieci, więc korzeń jest maksimum.', 'Every parent ≥ children, so the root is the maximum.')),
        QZ(2, T('Na jakich pozycjach są dzieci elementu t[3] w kopcu?', 'Where are the children of t[3] in a heap?'), ['7 i 8', '6 i 7', '4 i 5', '1 i 2'], T('2·3 + 1 = 7, 2·3 + 2 = 8.', '2·3 + 1 = 7, 2·3 + 2 = 8.')),
        QZ(2, T('Które sortowanie ma O(n log n) w najgorszym przypadku i nie potrzebuje dodatkowej tablicy?', 'Which sort is O(n log n) worst case and needs no extra array?'), [T('przez kopcowanie', 'heap sort'), T('przez scalanie', 'merge sort'), T('szybkie', 'quicksort'), T('bąbelkowe', 'bubble sort')], T('Scalanie potrzebuje pamięci, szybkie ma najgorszy przypadek O(n²).', 'Merge needs memory, quicksort’s worst case is O(n²).')),
        QZ(3, T('Masz posortować milion liczb z zakresu 0–100. Co wybierzesz?', 'You need to sort a million numbers from 0–100. What do you choose?'), [T('sortowanie przez zliczanie', 'counting sort'), T('bąbelkowe', 'bubble sort'), T('przez wybieranie', 'selection sort'), T('przez wstawianie', 'insertion sort')], T('Mały zakres – O(n + 100).', 'A small range – O(n + 100).')),
        FN(2, T('Napisz funkcję <code>czy_kopiec</code>: czy tablica jest kopcem typu max.', 'Write <code>czy_kopiec</code>: is the array a max heap.'), `func czy_kopiec(t: int[]) -> bool
    n: int = len(t)
    for i from 1 to n - 1
        if t[(i - 1) / 2] < t[i]
            return false
    return true`, 'czy_kopiec', [[[9, 7, 8, 3, 5, 6]], [[9, 7, 8, 10]], [[1]], [[5, 5, 5]]]),
        FN(3, T('Napisz sortowanie przez kopcowanie: funkcje <code>przesiej</code>(t, n, i) i <code>kopcowanie</code>(t, n).', 'Write heap sort: the functions <code>przesiej</code>(t, n, i) and <code>kopcowanie</code>(t, n).'), KOPIEC, 'kopcowanie', SC(...DANE)),
        FN(3, T('Napisz funkcję <code>k_najwiekszy</code>: k-ty największy element (k ≥ 1) – posortuj kopię tablicy dowolną metodą.', 'Write <code>k_najwiekszy</code>: the k-th largest element (k ≥ 1) – sort a copy with any method.'), `func k_najwiekszy(t: int[], k: int) -> int
    n: int = len(t)
    c: int[] = new int[n]
    for i from 0 to n - 1
        c[i] = t[i]
    for i from 1 to n - 1
        x: int = c[i]
        j: int = i - 1
        while j >= 0 and c[j] < x
            c[j + 1] = c[j]
            j -= 1
        c[j + 1] = x
    return c[k - 1]`, 'k_najwiekszy', [[[29, 10, 14, 37, 13], 1], [[29, 10, 14, 37, 13], 3], [[5, 5, 1], 2], [[7], 1]]),
        PROG(3, T('Wczytaj n, potem n wyników pływaków (liczby całkowite, każda w osobnej linii) i wypisz trzy najlepsze (najmniejsze) w osobnych liniach, od najlepszego (n ≥ 3).', 'Read n, then n swimmers’ times (integers, one per line) and print the best three (smallest) on separate lines, best first (n ≥ 3).'), `main
    n: int = read_int()
    t: int[] = new int[n]
    for i from 0 to n - 1
        t[i] = read_int()
    for i from 0 to 2
        m: int = i
        for j from i + 1 to n - 1
            if t[j] < t[m]
                m = j
        tmp: int = t[i]
        t[i] = t[m]
        t[m] = tmp
        print(t[i])`, ['5\n61\n58\n63\n57\n60\n', '3\n10\n10\n9\n', '4\n100\n99\n98\n97\n']),
        FILL(3, T('Uzupełnij wybór większego dziecka w przesiewaniu.', 'Fill in choosing the larger child when sifting.'), KOPIEC.replace('        if m + 1 < n and t[m + 1] > t[m]', '        if m + 1 < n and __{t[m + 1] > t[m]}__') + SORT_MAIN('kopcowanie'), T('Zamieniamy z WIĘKSZYM z dzieci, by zachować własność kopca.', 'Swap with the LARGER child to keep the heap property.'), { alt: [['t[m] < t[m + 1]']] }),
        BUG(3, KOPIEC + SORT_MAIN('kopcowanie'), '        przesiej(t, k, 0)', '        przesiej(t, n, 0)', T('Kopiec po zamianie ma już tylko k elementów – posortowany koniec nie może do niego wrócić.', 'After the swap the heap has only k elements – the sorted tail must not be pulled back in.')),
      ],
    }),
  ],
});
