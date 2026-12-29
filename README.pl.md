# INDICATIV — trener do egzaminu krótkofalarskiego ANCOM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna (aplikacja); treść nie została oficjalnie zatwierdzona przez ANCOM · **Offline:** pełny (brak żądań sieciowych; linki mailto/ETER otwierają się tylko po kliknięciu)

Języki interfejsu: **rumuński, angielski, francuski, włoski, hiszpański, portugalski (PT), niemiecki, węgierski**

Offline'owy, nieoficjalny trener do egzaminu krótkofalarskiego (radioamator) ANCOM: powtórki rozłożone w czasie i egzamin próbny, w jednym pliku HTML. Towarzysz projektu [ETER](https://chiuta.github.io/ETER/).

**Aplikacja online:** https://chiuta.github.io/INDICATIV/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

INDICATIV to osobisty projekt edukacyjny dla przyszłych krótkofalowców w Rumunii. Zawiera bank 723 pytań z czterema wariantami odpowiedzi, podzielonych według części egzaminu: radiotechnika (469), przepisy (122), procedury operacyjne (67) i bezpieczeństwo pracy (65). Aplikacja zapamiętuje lokalnie, w których pytaniach popełniłeś błąd, i pokazuje je częściej.

**Aplikacja nie jest oficjalnym materiałem ANCOM**, nie została stworzona ani zatwierdzona przez ANCOM i nie ma wartości prawnej. Prawdziwy egzamin może się różnić (pytania, struktura, zaktualizowane przepisy).

## Funkcje

Zweryfikowane w kodzie i w przeglądarce:
- Nauka z powtórkami rozłożonymi w czasie (algorytm typu SM-2): najpierw pojawiają się pytania do powtórki i nowe; te, na które odpowiedziałeś błędnie, wracają w tej samej rundzie po kilku kartach. Rozmiar rundy: 10, 20 lub 30 pytań.
- Wybór docelowej klasy (IV, III, I/II); aplikacja pokazuje odpowiednie części (klasa IV nie ma części z radiotechniki; dla klasy III radiotechnika obejmuje tylko pytania poziomu A i B).
- Egzamin próbny o strukturze części z Decyzji ANCOM 245/2017 (liczba pytań i minimalny próg dla każdej części), bez informacji zwrotnej w trakcie, z wynikiem ZDANY/NIEZDANY (ADMIS/RESPINS) i przeglądem błędów.
- „Powtórz tylko błędy", „Szybka powtórka" (przepisy + procedury), „Finałowy sprint", wznowienie przerwanej rundy.
- Wskaźnik postępu dla każdej części, seria dni nauki i wykres z ostatnich 14 dni.
- Materiały referencyjne: alfabet fonetyczny (z odczytem głosowym, jeśli przeglądarka go oferuje), kody Q, skróty, raport RST, sygnały wzywania pomocy, częstotliwości alarmowe (orientacyjne, nie zweryfikowane pod kątem aktualności).
- Oddzielne profile lokalne, motyw automatyczny/jasny/ciemny, podsumowanie postępów, eksport/import postępów (JSON), reset.
- „Przeszukaj bank pytań" (na ekranie Materiały referencyjne): przeszukuje treść pytań i odpowiedzi, ignorując znaki diakrytyczne, i pokazuje poprawną odpowiedź; wyniki ograniczone do 30, z komunikatami dla zbyt krótkich zapytań lub braku wyników.
- Skróty klawiaturowe w quizie: 1–4 wybierają wariant, Enter/Spacja przechodzą dalej.

## Nowe funkcje (v2.0.0, 26 października 2026)

- **Adaptacyjny symulator egzaminu**: egzamin próbny zachowuje rzeczywistą strukturę wybranej klasy (części, liczba pytań, minima); w trybie *Adaptacyjnym* (domyślnym) losuje głównie pytania, które znasz najsłabiej, na podstawie kart powtórek rozłożonych w czasie (niewidziane, błędne, zaległe). Tryb *Losowy* pozostaje taki jak prawdziwy egzamin.
- **Szacunek szans na zdanie**: na ekranie egzaminu orientacyjna szansa zdania wszystkich części w egzaminie z losowymi pytaniami, dla każdej części, z udziałem widzianej części banku i najsłabszymi kategoriami. To uproszczony model oparty na Twojej historii (prawdopodobieństwo przypomnienia z karty SM-2, malejące dla kart zaległych, następnie ogon rozkładu dwumianowego dla każdej części); **nie jest to oficjalna prognoza**, a bank pozostaje nieoficjalny i częściowo zweryfikowany.
- Wyniki i historia zachowują tryb oraz szacunek wykonany przed egzaminem.

