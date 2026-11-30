# INDICATIV — trenér ke zkoušce ANCOM pro radioamatéry

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní (aplikace); obsah není oficiálně ověřen úřadem ANCOM · **Offline:** úplně (žádné síťové požadavky; odkazy mailto/ETER se otevřou jen po kliknutí)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline, neoficiální trenér ke zkoušce ANCOM pro radioamatéry (radioamator): rozložené opakování a simulovaná zkouška v jediném souboru HTML. Doprovodná aplikace k [ETER](https://chiuta.github.io/ETER/).

**Živá aplikace:** https://chiuta.github.io/INDICATIV/

![Snímek obrazovky](screenshot.en.png)

## Co to je

INDICATIV je osobní studijní projekt pro budoucí radioamatéry v Rumunsku. Obsahuje banku 723 otázek se čtyřmi možnostmi odpovědi, rozdělenou podle testů zkoušky: radiotechnika (469), předpisy (122), provozní postupy (67) a bezpečnost práce (65). Aplikace si lokálně pamatuje, na co jste odpověděli špatně, a tyto otázky vám ukazuje častěji.

**Aplikace není oficiálním materiálem ANCOM**, nevytvořila ji ani neschválila ANCOM a nemá právní hodnotu. Skutečná zkouška se může lišit (otázky, struktura, aktualizované předpisy).

## Funkce

Ověřeno v kódu i v prohlížeči:
- Trénink s rozloženým opakováním (algoritmus typu SM-2): nejdřív se objeví otázky k opakování a nové; ty, na které jste odpověděli špatně, se vrátí ve stejném kole po několika kartách. Velikost kola: 10, 20 nebo 30 otázek.
- Volba cílové třídy (IV, III, I/II); aplikace zobrazí příslušné testy (třída IV nemá test z radiotechniky; pro třídu III se v radiotechnice používají jen otázky úrovně A a B).
- Simulovaná zkouška se strukturou testů podle rozhodnutí ANCOM 245/2017 (počet otázek a minimální hranice pro každý test), bez zpětné vazby v průběhu, s výsledkem USPĚL/NEUSPĚL (ADMIS/RESPINS) a přehledem chyb.
- „Opakovat jen chyby“, „Rychlé opakování“ (předpisy + postupy), „Závěrečný sprint“, pokračování přerušeného kola.
- Ukazatel pokroku podle testů, série dnů studia a graf posledních 14 dnů.
- Přehled: fonetická abeceda (s hlasovým čtením, pokud ho prohlížeč nabízí), Q kódy, zkratky, report RST, tísňové signály, nouzové kmitočty (orientační, aktuálnost neověřena).
- Samostatné lokální profily, automatický/světlý/tmavý motiv, souhrn pokroku, export/import pokroku (JSON), vynulování.
- „Hledání v bance otázek“ (na obrazovce Přehled): hledá v textu otázky a v možnostech, ignoruje diakritiku a ukáže správnou odpověď; výsledky jsou omezeny na 30, se zprávami pro příliš krátké dotazy nebo dotazy bez výsledků.
- Klávesové zkratky v kvízu: 1–4 vyberou možnost, Enter/Space pokračují.

## Nové funkce (v2.0.0, 26. října 2026)

- **Adaptivní simulátor zkoušky**: zkušební test zachovává skutečnou strukturu zvolené třídy (části, počet otázek, minima); v režimu *Adaptivní* (výchozí) vybírá převážně otázky, které znáte nejméně, pomocí karet rozloženého opakování (neviděné, chybné, po termínu). Režim *Náhodný* zůstává jako u skutečné zkoušky.
- **Odhad úspěšnosti**: na obrazovce zkoušky hrubá šance na úspěch ve všech částech zkoušky s náhodnými otázkami, po částech, s podílem banky, který jste viděli, a nejslabšími kategoriemi. Jde o zjednodušený model z vaší historie (pravděpodobnost vybavení z karty SM-2, klesající u karet po termínu, poté binomický chvost pro každou část); **není to oficiální předpověď**, a banka zůstává neoficiální a částečně ověřená.
- Výsledky a historie uchovávají režim a odhad pořízený před zkouškou.

## Nové funkce (v1.1.0, 14. října 2026)

**Poznámka:** režim zkoušky již existoval (simulovaná zkouška se strukturou testů, bez zpětné vazby v průběhu, s výsledkem USPĚL/NEUSPĚL a přehledem chyb). Nebyl zdvojen; přidal jsem, co chybělo:

### Volitelný časovač v simulované zkoušce
Na obrazovce „Simulovaná zkouška“ zvolíte časový limit: **Žádný** (výchozí), 30, 60 nebo 90 minut. **Oficiální délka zkoušky v této aplikaci není stanovena** (neověřil jsem ji z oficiálního zdroje), takže hodnotu volíte vy. Časovač (`role="timer"`) se zobrazuje v liště otázky, v posledních 5 minutách zčervená, čtečkám obrazovky se ohlašuje v 10, 5 a 1 minutě a je založen na termínu (`Date.now`), takže se nezastaví, když je karta na pozadí. Po uplynutí se zkouška automaticky ukončí: **nezodpovězené otázky se počítají jako chybné** a verdikt to uvádí. Opuštění zkoušky časovač zastaví. Volba se uchovává v lokálním profilu (`settings.examMinutes`).

### Historie simulovaných zkoušek
Obrazovka „Simulovaná zkouška“ ukazuje posledních 5 zkoušek (datum, třída, USPĚL/NEUSPĚL, „čas vypršel“, podle případu). Data již v profilu existovala (`examLog`); nyní jsou viditelná. Export/import pokroku je uchovává.

### Transparentnost a záloha (fff-kit)

Kliknutí (nebo Enter) na zobrazenou verzi (`v 1.1.0 · 2026-10-14`) otevře okno „Transparentnost“: deklarované síťové hostitele (0 externích požadavků), klíče lokálního úložiště s velikostmi, použitá API, velikost a SHA-256 souboru (s ověřovačem pro stažený soubor) a **zálohu** dat aplikace do souboru `.fff.json` (volitelně šifrovanou heslem, AES-GCM 256 / PBKDF2; heslo nelze obnovit), import s potvrzením a smazání dat aplikace. Sada (`fff-kit`, moduly: core, label, bundle) je vložena do `index.html`, nevytváří síťové požadavky a nemění existující data; bez ní aplikace funguje stejně. Záloha sady zahrnuje klíče `localStorage` profilů INDICATIV (pokrok, nastavení, historie); vlastní export aplikace („Nastavení“ → export pokroku) zůstává k dispozici. Texty sady jsou v 8 jazycích (ro, en, fr, it, es, pt, hu, de); **překlady fr/it/es/pt/hu/de jsou automatické a nebyly ověřeny rodilými mluvčími**. Samotné rozhraní aplikace zůstává v rumunštině.

## Uživatelská příručka

1. Otevřete stránku a přečtěte si uvítací zprávu.
2. Na obrazovce „Domů“ zvolte cílovou třídu (IV, III nebo I/II).
3. Stiskněte „Trénovat nyní“ nebo vyberte test v části „Studium“.
4. Odpovídejte na otázky; po každé odpovědi stiskněte „Pokračovat“.
5. V části „Zkouška“ spustíte úplnou simulaci pro zvolenou třídu.
6. V „Nastavení“ exportujete pokrok (soubor JSON) jako zálohu a později jej můžete importovat.

## Soukromí a síť

- **Úložiště:** pokrok (opakování, statistiky, nastavení, profily) se ukládá do `localStorage` prohlížeče, jen ve vašem zařízení, se zpracováním chyb (pokud je úložiště blokováno, aplikace funguje bez ukládání). Nepoužívá cookies, `sessionStorage` ani IndexedDB.
- **Síť:** aplikace neprovádí žádná síťová volání (žádné `fetch`, žádné externí zdroje, žádní externí hostitelé). Stránka má restriktivní politiku CSP (`default-src 'none'`). Jediným odkazem je `mailto:` na autora, který se otevře, jen když na něj kliknete.
- **Oprávnění:** nežádá žádná oprávnění (žádný mikrofon, poloha ani kamera). Hlasové čtení fonetické abecedy používá syntézu řeči prohlížeče/systému; v některých prohlížečích mohou hlasy online poskytovat výrobce prohlížeče, mimo kontrolu aplikace.
- Export pokroku je lokálně stažený soubor; import čte soubor, který zvolíte, a před použitím ho ověří.

## Omezení a upozornění

- **Překlady otázek (v1.3.1):** všech 723 otázek (zadání a 4 možnosti) je k dispozici také v en, fr, it, es, pt, de, hu, zobrazených pod oficiálním rumunským textem (přepínač v Nastavení; vyhledávání je zahrnuje také). Rumunský text zůstává oficiálním textem zkoušky; překlady jsou **studijní pomůckou**, automatické, neověřené rodilými mluvčími a v aplikaci označené jako neoficiální. Regulační obsah (rozhodnutí ANCOM 245/2017, postupy) a otázky o bezpečnosti práce / první pomoci (např. úraz elektrickým proudem) jsou věrné překlady bez přidaných rad a **vyžadují odbornou nebo právní kontrolu**.
- **Neoficiální:** není to materiál ANCOM; platné oficiální texty najdete u ANCOM (ancom.ro, sekce Radioamatéři). Rozhodnutí ANCOM 245/2017 (konsolidované znění z 31.03.2022, změněné rozhodnutím 139/2022) je základem předpisů podle stránky ANCOM konzultované v říjnu 2026.
- **Banka otázek:** byla ověřena částečně. Číselné odpovědi z radiotechniky (přes 150 otázek) byly přepočítány skriptem a nebyly nalezeny žádné chybné odpovědi; zbývající otázky (koncepční, předpisy, postupy, bezpečnost práce) nebyly jednotlivě potvrzeny. Některé odpovědi odrážejí znění studijního materiálu a mohou být zastaralé (například barvy fázových vodičů, přesná pásma 70 cm, doba uchovávání deníku). Pokud najdete chybu, napište autorovi (kód otázky je uveden ve štítku nad ní).
- **Původ a práva k otázkám:** kapitoly I–III radiotechniky pocházejí podle autora ze „Seznamu témat“ zveřejněného ANCOM; kapitoly IV–IX z komunitních zdrojů (projekt SimEx), u nichž autor uvádí licenci GNU GPL; zbytek ze studijních materiálů připisovaných ANCOM Iași a komunitě radioamatérů. Právní status těchto textů nebyl objasněn; proto repozitář pro obsah nedeklaruje žádnou licenci (viz níže).
- Možnosti odpovědí se nemíchají (zachovává se pořadí z oficiálního materiálu), protože některé otázky odkazují na „předchozí odpovědi“.
- Simulace zkoušky je didaktická: výsledek USPĚL/NEUSPĚL nepředpovídá výsledek u skutečné zkoušky.
- Telegrafie není testem ve struktuře zkoušky podle rozhodnutí a zde se netrénuje.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje plně bez internetu.

## Stav a novinky verze 2.1.0 (2026-10-27)

- **Stav obsahu: není oficiálně ověřen úřadem ANCOM.** Banka 723 otázek nebyla ANCOM ověřena ani schválena; nyní se to zobrazuje i v aplikaci (obrazovka Domů). **Procento ověřených otázek nebylo stanoveno a netvrdí se.** Jediný fakt, který autor podporuje: číselné odpovědi z radiotechniky (přes 150 z 723) byly přepočítány skriptem.
- **Tlačítko „Nahlásit chybu“** u každé otázky (trénink a zkouška): otevře váš vlastní e-mailový klient se zprávou pro alexio@trom.tf, předvyplněnou kódem a zadáním otázky. **Aplikace nic neodesílá automaticky** (žádná síť, CSP beze změny).
- **Hodnoticí schéma ANCOM**: simulace zkoušky s časovačem již existovala. Schéma (otázky / minimum na test) bylo 2026-10-27 porovnáno s čl. 14 rozhodnutí ANCOM 245/2017, původní znění M.Of. 261/2017, jak je reprodukováno na legeaz.net — hodnoty se shodují. Rozhodnutí délku zkoušky nestanoví; pozdější změny (rozhodnutí 139/2022) a konsolidované znění **nebyly zkontrolovány** -> „k ověření“ na ancom.ro. Poznámka se zobrazuje na obrazovce Zkouška.
- Nové texty existují v 8 jazycích; překlady fr/it/es/pt/hu/de jsou automatické a nebyly ověřeny rodilými mluvčími.

## Historie / Seznam změn

### 2.2.0 — 2026-10-27 (předchozí: 2.1.0)

- Nový test `tests/barem.test.mjs` (bez prohlížeče): hodnoticí schéma simulace (`EXAM_STRUCTURE`) zůstává shodné s čl. 14 rozhodnutí ANCOM 245/2017, původní znění (M.Of. 261/2017). Žádná změna chování.
- **Stále neimplementováno**: oficiální ověření banky (vyžaduje ANCOM); potvrzení schématu podle platného konsolidovaného znění / rozhodnutí 139/2022 (z pracovního prostředí není dostupný žádný ověřený zdroj — jen původní znění na legeaz.net); oficiální délka zkoušky (v rozhodnutí není stanovena); procento ověřených otázek zůstává **neměřeno**.

### 2.1.0 — 2026-10-27 (předchozí: 2.0.0)

- Tlačítko „Nahlásit chybu“ (mailto), upozornění „banka otázek není oficiálně ověřena úřadem ANCOM“ a poznámka k hodnoticímu schématu (čl. 14, rozhodnutí 245/2017); procento ověřených otázek se netvrdí.

### 1.3.9 — 2026-10-23

- Oprava: série dnů studia se vynulovala na 1, když jste studovali v první hodině po jarní změně času (včerejšek se počítal jako „teď − 24 h“); nyní se používá předchozí kalendářní den. Nový regresní test.

### 1.3.8 — 2026-10-23

- Dialogy: nativní okna `alert`/`confirm`/`prompt` byla nahrazena přístupnými, přeloženými dialogy `FFF.dialog` (klávesnice, past na fokus, Escape) se stejným chováním (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu. Dotykové cíle/text opraveny v aplikaci.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.
### 1.3.4 — 2026-10-22
- Offline: přidán skutečný service worker a manifest webové aplikace s ikonami (instalovatelné; trenér se po první návštěvě otevře bez připojení). Starý vložený manifest data: byl odstraněn.
- Blokující zprávy `alert()` při importu pokroku a `prompt()` prohlížeče pro přidání profilu byly nahrazeny nemodálním oznámením a dialogem v aplikaci (přeloženo do všech 8 jazyků).

### 1.3.3 — 2026-10-22
- Skryté šablony „0 z 0 správně“ a „Prošli jste všemi částmi“ jsou nyní v jazykovém slovníku (8 jazyků).

### 1.3.2 — 2026-10-22
- Oprava překladu: banner pokračování, podštítky tréninku a přehledu a tlačítko zkoušky „přehled chyb“ již v jiných jazycích nezobrazují rumunský text.

- 1.3.1 — 2026-10-19: překladová pomůcka pro celou banku otázek (723 otázek) v 7 jazycích, zobrazená pod oficiálním rumunským textem; přeloženy byly také kategorie, předměty a 19 nápověd ke vzorcům.
- 1.2.0 — 2026-10-19: po odpovědi, v tréninku, odkaz „číst v ETER“ (nová karta) na oddíl, který pokrývá téma otázky (~136 z 723 otázek); odkaz na Abecedy u fonetického přehledu. Jen odkazy, žádné síťové požadavky.
- 1.1.0 — 2026-10-14: volitelný časovač v simulované zkoušce (s automatickým ukončením a zbývajícími otázkami počítanými jako chybné); historie posledních 5 zkoušek; sada fff-kit (Transparentnost + záloha). Banka otázek se nezměnila.

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- Vzorce zobrazené po odpovědi v tréninku nyní pokrývají 100 z 216 číselných otázek z radiotechniky (dříve 29): sériové a paralelní odpory, žárovka se sériovým rezistorem, indukčnost na feritovém toroidu (AL), šířka pásma a index modulace NBFM, výkon na zátěži, poměr zisku dBd, předpony SI a kmitočet–perioda. Každá rodina byla číselně ověřena skriptem proti správné odpovědi všech odpovídajících otázek (56 vypočitatelných otázek, 0 neshod).
- Po každé odpovědi v tréninku se nyní zobrazuje správná odpověď, téma otázky a, pokud existuje, užitečný vzorec (nejen „Správně.“). Individuální vysvětlení ke všem 723 otázkám v bance zatím neexistují.
- Přidáno hledání v bance otázek (Přehled); název aplikace je nyní `<h1>` a obrazovka Přehled používá správnou hierarchii nadpisů; styl pro tisk (bez navigační lišty); CSP: `script-src` pomocí otisku SHA-256, bez `'unsafe-inline'`.
- Diakritika s cedillou (ş, ţ) v rozhraní a v bance byla nahrazena správnou formou s čárkou (ș, ț).
- Navigační lišta na mobilu nyní sleduje motiv (byla vždy tmavá, s nedostatečným kontrastem ve světlém motivu).
- Sémantická struktura (`header`, `main`, `nav`) pro přístupnost; axe-core: 0 porušení při 1280 a 360 px.
- Předpisy nebylo 11.10.2026 možné nezávisle znovu ověřit; text v „Omezení a upozornění“ zůstává ten z října 2026, s odkazem na ANCOM.

## Licence

Licence zatím není deklarována. Vzhledem k původu otázek (včetně komunitních materiálů uvedených pod GNU GPL) závisí volba licence pro obsah na objasnění práv.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Shrnutí

INDICATIV je neoficiální offline trenér v jediném souboru (v rumunštině) ke zkoušce ANCOM pro radioamatéry: 723 otázek s výběrem odpovědi, rozložené opakování SM-2 a simulovaná zkouška podle struktury z rozhodnutí ANCOM 245/2017. Pokrok se ukládá jen do `localStorage` prohlížeče; aplikace neprovádí žádné síťové požadavky (přísná CSP). Není to oficiální materiál ANCOM; licencování textů otázek není vyřešeno, proto zatím není deklarována žádná licence.
