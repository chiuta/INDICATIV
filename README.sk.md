# INDICATIV — trenažér na skúšku rádioamatérov ANCOM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná (aplikácia); obsah nie je oficiálne overený úradom ANCOM · **Offline:** úplne (žiadne sieťové požiadavky; odkazy mailto/ETER sa otvoria až po kliknutí)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline, neoficiálny trenažér na skúšku rádioamatérov (radioamator) ANCOM: rozložené opakovanie a simulovaná skúška v jedinom súbore HTML. Doplnok k [ETER](https://chiuta.github.io/ETER/).

**Živá aplikácia:** https://chiuta.github.io/INDICATIV/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

INDICATIV je osobný študijný projekt pre budúcich rádioamatérov v Rumunsku. Obsahuje banku 723 otázok so štyrmi možnosťami odpovede, rozdelených podľa testov skúšky: rádiotechnika (469), predpisy (122), prevádzkové postupy (67) a bezpečnosť pri práci (65). Aplikácia si lokálne pamätá, čo ste zodpovedali nesprávne, a tieto otázky vám ukazuje častejšie.

**Aplikácia nie je oficiálnym materiálom ANCOM**, nevytvoril ju ani neschválil ANCOM a nemá právnu hodnotu. Skutočná skúška sa môže líšiť (otázky, štruktúra, aktualizované predpisy).

## Funkcie

Overené v kóde a v prehliadači:
- Tréning s rozloženým opakovaním (algoritmus typu SM-2): najprv sa zobrazia otázky, ktoré sú na rade, a nové; tie, ktoré ste zodpovedali nesprávne, sa vrátia v tom istom kole po niekoľkých kartách. Veľkosť kola: 10, 20 alebo 30 otázok.
- Voľba cieľovej triedy (IV, III, I/II); aplikácia zobrazí príslušné testy (trieda IV nemá test z rádiotechniky; pre triedu III rádiotechnika používa iba otázky úrovne A a B).
- Simulovaná skúška so štruktúrou testov z rozhodnutia ANCOM 245/2017 (počet otázok a minimálna hranica pre každý test), bez spätnej väzby počas skúšky, s výsledkom ÚSPEŠNÝ/NEÚSPEŠNÝ (ADMIS/RESPINS) a prehľadom chýb.
- „Prejsť iba chyby“, „Rýchle opakovanie“ (predpisy + postupy), „Záverečný šprint“, pokračovanie prerušeného kola.
- Ukazovateľ pokroku pre každý test, séria dní štúdia a graf za posledných 14 dní.
- Referencie: fonetická abeceda (s hlasovým čítaním, ak ho prehliadač ponúka), Q-kódy, skratky, report RST, tiesňové signály, núdzové frekvencie (orientačné, aktuálnosť nebola overená).
- Samostatné lokálne profily, automatický/svetlý/tmavý motív, súhrn pokroku, export/import pokroku (JSON), obnovenie pôvodného stavu.
- „Hľadať v banke otázok“ (na obrazovke Referencie): prehľadáva text otázky a možnosti bez ohľadu na diakritiku a zobrazí správnu odpoveď; výsledky sú obmedzené na 30, s hláseniami pre príliš krátke dopyty alebo dopyty bez výsledkov.
- Klávesové skratky v kvíze: 1–4 vyberú možnosť, Enter/Medzerník pokračujú.

## Novinky (v2.0.0, 26. októbra 2026)

- **Adaptívny simulátor skúšky**: skúšobná skúška zachováva skutočnú štruktúru zvolenej triedy (časti, počet otázok, minimá); v režime *Adaptívny* (predvolený) ťahá prevažne otázky, ktoré poznáte najhoršie, pomocou kariet rozloženého opakovania (nevidené, zmeškané, po termíne). Režim *Náhodný* ostáva ako pri skutočnej skúške.
- **Odhad úspešnosti**: na obrazovke skúšky hrubá šanca na úspech vo všetkých častiach skúšky s náhodnými otázkami, po jednotlivých častiach, s podielom banky, ktorý ste videli, a najslabšími kategóriami. Je to zjednodušený model z vašej histórie (pravdepodobnosť spomenutia z karty SM-2, klesajúca pre karty po termíne, potom binomický chvost pre každú časť); **nie je to oficiálna predpoveď** a banka ostáva neoficiálna a čiastočne overená.
- Výsledky a história uchovávajú režim a odhad urobený pred skúškou.