## Nowe funkcje (v1.1.0, 14 października 2026)

**Uwaga:** tryb egzaminu już istniał (egzamin próbny o strukturze części, bez informacji zwrotnej w trakcie, z wynikiem ZDANY/NIEZDANY i przeglądem błędów). Nie został zduplikowany; dodałem to, czego brakowało:

### Opcjonalny licznik czasu w egzaminie próbnym
Na ekranie „Egzamin próbny" wybierasz limit czasu: **Brak** (domyślnie), 30, 60 lub 90 minut. **Oficjalny czas trwania egzaminu nie jest ustalony w tej aplikacji** (nie potwierdziłem go w oficjalnym źródle), więc wartość wybierasz sam. Licznik (`role="timer"`) pojawia się na pasku pytań, robi się czerwony w ostatnich 5 minutach, ogłasza 10, 5 i 1 minutę czytnikom ekranu i opiera się na terminie końcowym (`Date.now`), więc nie zatrzymuje się, gdy karta jest w tle. Po upływie czasu egzamin kończy się automatycznie: **pytania bez odpowiedzi są liczone jako błędne**, a werdykt o tym informuje. Porzucenie egzaminu zatrzymuje licznik. Wybór jest zapisywany w profilu lokalnym (`settings.examMinutes`).

### Historia egzaminów próbnych
Ekran „Egzamin próbny" pokazuje ostatnie 5 egzaminów (data, klasa, ZDANY/NIEZDANY, „czas upłynął" — zależnie od przypadku). Dane już istniały w profilu (`examLog`); teraz są widoczne. Eksport/import postępów je zachowuje.

### Przejrzystość i kopia zapasowa (fff-kit)

Kliknięcie (lub Enter) wyświetlonej wersji (`v 1.1.0 · 2026-10-14`) otwiera okno „Przejrzystość": zadeklarowane hosty sieciowe (0 żądań zewnętrznych), klucze pamięci lokalnej z rozmiarami, używane API, rozmiar i SHA-256 pliku (z weryfikatorem dla pobranego pliku) oraz **kopia zapasowa** danych aplikacji do pliku `.fff.json` (opcjonalnie szyfrowana hasłem, AES-GCM 256 / PBKDF2; hasła nie można odzyskać), import z potwierdzeniem i usunięcie danych aplikacji. Zestaw (`fff-kit`, moduły: core, label, bundle) jest wklejony do `index.html`, nie wykonuje żądań sieciowych i nie zmienia istniejących danych; bez niego aplikacja działa tak samo. Kopia zapasowa zestawu obejmuje klucze `localStorage` profili INDICATIV (postępy, ustawienia, historia); własny eksport aplikacji („Ustawienia" → eksport postępów) pozostaje dostępny. Teksty zestawu są w 8 językach (ro, en, fr, it, es, pt, hu, de); **tłumaczenia fr/it/es/pt/hu/de są automatyczne i niezweryfikowane przez native speakerów**. Sam interfejs aplikacji pozostaje po rumuńsku.

## Instrukcja użytkownika

1. Otwórz stronę i przeczytaj powitanie.
2. Na ekranie „Start" wybierz docelową klasę (IV, III lub I/II).
3. Naciśnij „Ćwicz teraz" lub wybierz część w „Nauka".
4. Odpowiadaj na pytania; po każdej odpowiedzi naciśnij „Dalej".
5. W „Egzamin" rozpoczynasz pełną symulację dla wybranej klasy.
6. W „Ustawienia" eksportujesz postępy (plik JSON) jako kopię zapasową i możesz je później zaimportować.

## Prywatność i sieć

