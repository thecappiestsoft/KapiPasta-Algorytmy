# KapiPasta - Algorytmy 🧮🦫

Aplikacja do nauki **algorytmiki** z grywalizacją i kapibarą Kapi – pod egzamin zawodowy **INF.04**. Przed kursem wybierasz język, w którym piszesz kod (osobny kurs i osobny postęp dla każdego):

| kurs | wygląd IDE | uruchamianie kodu |
|---|---|---|
| **C++** | Visual Studio | interpreter KapiC++ w przeglądarce |
| **C#** | Visual Studio | interpreter KapiSharp w przeglądarce |
| **Java** | IntelliJ IDEA | interpreter KapiJava w przeglądarce |
| **Python** | PyCharm | prawdziwy CPython (Pyodide) |

Każdy kurs ma **18 działów, 57 lekcji i 689 zadań**, wszystkie działy są odblokowane od początku.

Siostrzane aplikacje: **KapiPasta - Python**, **KapiPasta - C#**, **KapiPasta - WPF**, **KapiPasta - Django**, **KapiPasta - React**, **KapiPasta - Testy jednostkowe** (ta sama kapibara, ten sam system XP, odznak, ocen i panelu nauczyciela).

To statyczna strona: bez serwera, bez bazy i bez kroku budowania w przeglądarce. Wystarczy GitHub Pages.

© 2026 CappySoft.pl

---

## Co jest w środku

- **Animacje algorytmów:** każdy przykład to odtwarzacz krok po kroku (⏮ ◀ ▶ ▶| ⏭, suwak szybkości 0,25–4×). Podświetla bieżącą linię jednocześnie w **kodzie**, **pseudokodzie**, **schemacie blokowym** i **liście kroków**, pokazuje zmienne (zmienione na żółto), **stos wywołań**, konsolę i dane: słupki tablic ze wskaźnikami, napisy jako komórki, macierze, **grafy** (odległości, odwiedzone wierzchołki), **drzewa**, **stos** i **kolejkę**. Dane przykładu (tablice, liczby, napisy, argumenty wywołań) i dane wejściowe można zmienić i uruchomić animację ponownie.
- **Cztery reprezentacje algorytmu:** kod, pseudokod, schemat blokowy i lista kroków powstają z jednego źródła, więc zawsze są zgodne ze sobą i z kodem w wybranym języku.
- **Typy zadań:**
  - **napisz kod** – funkcję (sprawdzaną na tabeli przypadków testowych) albo cały program (porównanie wyjścia dla kilku zestawów danych); to najliczniejszy typ (295 zadań w każdym kursie),
  - **co wypisze / ile wyniesie** – na podstawie kodu, pseudokodu, schematu albo listy kroków,
  - **uzupełnij brakujący fragment** (w kodzie, pseudokodzie lub bloku schematu),
  - **znajdź błąd** – kliknięcie błędnej linii,
  - **ułóż w kolejności** linie pseudokodu albo kodu,
  - **ułóż schemat z klocków** – uczeń łączy bloki strzałkami, schemat jest wykonywany na danych testowych,
  - **zamiana reprezentacji** – który pseudokod / kod / schemat odpowiada podanemu algorytmowi,
  - quizy z teorii (złożoność, cechy algorytmów, stabilność sortowania…).
- **Etapy nauki:** Odkrywca, Praktyk, Mistrz – uczeń widzi zadania do wybranego poziomu. Z odsetka zrobionych zadań wychodzi **ocena działu 1–6**.
- **Klimaty grywalizacji:** 🎫 Sprzedawca biletów, 🧭 Odkrywca, 🏊 Pływak – nazwy działów, poziomów, strój Kapi, dekoracje.
- **Wygląd IDE zależny od języka**, jasny/ciemny motyw, PL | EN.
- **Plac zabaw:** własny kod w wybranym języku z danymi wejściowymi oraz **animacja dowolnego algorytmu z kursu na własnych danych**.
- **Postęp i nauczyciel:** zakodowany plik postępu (osobny dla każdego kursu), panel nauczyciela z PIN-em, tabelą klasy, oceną działów, eksportem CSV i weryfikacją rozwiązań. Statystyki uczciwości: czas poza aplikacją, kopiowanie i wklejanie tekstu spoza aplikacji, użycia prawego przycisku myszy.

### Działy