## Novinky (v1.1.0, 14. októbra 2026)

**Poznámka:** režim skúšky už existoval (simulovaná skúška so štruktúrou testov, bez spätnej väzby počas skúšky, s výsledkom ÚSPEŠNÝ/NEÚSPEŠNÝ a prehľadom chýb). Nebol zduplikovaný; pridal som to, čo chýbalo:

### Voliteľný časovač v simulovanej skúške
Na obrazovke „Simulovaná skúška“ si zvolíte časový limit: **Žiadny** (predvolený), 30, 60 alebo 90 minút. **Oficiálna dĺžka skúšky nie je v tejto aplikácii stanovená** (neoveril som ju z oficiálneho zdroja), preto hodnotu volíte vy. Časovač (`role="timer"`) sa zobrazí v paneli otázky, v posledných 5 minútach zčervenie, oznamuje sa pri 10, 5 a 1 minúte pre čítačky obrazovky a vychádza z termínu (`Date.now`), takže sa nezastaví, keď je karta na pozadí. Keď uplynie, skúška sa automaticky skončí: **nezodpovedané otázky sa počítajú ako nesprávne** a verdikt to uvádza. Opustenie skúšky časovač zastaví. Voľba sa uchová v lokálnom profile (`settings.examMinutes`).

### História simulovaných skúšok
Obrazovka „Simulovaná skúška“ zobrazuje posledných 5 skúšok (dátum, trieda, ÚSPEŠNÝ/NEÚSPEŠNÝ, podľa okolností „čas vypršal“). Údaje už v profile existovali (`examLog`); teraz sú viditeľné. Export/import pokroku ich zachováva.

### Transparentnosť a záloha (fff-kit)

Kliknutie (alebo Enter) na zobrazenú verziu (`v 1.1.0 · 2026-10-14`) otvorí okno „Transparentnosť“: deklarované sieťové hostiteľské servery (0 externých požiadaviek), kľúče lokálneho úložiska s veľkosťami, použité API, veľkosť a SHA-256 súboru (s overovačom pre stiahnutý súbor) a **záloha** údajov aplikácie do súboru `.fff.json` (voliteľne šifrovaná heslom, AES-GCM 256 / PBKDF2; heslo sa nedá obnoviť), import s potvrdením a odstránenie údajov aplikácie. Súprava (`fff-kit`, moduly: core, label, bundle) je vložená do `index.html`, nevykonáva sieťové požiadavky a nemení existujúce údaje; bez nej aplikácia funguje rovnako. Záloha súpravy zahŕňa kľúče `localStorage` profilov INDICATIV (pokrok, nastavenia, história); vlastný export aplikácie („Nastavenia“ → export pokroku) ostáva dostupný. Texty súpravy sú v 8 jazykoch (ro, en, fr, it, es, pt, hu, de); **preklady fr/it/es/pt/hu/de sú automatické a nie sú overené rodenými hovoriacimi**. Samotné rozhranie aplikácie ostáva v rumunčine.

## Používateľská príručka

1. Otvorte stránku a prečítajte si uvítaciu správu.
2. Na obrazovke „Domov“ zvoľte cieľovú triedu (IV, III alebo I/II).
3. Stlačte „Trénovať teraz“ alebo zvoľte test v časti „Štúdium“.
4. Odpovedajte na otázky; po každej odpovedi stlačte „Pokračovať“.
5. Z „Skúšky“ spustíte úplnú simuláciu pre zvolenú triedu.
6. V „Nastaveniach“ exportujete pokrok (súbor JSON) ako zálohu a môžete ho neskôr importovať.