- **Przechowywanie:** postępy (powtórki, statystyki, ustawienia, profile) są zapisywane w `localStorage` przeglądarki, tylko na Twoim urządzeniu, z obsługą błędów (jeśli pamięć jest zablokowana, aplikacja działa bez zapisu). Nie używa ciasteczek, `sessionStorage` ani IndexedDB.
- **Sieć:** aplikacja nie wykonuje żadnych wywołań sieciowych (brak `fetch`, zasobów zewnętrznych, hostów zewnętrznych). Strona ma restrykcyjną politykę CSP (`default-src 'none'`). Jedynym linkiem jest `mailto:` do autora, który otwiera się tylko po jego naciśnięciu.
- **Uprawnienia:** nie prosi o żadne uprawnienia (mikrofon, lokalizacja, kamera). Odczyt głosowy alfabetu fonetycznego korzysta z syntezy mowy przeglądarki/systemu; w niektórych przeglądarkach głosy mogą być dostarczane online przez producenta przeglądarki, poza kontrolą aplikacji.
- Eksport postępów to plik pobierany lokalnie; import odczytuje plik wybrany przez Ciebie i waliduje go przed użyciem.

## Ograniczenia i ostrzeżenia

- **Tłumaczenia pytań (v1.3.1):** wszystkie 723 pytania (treść i 4 warianty) są dostępne także w en, fr, it, es, pt, de, hu, wyświetlane pod oficjalnym tekstem rumuńskim (przełącznik w Ustawieniach; wyszukiwanie obejmuje je również). Tekst rumuński pozostaje oficjalnym tekstem egzaminu; tłumaczenia są **pomocą w nauce**, automatyczną, niezweryfikowaną przez native speakerów i oznaczoną w aplikacji jako nieoficjalna. Treści regulacyjne (Decyzja ANCOM 245/2017, procedury) oraz pytania z zakresu bezpieczeństwa pracy / pierwszej pomocy (np. porażenie prądem) są wiernymi tłumaczeniami bez dodanych porad i **wymagają przeglądu specjalisty lub prawnika**.
- **Nieoficjalna:** nie jest materiałem ANCOM; obowiązujące teksty oficjalne znajdują się w ANCOM (ancom.ro, sekcja Radioamatorzy). Decyzja ANCOM 245/2017 (tekst jednolity z 31.03.2022, zmieniona Decyzją 139/2022) jest podstawą przepisów, według strony ANCOM przeglądanej w październiku 2026.
- **Bank pytań:** został częściowo zweryfikowany. Liczbowe odpowiedzi z radiotechniki (ponad 150 pytań) zostały przeliczone skryptem i nie znaleziono błędnych odpowiedzi; pozostałe pytania (koncepcyjne, przepisy, procedury, bezpieczeństwo pracy) nie zostały potwierdzone indywidualnie. Niektóre odpowiedzi odzwierciedlają sformułowanie materiału do nauki i mogą być nieaktualne (na przykład kolory przewodów fazowych, dokładne pasma 70 cm, okres przechowywania dziennika łączności). Jeśli znajdziesz błąd, napisz do autora (kod pytania widnieje w etykiecie nad nim).
- **Pochodzenie i prawa do pytań:** rozdziały I–III z radiotechniki pochodzą, według autora, z „Wykazu tematów" opublikowanego przez ANCOM; rozdziały IV–IX ze źródeł społecznościowych (projekt SimEx), dla których autor wskazuje licencję GNU GPL; reszta z materiałów do nauki przypisywanych ANCOM Jassy i społeczności krótkofalarskiej. Status prawny tych tekstów nie został wyjaśniony; dlatego repozytorium nie deklaruje licencji dla treści (zob. niżej).
- Warianty odpowiedzi nie są tasowane (zachowano kolejność z oficjalnego materiału), ponieważ niektóre pytania odwołują się do „poprzednich odpowiedzi".
- Symulacja egzaminu ma charakter dydaktyczny: wynik ZDANY/NIEZDANY nie przewiduje wyniku na prawdziwym egzaminie.
- Telegrafia nie jest częścią struktury egzaminu według decyzji i nie jest tu ćwiczona.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz w przeglądarce; działa w pełni bez internetu.