| # | dział | lekcje |
|---|---|---|
| 1 | Co to jest algorytm? | cechy algorytmu, sposoby zapisu, od problemu do programu |
| 2 | Schematy blokowe: algorytmy liniowe | bloki i strzałki, dzielenie całkowite i reszta, wzory |
| 3 | Schematy blokowe: algorytmy rozgałęzione | warunek prosty, warunki złożone i zagnieżdżone, wybór wielokrotny |
| 4 | Schematy blokowe: algorytmy iteracyjne | pętla z warunkiem na początku, z licznikiem, z warunkiem na końcu, liczby pierwsze |
| 5 | Pseudokod: algorytmy liniowe | notacja, funkcje (NWD, NWW), liczby i cyfry |
| 6 | Pseudokod: algorytmy rozgałęzione | jeżeli…to…w przeciwnym razie, wiele możliwości, znaki, równanie kwadratowe |
| 7 | Pseudokod: algorytmy iteracyjne | sito Eratostenesa, rozkład na czynniki, systemy liczbowe, Horner, szybkie potęgowanie, metody przybliżone, generator losowy |
| 8 | Lista kroków: algorytmy liniowe | zapis listy kroków, dane i wynik, od listy kroków do kodu |
| 9 | Lista kroków: algorytmy rozgałęzione | skoki warunkowe, przedziały, porównania wielu wartości |
| 10 | Lista kroków: algorytmy iteracyjne | skok wstecz, ciągi danych, palindromy i liczby Armstronga |
| 11 | Podstawowe algorytmy rekurencyjne | silnia, NWD, Fibonacci, potęgowanie, wieże Hanoi, napisy |
| 12 | Implementacja algorytmów rekurencyjnych | tablice, wyszukiwanie binarne, spamiętywanie, drzewa, DFS |
| 13 | Analiza algorytmów rekurencyjnych | śledzenie wywołań i stos, liczba wywołań i złożoność, rekurencja → iteracja |
| 14 | Algorytmy tekstowe | palindromy, anagramy, wyszukiwanie wzorca (naiwne, KMP, Boyer–Moore), RLE, PESEL, ISBN, Luhn |
| 15 | Sortowanie | bąbelkowe, wybieranie, wstawianie, Shell, zliczanie, kubełkowe, scalanie, szybkie, kopcowanie |
| 16 | Szyfrowanie | Cezar, GADERYPOLUKI, Atbash, płotkowy, kolumnowy, Vigenère, klucze symetryczne i asymetryczne |
| 17 | Heurystyki i problem komiwojażera | algorytmy zachłanne, najbliższy sąsiad, przegląd zupełny, nawroty (hetmany), programowanie dynamiczne |
| 18 | Wyszukiwanie i struktury danych | liniowe, z wartownikiem, binarne, interpolacyjne, lider, stos (nawiasy, ONP), kolejka, BFS, Dijkstra, Prim, BST |

## Jak to działa

Algorytmy w treści kursu są zapisane w małym języku **KapiAlgo** (`js/algo/ka.js`) – z wcięciami i typami. Z jednego źródła powstają:

- kod w C++, C#, Javie i Pythonie (`js/algo/emit.js`) z mapą linii,
- pseudokod (PL/EN), lista kroków i schemat blokowy (`js/algo/flow.js`, `js/algo/svg.js`),
- ślad wykonania dla animacji (interpreter w `ka.js`, odtwarzacz w `js/algo/player.js`).

`tools/build.js` czyta `content/*.js`, uruchamia **każdy** przykład, quiz, rozwiązanie i błędną wersję w interpreterze KapiAlgo **oraz** w czterech silnikach (KapiC++, KapiSharp, KapiJava i prawdziwy Python) i sprawdza, czy wyniki są identyczne. Odpowiedzi do zadań są zapisywane jako skróty (nie ma ich jawnie w pliku). Wynik trafia do `js/data/course.js`.

```bash
node tools/build.js            # zbuduj js/data/course.js
node tools/build.js --check    # sprawdź treść bez zapisu (tak działa CI)
node tools/build.js --only=15  # tylko dział 15
node tools/bundle.js           # cała aplikacja w jednym pliku dist/kapipasta-algorytmy.html
```

Wymagania do budowania: Node.js 22 i Python 3.

## Licencja

MIT – zobacz `LICENSE`.