## Súkromie a sieť

- **Úložisko:** pokrok (opakovania, štatistiky, nastavenia, profily) sa ukladá do `localStorage` prehliadača, iba vo vašom zariadení, so spracovaním chýb (ak je úložisko zablokované, aplikácia funguje bez ukladania). Nepoužíva cookies, `sessionStorage` ani IndexedDB.
- **Sieť:** aplikácia nevykonáva žiadne sieťové volania (žiadne `fetch`, žiadne externé zdroje, žiadne externé hostiteľské servery). Stránka má reštriktívnu politiku CSP (`default-src 'none'`). Jediným odkazom je `mailto:` na autora, ktorý sa otvorí, iba ak naň kliknete.
- **Oprávnenia:** nežiada žiadne oprávnenia (žiadny mikrofón, poloha ani kamera). Hlasové čítanie fonetickej abecedy používa syntézu reči prehliadača/systému; v niektorých prehliadačoch môže hlasy poskytovať online dodávateľ prehliadača, mimo kontroly aplikácie.
- Export pokroku je lokálne stiahnutý súbor; import číta súbor, ktorý ste si vybrali, a pred použitím ho overí.

## Obmedzenia a upozornenia

- **Preklady otázok (v1.3.1):** všetkých 723 otázok (znenie a 4 možnosti) je k dispozícii aj v en, fr, it, es, pt, de, hu, zobrazených pod oficiálnym rumunským textom (prepínač v Nastaveniach; vyhľadávanie ich tiež pokrýva). Rumunský text ostáva oficiálnym textom skúšky; preklady sú **študijná pomôcka**, automatické, neoverené rodenými hovoriacimi a v aplikácii označené ako neoficiálne. Regulačný obsah (rozhodnutie ANCOM 245/2017, postupy) a otázky o bezpečnosti pri práci / prvej pomoci (napr. zásah elektrickým prúdom) sú vernými prekladmi bez pridaných rád a **vyžadujú odbornú alebo právnu kontrolu**.
- **Neoficiálne:** nie je to materiál ANCOM; oficiálne platné texty nájdete na ANCOM (ancom.ro, sekcia Rádioamatéri). Rozhodnutie ANCOM 245/2017 (konsolidované znenie z 31.03.2022, zmenené rozhodnutím 139/2022) je základom predpisov podľa stránky ANCOM konzultovanej v októbri 2026.
- **Banka otázok:** bola čiastočne overená. Číselné odpovede z rádiotechniky (viac ako 150 otázok) boli prepočítané skriptom a neboli nájdené nesprávne odpovede; zvyšné otázky (koncepčné, predpisy, postupy, bezpečnosť pri práci) neboli jednotlivo potvrdené. Niektoré odpovede odrážajú znenie študijného materiálu a môžu byť zastarané (napríklad farby fázových vodičov, presné pásma 70 cm, doba uchovávania denníka). Ak nájdete chybu, napíšte autorovi (kód otázky sa zobrazuje v štítku nad ňou).
- **Pôvod a práva k otázkam:** kapitoly I–III rádiotechniky pochádzajú podľa autora zo „Zoznamu tém“ zverejneného úradom ANCOM; kapitoly IV–IX z komunitných zdrojov (projekt SimEx), pri ktorých autor uvádza licenciu GNU GPL; zvyšok zo študijných materiálov pripisovaných ANCOM Iași a komunite rádioamatérov. Právny stav týchto textov nebol objasnený; preto repozitár pre obsah nedeklaruje žiadnu licenciu (pozri nižšie).
- Možnosti odpovedí sa nemiešajú (zachováva sa poradie z oficiálneho materiálu), pretože niektoré otázky odkazujú na „predchádzajúce odpovede“.
- Simulácia skúšky je didaktická: výsledok ÚSPEŠNÝ/NEÚSPEŠNÝ nepredpovedá výsledok na skutočnej skúške.
- Telegrafia nie je testom v štruktúre skúšky podľa rozhodnutia a tu sa netrénuje.