## Status i nowości 2.1.0 (2026-10-27)

- **Status treści: nie została oficjalnie zatwierdzona przez ANCOM.** Bank 723 pytań nie został zatwierdzony ani poparty przez ANCOM; jest to teraz również widoczne w aplikacji (ekran Start). **Odsetek zweryfikowanych pytań nie został ustalony i nie jest deklarowany.** Jedyny fakt, który autor podtrzymuje: liczbowe odpowiedzi z radiotechniki (ponad 150 z 723) zostały przeliczone skryptem.
- Przycisk **„Zgłoś błąd"** przy każdym pytaniu (nauka i egzamin): otwiera Twojego klienta poczty z wiadomością do alexio@trom.tf, wstępnie wypełnioną kodem i treścią pytania. **Aplikacja niczego nie wysyła automatycznie** (brak sieci, CSP bez zmian).
- **Schemat punktacji ANCOM**: egzamin próbny z limitem czasu już istniał. Schemat (pytania / minimum dla każdej części) został porównany 2026-10-27 z art. 14 Decyzji ANCOM 245/2017, tekst oryginalny z M.Of. 261/2017 w wersji zamieszczonej na legeaz.net — wartości się zgadzają. Decyzja nie określa czasu trwania egzaminu; późniejsze zmiany (Decyzja 139/2022) i tekst jednolity **nie zostały sprawdzone** -> „do weryfikacji" na ancom.ro. Uwaga pojawia się na ekranie Egzamin.
- Nowe teksty istnieją w 8 językach; tłumaczenia fr/it/es/pt/hu/de są automatyczne i niesprawdzone przez native speakerów.

## Historia / Dziennik zmian

### 2.2.0 — 2026-10-27 (poprzednia: 2.1.0)

- Nowy test `tests/barem.test.mjs` (bez przeglądarki): schemat punktacji symulacji (`EXAM_STRUCTURE`) pozostaje zgodny z art. 14 Decyzji ANCOM 245/2017, tekst oryginalny (M.Of. 261/2017). Bez zmiany zachowania.
- **Nadal niezrealizowane**: oficjalne zatwierdzenie banku (wymaga ANCOM); potwierdzenie schematu z obowiązującym tekstem jednolitym / Decyzją 139/2022 (brak zweryfikowanego źródła dostępnego ze środowiska pracy — tylko tekst oryginalny na legeaz.net); oficjalny czas trwania egzaminu (nie określony w decyzji); odsetek zweryfikowanych pytań pozostaje **niezmierzony**.

### 2.1.0 — 2026-10-27 (poprzednia: 2.0.0)

- Przycisk „Zgłoś błąd" (mailto), informacja „bank pytań nie został oficjalnie zatwierdzony przez ANCOM" i uwaga o schemacie punktacji (art. 14, Decyzja 245/2017); odsetek zweryfikowanych pytań nie jest deklarowany.

### 1.3.9 — 2026-10-23

