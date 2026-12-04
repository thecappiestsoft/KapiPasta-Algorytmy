// Dział 9: Lista kroków – algorytmy rozgałęzione
const BAGAZ = `func oplata_bagaz(kg: int) -> int
    if kg <= 10
        return 0
    elif kg <= 20
        return 50
    return 50 + (kg - 20) * 10`;
const W_PROST = `func w_prostokacie(x: int, y: int, x1: int, y1: int, x2: int, y2: int) -> bool
    return x >= x1 and x <= x2 and y >= y1 and y <= y2`;
CH({
  id: 'kroki-rozg', icon: { neutral: '↪️', bilety: '🧳', odkrywca: '🪧', plywak: '🥇' },
  name: { neutral: T('Lista kroków: algorytmy rozgałęzione', 'List of steps: branching algorithms'), bilety: T('Bagaż i dopłaty: lista kroków z warunkami', 'Luggage and surcharges: steps with conditions'), odkrywca: T('Drogowskazy na szlaku: lista kroków z warunkami', 'Signposts on the trail: steps with conditions'), plywak: T('Kto na podium? Lista kroków z warunkami', 'Who makes the podium? Steps with conditions') },
  topic: T('„Jeżeli …, przejdź do Kn”, skoki w liście kroków, przedziały, punkt w prostokącie, podium', '“If …, go to Sn”, jumps in a list of steps, ranges, a point in a rectangle, the podium'),
  lessons: [
    LES('kr-skoki', T('Skoki warunkowe: znak liczby, podzielność', 'Conditional jumps: sign, divisibility'), {
      theory: T(`<p>W liście kroków rozgałęzienie zapisujemy krokiem warunkowym ze <b>skokiem</b>: „Jeżeli warunek, przejdź do Kx, w przeciwnym razie przejdź do Ky”. Gdy gałąź TAK się kończy, trzeba „przeskoczyć” gałąź NIE poleceniem „Przejdź do Kz”.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    if a > b
        print(a)
    else
        print(b)`)}
${KEY('Skok to odpowiednik strzałki w schemacie blokowym. Lista kroków z „przejdź do” jest bliska temu, jak naprawdę działa procesor (instrukcje skoku).')}
${EXAM('w pytaniach z listą kroków śledź numer bieżącego kroku – zapisuj kolejno K1, K2, K4… i wartości zmiennych.')}`,
      `<p>In a list of steps a branch is a conditional step with a <b>jump</b>: “If condition, go to Sx, otherwise go to Sy”. When the YES branch ends, the NO branch must be “jumped over” with “Go to Sz”.</p>
${REPR(`main
    a: int = read_int()
    b: int = read_int()
    if a > b
        print(a)
    else
        print(b)`)}
${KEY('A jump is the counterpart of a flowchart arrow. A list of steps with “go to” is close to how a processor really works (jump instructions).')}
${EXAM('in list-of-steps questions track the current step number – write down S1, S2, S4… and the variable values.')}`),
      ex: [
        EX(`main
    a: int = read_int()
    b: int = read_int()
    if a > b
        print(a)
    else
        print(b)`, { stdin: '8\n13\n', tab: 'steps', cap: T('Zobacz, jak krok warunkowy „przeskakuje” do właściwej gałęzi.', 'See how the conditional step “jumps” to the right branch.') }),
      ],
      tasks: [
        QZ(1, T('Czemu w schemacie blokowym odpowiada polecenie „przejdź do K5”?', 'What does “go to S5” correspond to in a flowchart?'), [T('strzałce do bloku K5', 'an arrow to block S5'), T('rombowi', 'a diamond'), T('blokowi STOP', 'the STOP block'), T('blokowi wypisz', 'an output block')], T('Skok = strzałka.', 'A jump = an arrow.')),
        QZ(2, T('Po co na końcu gałęzi TAK pisze się „Przejdź do Kz”?', 'Why does the YES branch end with “Go to Sz”?'), [T('żeby nie wykonać kroków gałęzi NIE', 'to skip the steps of the NO branch'), T('żeby powtórzyć gałąź TAK', 'to repeat the YES branch'), T('żeby zakończyć algorytm', 'to end the algorithm'), T('to niepotrzebne', 'it is not needed')], T('Kroki NIE leżą zaraz za krokami TAK.', 'The NO steps follow right after the YES steps.')),
        OUT(1, `main
    a: int = 8
    b: int = 13
    if a > b
        print(a)
    else
        print(b)`, ['8', '8\n13', '21'], T('8 > 13 – fałsz, wypisz b.', '8 > 13 – false, print b.'), { show: 'steps' }),
        OUT(2, `main
    x: int = 15
    if x % 3 == 0
        x = x / 3
    if x % 5 == 0
        x = x / 5
    print(x)`, ['5', '15', '3'], T('15 → 5 → 1.', '15 → 5 → 1.'), { show: 'steps' }),
        ORDER(2, T('Ułóż kroki algorytmu „większa z dwóch liczb”.', 'Put the steps of “the larger of two numbers” in order.'), `main
    a: int = read_int()
    b: int = read_int()
    if a > b
        print(a)
    else
        print(b)`, 'steps', 'flow', T('Po wypisaniu a skaczemy za gałąź NIE.', 'After printing a we jump over the NO branch.')),
        MATCH(2, T('Która lista kroków odpowiada temu pseudokodowi?', 'Which list of steps matches this pseudocode?'), `main
    n: int = read_int()
    if n < 0
        n = -n
    print(n)`, [`main
    n: int = read_int()
    if n > 0
        n = -n
    print(n)`, `main
    n: int = read_int()
    n = -n
    print(n)`], 'pseudo', 'steps', T('Zmiana znaku tylko dla n < 0.', 'Flip the sign only for n < 0.'), { stdins: ['-4\n', '7\n'] }),
        FN(1, T('Napisz funkcję <code>znak</code>: 1 dla liczby dodatniej, −1 dla ujemnej, 0 dla zera.', 'Write <code>znak</code>: 1 for positive, −1 for negative, 0 for zero.'), `func znak(n: int) -> int
    if n > 0
        return 1
    elif n < 0
        return -1
    return 0`, 'znak', [[5], [-3], [0], [-100]]),
        FN(2, T('Napisz funkcję <code>podzielna_3_5</code>: 15 – gdy n dzieli się przez 3 i 5, 3 – tylko przez 3, 5 – tylko przez 5, 0 – w pozostałych przypadkach.', 'Write <code>podzielna_3_5</code>: 15 – divisible by 3 and 5, 3 – only by 3, 5 – only by 5, 0 – otherwise.'), `func podzielna_3_5(n: int) -> int
    if n % 15 == 0
        return 15
    elif n % 3 == 0
        return 3
    elif n % 5 == 0
        return 5
    return 0`, 'podzielna_3_5', [[30], [9], [10], [7], [45]]),
        FN(3, T('Napisz funkcję <code>wiekszy_modul</code>: zwróć tę z liczb a, b, która ma większą wartość bezwzględną (przy równości – a).', 'Write <code>wiekszy_modul</code>: return whichever of a, b has the larger absolute value (on a tie – a).'), `func wiekszy_modul(a: int, b: int) -> int
    if abs(b) > abs(a)
        return b
    return a`, 'wiekszy_modul', [[3, -7], [-8, 5], [4, -4], [0, 0]]),
        PROG(2, T('K1: Wczytaj n. K2: Jeżeli n mod 2 = 0, przejdź do K4. K3: Wypisz „N”, przejdź do K5. K4: Wypisz „P”. K5: Zakończ.', 'S1: Read n. S2: If n mod 2 = 0, go to S4. S3: Print “N”, go to S5. S4: Print “P”. S5: Stop.'), `main
    n: int = read_int()
    ~if n % 2 == 0
        ~print("P")
    ~else
        ~print("N")`, ['4\n', '7\n', '0\n']),
        FILL(2, T('Uzupełnij warunek kroku K2 (podgląd jako pseudokod).', 'Fill in the condition of step S2 (shown as pseudocode).'), `main
    a: int = read_int()
    b: int = read_int()
    if __{a > b}__
        print(a)
    else
        print(b)`, T('Wypisujemy a, gdy jest większe.', 'Print a when it is greater.'), { show: 'pseudo', stdin: '8\n13\n', stdins: ['8\n13\n', '13\n8\n', '5\n5\n'], alt: [['b < a', 'a >= b']] }),
        BUG(2, `func znak(n: int) -> int
    if n > 0
        return 1
    elif n < 0
        return -1
    return 0

main
    print(znak(-5))`, 'elif n < 0', 'elif n > 0', T('Druga gałąź ma rozpoznać liczby ujemne.', 'The second branch must detect negative numbers.')),
      ],
    }),
    LES('kr-przedzialy', T('Przedziały: opłaty, podatek, punkt w prostokącie', 'Ranges: fees, tax, a point in a rectangle'), {
      theory: T(`<p>Typowe zadanie z listą kroków: <b>cennik z progami</b>. Bagaż do 10 kg – bez dopłaty, do 20 kg – 50 zł, powyżej – 50 zł + 10 zł za każdy kilogram ponad 20.</p>
${REPR(BAGAZ, { fn: 'oplata_bagaz' })}
${TIP('Sprawdzaj progi: 10 kg (bez dopłaty), 11 kg (50 zł), 20 kg (50 zł), 21 kg (60 zł).')}`,
      `<p>A typical list-of-steps task: a <b>price list with thresholds</b>. Luggage up to 10 kg – free, up to 20 kg – 50, above – 50 plus 10 for each kilogram over 20.</p>
${REPR(BAGAZ, { fn: 'oplata_bagaz' })}
${TIP('Check the thresholds: 10 kg (free), 11 kg (50), 20 kg (50), 21 kg (60).')}`),
      ex: [
        EX(BAGAZ + `

main
    print(oplata_bagaz(23))`, { fn: 'oplata_bagaz', tab: 'steps', cap: T('Walizka 23 kg – trzy kilogramy ponad limit.', 'A 23 kg suitcase – three kilograms over the limit.') }),
      ],
      tasks: [
        VAL(1, BAGAZ, ['oplata_bagaz', 20], ['0', '200', '60'], T('20 ≤ 20 – druga gałąź: 50 zł.', '20 ≤ 20 – the second branch: 50.'), { show: 'steps' }),
        VAL(2, BAGAZ, ['oplata_bagaz', 23], ['50', '230', '30'], T('50 + 3 · 10 = 80.', '50 + 3 · 10 = 80.'), { show: 'steps' }),
        QZ(2, T('Dla ilu kilogramów bagażu opłata wynosi dokładnie 50 zł?', 'For how many kilograms is the fee exactly 50?'), [T('od 11 do 20', 'from 11 to 20'), T('od 10 do 20', 'from 10 to 20'), T('tylko 20', 'only 20'), T('od 11 do 21', 'from 11 to 21')], T('10 kg jest jeszcze darmowe, 21 kg kosztuje już 60.', '10 kg is still free, 21 kg already costs 60.')),
        FN(1, T('Napisz funkcję <code>oplata_bagaz</code>.', 'Write <code>oplata_bagaz</code>.'), BAGAZ, 'oplata_bagaz', [[5], [10], [11], [20], [21], [35]]),
        FN(2, T('Napisz funkcję <code>podatek</code>: do 30 000 – 0, do 120 000 – 12% nadwyżki ponad 30 000, wyżej – 10 800 + 32% nadwyżki ponad 120 000 (kwoty całkowite, wynik zaokrąglony w dół).', 'Write <code>podatek</code>: up to 30 000 – 0, up to 120 000 – 12% of the excess over 30 000, above – 10 800 + 32% of the excess over 120 000 (integers, rounded down).'), `func podatek(d: int) -> int
    if d <= 30000
        return 0
    elif d <= 120000
        return (d - 30000) * 12 / 100
    return 10800 + (d - 120000) * 32 / 100`, 'podatek', [[20000], [30000], [50000], [120000], [150000]]),
        FN(2, T('Napisz funkcję <code>w_prostokacie</code>: czy punkt (x, y) leży w prostokącie [x1, x2] × [y1, y2] (z brzegiem)?', 'Write <code>w_prostokacie</code>: does (x, y) lie in the rectangle [x1, x2] × [y1, y2] (including the edge)?'), W_PROST, 'w_prostokacie', [[2, 3, 0, 0, 5, 5], [5, 5, 0, 0, 5, 5], [6, 1, 0, 0, 5, 5], [-1, 2, 0, 0, 5, 5]]),
        FN(3, T('Napisz funkcję <code>cwiartka</code>: numer ćwiartki układu (1–4) punktu (x, y); 0, gdy punkt leży na osi.', 'Write <code>cwiartka</code>: the quadrant (1–4) of (x, y); 0 when the point is on an axis.'), `func cwiartka(x: int, y: int) -> int
    if x == 0 or y == 0
        return 0
    elif x > 0 and y > 0
        return 1
    elif x < 0 and y > 0
        return 2
    elif x < 0 and y < 0
        return 3
    return 4`, 'cwiartka', [[3, 4], [-3, 4], [-3, -4], [3, -4], [0, 5], [5, 0]]),
        FN(3, T('Napisz funkcję <code>mandat</code>: przekroczenie prędkości o d km/h: do 10 – 50 zł, do 20 – 100 zł, do 30 – 200 zł, do 40 – 300 zł, więcej – 500 zł; d ≤ 0 – 0 zł.', 'Write <code>mandat</code>: speeding by d km/h: up to 10 – 50, up to 20 – 100, up to 30 – 200, up to 40 – 300, more – 500; d ≤ 0 – 0.'), `func mandat(d: int) -> int
    if d <= 0
        return 0
    elif d <= 10
        return 50
    elif d <= 20
        return 100
    elif d <= 30
        return 200
    elif d <= 40
        return 300
    return 500`, 'mandat', [[0], [10], [11], [25], [40], [41], [-5]]),
        BUG(2, BAGAZ + `

main
    print(oplata_bagaz(25))`, 'return 50 + (kg - 20) * 10', 'return 50 + kg * 10', T('Dopłacamy tylko za kilogramy powyżej 20.', 'Only the kilograms above 20 are charged.')),
        FILL(3, T('Uzupełnij dopłatę za nadbagaż.', 'Fill in the overweight surcharge.'), BAGAZ.replace('    return 50 + (kg - 20) * 10', '    return 50 + __{(kg - 20) * 10}__') + `

main
    print(oplata_bagaz(23))`, T('10 zł za każdy kilogram powyżej 20.', '10 for each kilogram above 20.'), { show: 'pseudo', alt: [['10 * (kg - 20)', 'kg * 10 - 200']] }),
      ],
    }),
    LES('kr-podium', T('Porównania wielu wartości: podium, zwycięzca', 'Comparing many values: podium, winner'), {
      theory: T(`<p>Przy kilku wartościach kroki warunkowe łączymy w łańcuchy. Przykład: miejsce zawodnika z czasem t na tle dwóch rywali (czasy a i b) – im mniejszy czas, tym lepiej.</p>
${REPR(`func miejsce(t: int, a: int, b: int) -> int
    m: int = 1
    if a < t
        m += 1
    if b < t
        m += 1
    return m`, { fn: 'miejsce' })}
<p>Zamiast wielu zagnieżdżonych warunków liczymy, ilu rywali jest lepszych – to prostsze i łatwo rozszerzyć na więcej osób (pętla).</p>`,
      `<p>With several values we chain conditional steps. Example: a swimmer’s place with time t against two rivals (times a and b) – smaller is better.</p>
${REPR(`func miejsce(t: int, a: int, b: int) -> int
    m: int = 1
    if a < t
        m += 1
    if b < t
        m += 1
    return m`, { fn: 'miejsce' })}
<p>Instead of many nested conditions we count how many rivals are better – simpler and easy to extend to more people (a loop).</p>`),
      ex: [
        EX(`func miejsce(t: int, a: int, b: int) -> int
    m: int = 1
    if a < t
        m += 1
    if b < t
        m += 1
    return m

main
    print(miejsce(61, 59, 64))`, { fn: 'miejsce', tab: 'steps', cap: T('Kapi płynie 61 s, rywale 59 s i 64 s – które miejsce?', 'Kapi swims 61 s, the rivals 59 s and 64 s – which place?') }),
      ],
      tasks: [
        VAL(1, `func miejsce(t: int, a: int, b: int) -> int
    m: int = 1
    if a < t
        m += 1
    if b < t
        m += 1
    return m`, ['miejsce', 61, 59, 64], ['1', '3', '61'], T('Tylko jeden rywal (59) jest szybszy – miejsce 2.', 'Only one rival (59) is faster – 2nd place.'), { show: 'steps' }),
        QZ(2, T('Ile kroków warunkowych potrzeba, by policzyć miejsce wśród 3 rywali metodą „licz lepszych”?', 'How many conditional steps are needed to find the place among 3 rivals by “counting the better ones”?'), ['3', '1', '6', '9'], T('Po jednym porównaniu na rywala.', 'One comparison per rival.')),
        FN(1, T('Napisz funkcję <code>miejsce</code> (patrz teoria).', 'Write <code>miejsce</code> (see the theory).'), `func miejsce(t: int, a: int, b: int) -> int
    m: int = 1
    if a < t
        m += 1
    if b < t
        m += 1
    return m`, 'miejsce', [[61, 59, 64], [50, 59, 64], [70, 59, 64], [60, 60, 60]]),
        FN(2, T('Napisz funkcję <code>ile_rownych</code>: ile spośród a, b, c jest równych (3 – wszystkie, 2 – dwie, 0 – wszystkie różne).', 'Write <code>ile_rownych</code>: how many of a, b, c are equal (3 – all, 2 – two, 0 – all different).'), `func ile_rownych(a: int, b: int, c: int) -> int
    if a == b and b == c
        return 3
    elif a == b or b == c or a == c
        return 2
    return 0`, 'ile_rownych', [[1, 1, 1], [1, 2, 1], [2, 2, 3], [1, 2, 3]]),
        FN(3, T('Napisz funkcję <code>zwyciezca</code>: numer (1, 2 albo 3) zawodnika z najkrótszym czasem; przy remisie – niższy numer.', 'Write <code>zwyciezca</code>: the number (1, 2 or 3) of the swimmer with the shortest time; on a tie – the lower number.'), `func zwyciezca(t1: int, t2: int, t3: int) -> int
    if t1 <= t2 and t1 <= t3
        return 1
    elif t2 <= t3
        return 2
    return 3`, 'zwyciezca', [[60, 59, 64], [58, 59, 64], [70, 65, 61], [60, 60, 60], [62, 61, 61]]),
        FN(3, T('Napisz funkcję <code>srednia_bez_skrajnych</code>: średnia (rzeczywista) z czterech ocen sędziów po odrzuceniu najwyższej i najniższej.', 'Write <code>srednia_bez_skrajnych</code>: the (real) mean of four judges’ scores after dropping the highest and the lowest.'), `func srednia_bez_skrajnych(a: int, b: int, c: int, d: int) -> double
    mx: int = max(max(a, b), max(c, d))
    mn: int = min(min(a, b), min(c, d))
    return (a + b + c + d - mx - mn) / 2.0`, 'srednia_bez_skrajnych', [[7, 8, 9, 10], [5, 5, 5, 5], [10, 1, 6, 7], [3, 9, 4, 8]]),
        PROG(3, T('Wczytaj czasy trzech zawodników i wypisz numer zwycięzcy (przy remisie – niższy numer).', 'Read three times and print the winner’s number (on a tie – the lower number).'), `main
    t1: int = read_int()
    t2: int = read_int()
    t3: int = read_int()
    ~if t1 <= t2 and t1 <= t3
        ~print(1)
    ~elif t2 <= t3
        ~print(2)
    ~else
        ~print(3)`, ['60\n59\n64\n', '58\n59\n64\n', '70\n65\n61\n', '60\n60\n60\n']),
        ORDER(3, T('Ułóż kroki liczenia miejsca zawodnika.', 'Put the steps for the swimmer’s place in order.'), `main
    t: int = read_int()
    a: int = read_int()
    b: int = read_int()
    m: int = 1
    if a < t
        m += 1
    if b < t
        m += 1
    print(m)`, 'steps', 'pseudo', T('Dwa niezależne kroki warunkowe, każdy może dodać 1.', 'Two independent conditional steps, each may add 1.')),
        BUG(3, `func zwyciezca(t1: int, t2: int, t3: int) -> int
    if t1 <= t2 and t1 <= t3
        return 1
    elif t2 <= t3
        return 2
    return 3

main
    print(zwyciezca(60, 59, 58))`, 'elif t2 <= t3', 'elif t2 <= t1', T('W drugiej gałęzi wiemy, że t1 nie wygrał – porównujemy t2 z t3.', 'In the second branch t1 has lost – compare t2 with t3.')),
      ],
    }),
  ],
});