## Spustenie lokálne / offline

Stiahnite si `index.html` a otvorte ho v prehliadači; funguje úplne bez internetu.

## Stav a novinky 2.1.0 (2026-10-27)

- **Stav obsahu: nie je oficiálne overený úradom ANCOM.** Banka 723 otázok nebola ANCOM overená ani schválená; toto sa teraz zobrazuje aj v aplikácii (obrazovka Domov). **Percento overených otázok nebolo stanovené a netvrdí sa.** Jediný fakt, ktorý autor podporuje: číselné odpovede z rádiotechniky (viac ako 150 zo 723) boli prepočítané skriptom.
- **Tlačidlo „Nahlásiť chybu“** pri každej otázke (tréning a skúška): otvorí váš vlastný e-mailový klient so správou pre alexio@trom.tf, vopred vyplnenou kódom a znením otázky. **Aplikácia nič neodosiela automaticky** (žiadna sieť, CSP nezmenená).
- **Bodovacia schéma ANCOM**: simulácia skúšky s časovačom už existovala. Schéma (otázky / minimum pre každý test) bola 2026-10-27 porovnaná s čl. 14 rozhodnutia ANCOM 245/2017, pôvodné znenie M.Of. 261/2017 tak, ako je reprodukované na legeaz.net — hodnoty sa zhodujú. Rozhodnutie nestanovuje dĺžku skúšky; neskoršie zmeny (rozhodnutie 139/2022) a konsolidované znenie **neboli skontrolované** -> „na overenie“ na ancom.ro. Poznámka sa zobrazuje na obrazovke Skúška.
- Nové texty existujú v 8 jazykoch; preklady fr/it/es/pt/hu/de sú automatické a neoverené rodenými hovoriacimi.

## História / Zoznam zmien

### 2.2.0 — 2026-10-27 (predchádzajúca: 2.1.0)

- Nový test `tests/barem.test.mjs` (bez prehliadača): bodovacia schéma simulácie (`EXAM_STRUCTURE`) ostáva rovnaká ako čl. 14 rozhodnutia ANCOM 245/2017, pôvodné znenie (M.Of. 261/2017). Žiadna zmena správania.
- **Stále neimplementované**: oficiálne overenie banky (potrebný ANCOM); potvrdenie schémy voči platnému konsolidovanému textu / rozhodnutiu 139/2022 (z pracovného prostredia nie je dostupný žiadny overený zdroj — iba pôvodné znenie na legeaz.net); oficiálna dĺžka skúšky (v rozhodnutí nestanovená); percento overených otázok ostáva **nezmerané**.

### 2.1.0 — 2026-10-27 (predchádzajúca: 2.0.0)

- Tlačidlo „Nahlásiť chybu“ (mailto), upozornenie „banka otázok nie je oficiálne overená úradom ANCOM“ a poznámka o bodovacej schéme (čl. 14, rozhodnutie 245/2017); percento overených otázok sa netvrdí.

### 1.3.9 — 2026-10-23

- Oprava: séria dní štúdia sa vynulovala na 1, keď ste študovali v prvej hodine po jarnej zmene na letný čas (včerajšok sa počítal ako „teraz − 24 h“); teraz sa používa predchádzajúci kalendárny deň. Nový regresný test.

### 1.3.8 — 2026-10-23