- Poprawka: seria dni nauki była zerowana do 1, gdy uczyłeś się w pierwszej godzinie po wiosennej zmianie czasu (wczoraj było obliczane jako „teraz − 24 h"); teraz używa poprzedniego dnia kalendarzowego. Nowy test regresyjny.

### 1.3.8 — 2026-10-23

- Okna dialogowe: natywne okna `alert`/`confirm`/`prompt` zastąpiono dostępnymi, przetłumaczonymi oknami `FFF.dialog` (klawiatura, pułapka fokusu, Escape) o tym samym zachowaniu (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst poprawione w aplikacji.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.
### 1.3.4 — 2026-10-22
- Offline: dodano prawdziwy service worker i manifest aplikacji webowej z ikonami (instalowalna; trener otwiera się bez połączenia po pierwszej wizycie). Stary manifest inline typu data: usunięto.
- Blokujące komunikaty `alert()` przy imporcie postępów i `prompt()` przeglądarki przy dodawaniu profilu zastąpiono niemodalnym powiadomieniem i oknem dialogowym w aplikacji (przetłumaczonymi na wszystkie 8 języków).

### 1.3.3 — 2026-10-22
- Ukryte szablony „0 z 0 poprawnych" i „Zdałeś wszystkie sekcje" są teraz w słowniku języków (8 języków).

### 1.3.2 — 2026-10-22
- Poprawka tłumaczenia: baner wznowienia, podetykiety nauki i powtórki oraz przycisk „przejrzyj błędy" egzaminu nie pokazują już rumuńskiego tekstu w innych językach.

- 1.3.1 — 2026-10-19: pomoc tłumaczeniowa dla całego banku pytań (723 pytania) w 7 językach, wyświetlana pod oficjalnym tekstem rumuńskim; kategorie, przedmioty i 19 wskazówek do wzorów również przetłumaczone.
- 1.2.0 — 2026-10-19: po odpowiedzi, w nauce, link „przeczytaj w ETER" (nowa karta) do sekcji omawiającej temat pytania (~136 z 723 pytań); link do Alfabetów w materiale o alfabecie fonetycznym. Tylko linki, bez żądań sieciowych.
- 1.1.0 — 2026-10-14: opcjonalny licznik czasu w egzaminie próbnym (z automatycznym zamknięciem i pozostałymi pytaniami liczonymi jako błędne); historia ostatnich 5 egzaminów; zestaw fff-kit (Przejrzystość + kopia zapasowa). Bank pytań nie uległ zmianie.

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- Wzory pokazywane po odpowiedzi w nauce obejmują teraz 100 z 216 pytań liczbowych z radiotechniki (wcześniej 29): rezystancje szeregowe i równoległe, lampa z rezystorem szeregowym, indukcyjność na toroidzie ferrytowym (AL), pasmo i wskaźnik modulacji NBFM, moc na obciążeniu, stosunek wzmocnienia dBd, przedrostki SI oraz częstotliwość–okres. Każda rodzina została sprawdzona numerycznie skryptem względem poprawnej odpowiedzi wszystkich pasujących pytań (56 pytań obliczalnych, 0 niezgodności).
- Po każdej odpowiedzi w nauce pokazywane są teraz poprawna odpowiedź, temat pytania i, jeśli istnieje, przydatny wzór (a nie tylko „Poprawnie."). Indywidualne wyjaśnienia dla wszystkich 723 pytań jeszcze nie istnieją w banku.
- Dodano wyszukiwanie w banku pytań (Materiały referencyjne); tytuł aplikacji jest teraz `<h1>`, a ekran Materiały referencyjne ma poprawną hierarchię nagłówków; styl wydruku (bez paska nawigacji); CSP: `script-src` przez hash SHA-256, bez `'unsafe-inline'`.
- Diakrytyki z cedillą (ş, ţ) w interfejsie i w banku zastąpiono poprawną formą z przecinkiem (ș, ț).
- Pasek nawigacji na urządzeniach mobilnych podąża teraz za motywem (był zawsze ciemny, z niewystarczającym kontrastem w jasnym motywie).
- Struktura semantyczna (`header`, `main`, `nav`) dla dostępności; axe-core: 0 naruszeń przy 1280 i 360 px.
- Przepisów nie można było niezależnie ponownie sprawdzić w dniu 11.10.2026; tekst w „Ograniczenia i ostrzeżenia" pozostaje tekstem z października 2026, z odniesieniem do ANCOM.

## Licencja

Licencja nie została jeszcze zadeklarowana. Ze względu na pochodzenie pytań (w tym materiałów społecznościowych wskazanych pod GNU GPL) wybór licencji dla treści zależy od wyjaśnienia praw.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

INDICATIV to jednoplikowy, offline'owy, nieoficjalny trener (po rumuńsku) do egzaminu krótkofalarskiego ANCOM: 723 pytania wielokrotnego wyboru, powtórki rozłożone w czasie SM-2 i egzamin próbny według struktury z Decyzji ANCOM 245/2017. Postępy są przechowywane wyłącznie w `localStorage` przeglądarki; aplikacja nie wykonuje żądań sieciowych (ścisłe CSP). Nie jest oficjalnym materiałem ANCOM; licencjonowanie tekstów pytań jest nierozstrzygnięte, więc licencja nie została jeszcze zadeklarowana.