- Dialógy: natívne okná `alert`/`confirm`/`prompt` boli nahradené prístupnými, preloženými dialógmi `FFF.dialog` (klávesnica, zachytenie fokusu, Escape) s rovnakým správaním (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.
### 1.3.4 — 2026-10-22
- Offline: pridaný skutočný service worker a manifest webovej aplikácie s ikonami (inštalovateľná; trenažér sa po prvej návšteve otvorí bez pripojenia). Starý vložený manifest data: bol odstránený.
- Blokujúce správy `alert()` pri importe pokroku a `prompt()` prehliadača na pridanie profilu boli nahradené nemodálnym oznámením a dialógom v aplikácii (preložené do všetkých 8 jazykov).

### 1.3.3 — 2026-10-22
- Skryté šablóny „0 z 0 správne“ a „Zvládli ste všetky časti“ sú teraz v jazykovom slovníku (8 jazykov).

### 1.3.2 — 2026-10-22
- Oprava prekladu: banner pokračovania, podštítky tréningu a prehľadu a tlačidlo „prejsť chyby“ na skúške už v iných jazykoch nezobrazujú rumunský text.

- 1.3.1 — 2026-10-19: študijná pomôcka s prekladom celej banky otázok (723 otázok) do 7 jazykov, zobrazená pod oficiálnym rumunským textom; preložené sú aj kategórie, predmety a 19 nápovedí k vzorcom.
- 1.2.0 — 2026-10-19: po odpovedi, v tréningu, odkaz „čítať v ETER“ (nová karta) na časť, ktorá pokrýva tému otázky (~136 zo 723 otázok); odkaz na Abecedy vo fonetických referenciách. Iba odkazy, žiadne sieťové požiadavky.
- 1.1.0 — 2026-10-14: voliteľný časovač v simulovanej skúške (s automatickým ukončením a započítaním zostávajúcich otázok ako nesprávnych); história posledných 5 skúšok; súprava fff-kit (Transparentnosť + záloha). Banka otázok sa nezmenila.

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Vzorce zobrazené po odpovedi v tréningu teraz pokrývajú 100 z 216 číselných otázok z rádiotechniky (predtým 29): sériové a paralelné odpory, žiarovka so sériovým odporom, indukčnosť na feritovom toroide (AL), šírka pásma a index modulácie NBFM, výkon na záťaži, pomer zisku v dBd, predpony SI a frekvencia–perióda. Každá rodina bola číselne overená skriptom voči správnej odpovedi všetkých zodpovedajúcich otázok (56 vypočítateľných otázok, 0 nezhôd).
- Po každej odpovedi v tréningu sa teraz zobrazuje správna odpoveď, téma otázky a, ak existuje, užitočný vzorec (nielen „Správne.“). Individuálne vysvetlenia pre všetkých 723 otázok v banke zatiaľ neexistujú.
- Pridané vyhľadávanie v banke otázok (Referencie); názov aplikácie je teraz `<h1>` a obrazovka Referencie používa správnu hierarchiu nadpisov; štýl pre tlač (bez navigačného panela); CSP: `script-src` podľa hashu SHA-256, bez `'unsafe-inline'`.
- Diakritika so sedilou (ş, ţ) v rozhraní a v banke bola nahradená správnou formou s čiarkou (ș, ț).
- Navigačný panel na mobile teraz sleduje motív (bol vždy tmavý, s nedostatočným kontrastom vo svetlom motíve).
- Sémantická štruktúra (`header`, `main`, `nav`) pre prístupnosť; axe-core: 0 porušení pri 1280 a 360 px.
- Predpisy sa 11.10.2026 nepodarilo nezávisle znova overiť; text v „Obmedzeniach a upozorneniach“ ostáva textom z októbra 2026 s odkazom na ANCOM.

## Licencia

Licencia zatiaľ nie je deklarovaná. Vzhľadom na pôvod otázok (vrátane komunitných materiálov uvedených pod GNU GPL) výber licencie pre obsah závisí od objasnenia práv.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

INDICATIV je jednosúborový, offline, neoficiálny trenažér (v rumunčine) na skúšku rádioamatérov ANCOM: 723 otázok s výberom odpovede, rozložené opakovanie SM-2 a simulovaná skúška podľa štruktúry z rozhodnutia ANCOM 245/2017. Pokrok sa ukladá iba do `localStorage` prehliadača; aplikácia nevykonáva žiadne sieťové požiadavky (prísna CSP). Nie je to oficiálny materiál ANCOM; licencovanie textov otázok nie je vyriešené, preto zatiaľ nie je deklarovaná žiadna licencia.
