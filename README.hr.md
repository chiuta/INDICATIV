# INDICATIV — trener za ispit ANCOM-a za radioamatere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilno (aplikacija); sadržaj nije službeno potvrđen od strane ANCOM-a · **Izvan mreže:** potpuno (bez mrežnih zahtjeva; poveznice mailto/ETER otvaraju se tek na klik)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Neslužbeni trener za ispit ANCOM-a za radioamatere (radioamator) koji radi izvan mreže: ponavljanje u razmacima i simulirani ispit, u jednoj HTML datoteci. Pratilac aplikacije [ETER](https://chiuta.github.io/ETER/).

**Aplikacija uživo:** https://chiuta.github.io/INDICATIV/

![Snimka zaslona](screenshot.en.png)

## Što je to

INDICATIV je osobni studijski projekt za buduće radioamatere u Rumunjskoj. Sadrži banku od 723 pitanja s po četiri ponuđena odgovora, podijeljenu prema testovima ispita: radiotehnika (469), propisi (122), operativni postupci (67) i zaštita na radu (65). Aplikacija lokalno pamti na što ste odgovorili pogrešno i te vam pitanja prikazuje češće.

**Aplikacija nije službeni materijal ANCOM-a**, ne izrađuje je niti podržava ANCOM i nema pravnu vrijednost. Stvarni ispit može se razlikovati (pitanja, struktura, ažurirani propisi).

## Značajke

Provjereno u kodu i u pregledniku:
- Trening s ponavljanjem u razmacima (algoritam tipa SM-2): prvo se pojavljuju pitanja za ponavljanje i nova pitanja; ona na koja ste pogrešno odgovorili vraćaju se u istom krugu nakon nekoliko kartica. Veličina kruga: 10, 20 ili 30 pitanja.
- Odabir ciljnog razreda (IV, III, I/II); aplikacija prikazuje relevantne testove (razred IV nema test iz radiotehnike; za razred III radiotehnika koristi samo pitanja razine A i B).
- Simulirani ispit sa strukturom testova iz Odluke ANCOM-a 245/2017 (broj pitanja i minimalni prag po testu), bez povratne informacije tijekom ispita, s rezultatom POLOŽIO/PAO (ADMIS/RESPINS) i pregledom pogrešaka.
- „Pregled samo pogrešaka“, „Brzi pregled“ (propisi + postupci), „Završni sprint“, nastavak prekinutog kruga.
- Pokazatelj napretka po testu, niz dana učenja i grafikon posljednjih 14 dana.
- Referenca: fonetska abeceda (s glasovnim čitanjem, ako ga preglednik nudi), Q-kodovi, kratice, RST izvještaj, signali za pomoć u nevolji, frekvencije za hitne slučajeve (okvirne, nije provjereno jesu li ažurne).
- Zasebni lokalni profili, automatska/svijetla/tamna tema, sažetak napretka, izvoz/uvoz napretka (JSON), poništavanje.
- „Pretraživanje banke pitanja“ (na zaslonu Referenca): pretražuje tekst pitanja i ponuđene odgovore, zanemarujući dijakritike, i prikazuje točan odgovor; rezultati su ograničeni na 30, s porukama za prekratke upite ili upite bez rezultata.
- Tipkovnički prečaci u kvizu: 1–4 biraju odgovor, Enter/Space nastavljaju.

## Nove značajke (v2.0.0, 26. listopada 2026.)

- **Prilagodljivi simulator ispita**: probni ispit zadržava stvarnu strukturu odabranog razreda (dijelovi, broj pitanja, minimumi); u načinu *Prilagodljivo* (zadano) uglavnom se izvlače pitanja koja najslabije znate, pomoću kartica ponavljanja u razmacima (neviđena, pogrešno odgovorena, zakašnjela). Način *Nasumično* ostaje kao na pravom ispitu.
- **Procjena prolaznosti**: na zaslonu ispita, okvirna šansa za prolaz svih dijelova na ispitu s nasumičnim pitanjima, po dijelu, s udjelom banke koji ste vidjeli i najslabijim kategorijama. To je pojednostavljeni model iz vaše povijesti (vjerojatnost prisjećanja s SM-2 kartice, opadajuća za zakašnjele kartice, zatim binomni rep po dijelu); **nije službena prognoza**, a banka ostaje neslužbena i djelomično provjerena.
- Rezultati i povijest čuvaju način i procjenu učinjenu prije ispita.

## Nove značajke (v1.1.0, 14. listopada 2026.)

**Napomena:** način ispita već je postojao (simulirani ispit sa strukturom testova, bez povratne informacije tijekom ispita, rezultat POLOŽIO/PAO i pregled pogrešaka). Nije dupliciran; dodao sam ono što je nedostajalo:

### Neobvezni mjerač vremena u simuliranom ispitu
Na zaslonu „Simulirani ispit“ birate vremensko ograničenje: **Nema** (zadano), 30, 60 ili 90 minuta. **Službeno trajanje ispita nije utvrđeno u ovoj aplikaciji** (nisam ga potvrdio iz službenog izvora), pa vrijednost birate vi. Mjerač vremena (`role="timer"`) pojavljuje se u traci pitanja, postaje crven u posljednjih 5 minuta, najavljuje se na 10, 5 i 1 minuti čitačima zaslona i temelji se na roku (`Date.now`), pa se ne zamrzava kad je kartica u pozadini. Kad istekne, ispit se automatski završava: **neodgovorena pitanja računaju se kao pogrešna**, a presuda to navodi. Odustajanje od ispita zaustavlja mjerač. Izbor se čuva u lokalnom profilu (`settings.examMinutes`).

### Povijest simuliranih ispita
Zaslon „Simulirani ispit“ prikazuje posljednjih 5 ispita (datum, razred, POLOŽIO/PAO, „vrijeme isteklo“, prema slučaju). Podaci su već postojali u profilu (`examLog`); sada su vidljivi. Izvoz/uvoz napretka ih čuva.

### Transparentnost i sigurnosna kopija (fff-kit)

Klik (ili Enter) na prikazanu verziju (`v 1.1.0 · 2026-10-14`) otvara prozor „Transparentnost“: deklarirani mrežni poslužitelji (0 vanjskih zahtjeva), ključevi lokalne pohrane s veličinama, korištena sučelja API, veličina i SHA-256 datoteke (s provjeravačem za preuzetu datoteku) te **sigurnosna kopija** podataka aplikacije u datoteku `.fff.json` (po želji šifrirana lozinkom, AES-GCM 256 / PBKDF2; lozinka se ne može povratiti), uvoz uz potvrdu i brisanje podataka aplikacije. Komplet (`fff-kit`, moduli: core, label, bundle) zalijepljen je u `index.html`, ne šalje mrežne zahtjeve i ne mijenja postojeće podatke; bez njega aplikacija radi jednako. Sigurnosna kopija kompleta obuhvaća ključeve `localStorage` profila INDICATIV-a (napredak, postavke, povijest); vlastiti izvoz aplikacije („Postavke“ → izvoz napretka) ostaje dostupan. Tekstovi kompleta dostupni su na 8 jezika (ro, en, fr, it, es, pt, hu, de); **prijevodi na fr/it/es/pt/hu/de automatski su i nisu provjereni od izvornih govornika**. Samo sučelje aplikacije ostaje na rumunjskom.

## Korisnički vodič

1. Otvorite stranicu i pročitajte poruku dobrodošlice.
2. Na zaslonu „Početna“ odaberite ciljni razred (IV, III ili I/II).
3. Pritisnite „Treniraj sada“ ili odaberite test iz „Učenje“.
4. Odgovarajte na pitanja; nakon svakog odgovora pritisnite „Nastavi“.
5. Iz „Ispit“ pokrećete potpunu simulaciju za odabrani razred.
6. U „Postavke“ izvozite napredak (JSON datoteka) kao sigurnosnu kopiju i kasnije ga možete uvesti.

## Privatnost i mreža

- **Pohrana:** napredak (ponavljanja, statistika, postavke, profili) sprema se u `localStorage` preglednika, samo na vašem uređaju, uz obradu pogrešaka (ako je pohrana blokirana, aplikacija radi bez spremanja). Ne koristi kolačiće, `sessionStorage` ni IndexedDB.
- **Mreža:** aplikacija ne šalje nikakve mrežne pozive (bez `fetch`, bez vanjskih resursa, bez vanjskih poslužitelja). Stranica ima restriktivnu CSP politiku (`default-src 'none'`). Jedina poveznica je `mailto:` prema autoru, koja se otvara samo ako je pritisnete.
- **Dopuštenja:** ne traži nikakva dopuštenja (bez mikrofona, lokacije ili kamere). Glasovno čitanje fonetske abecede koristi sintezu govora preglednika/sustava; u nekim preglednicima glasove može putem mreže davati proizvođač preglednika, izvan kontrole aplikacije.
- Izvoz napretka je lokalno preuzeta datoteka; uvoz čita datoteku koju vi odaberete i provjerava je prije korištenja.

## Ograničenja i upozorenja

- **Prijevodi pitanja (v1.3.1):** svih 723 pitanja (tekst i 4 ponuđena odgovora) dostupna su i na en, fr, it, es, pt, de, hu, prikazana ispod službenog rumunjskog teksta (prekidač u Postavkama; pretraživanje ih također obuhvaća). Rumunjski tekst ostaje službeni tekst ispita; prijevodi su **pomoć pri učenju**, automatski, nisu provjereni od izvornih govornika i u aplikaciji su označeni kao neslužbeni. Regulatorni sadržaj (Odluka ANCOM-a 245/2017, postupci) i pitanja o zaštiti na radu / prvoj pomoći (npr. strujni udar) vjerni su prijevodi bez dodanih savjeta i **trebaju stručnu ili pravnu provjeru**.
- **Neslužbeno:** nije materijal ANCOM-a; službeni tekstovi na snazi nalaze se na ANCOM-u (ancom.ro, odjeljak Radioamateri). Odluka ANCOM-a 245/2017 (pročišćeni tekst od 31.03.2022., izmijenjen Odlukom 139/2022) osnova je propisa, prema stranici ANCOM-a konzultiranoj u listopadu 2026.
- **Banka pitanja:** djelomično je provjerena. Numerički odgovori iz radiotehnike (više od 150 pitanja) ponovno su izračunati skriptom i nisu pronađeni pogrešni odgovori; preostala pitanja (konceptualna, propisi, postupci, zaštita na radu) nisu pojedinačno potvrđena. Neki odgovori odražavaju formulaciju gradiva za učenje i mogu biti zastarjeli (na primjer boje faznih vodiča, točni pojasevi od 70 cm, rok čuvanja dnevnika). Ako nađete pogrešku, javite se autoru (šifra pitanja nalazi se u oznaci iznad njega).
- **Podrijetlo i prava nad pitanjima:** poglavlja I–III radiotehnike potječu, prema autoru, iz „Popisa tema“ koji je objavio ANCOM; poglavlja IV–IX iz izvora zajednice (projekt SimEx), za koje autor navodi licenciju GNU GPL; ostalo iz gradiva za učenje koje se pripisuje ANCOM-u Iași i zajednici radioamatera. Pravni status tih tekstova nije razjašnjen; stoga repozitorij ne deklarira licenciju za sadržaj (vidi niže).
- Ponuđeni odgovori ne miješaju se (zadržan je redoslijed iz službenog materijala), jer se neka pitanja odnose na „prethodne odgovore“.
- Simulacija ispita je didaktička: rezultat POLOŽIO/PAO ne predviđa rezultat na pravom ispitu.
- Telegrafija nije test u strukturi ispita prema odluci i ovdje se ne vježba.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi potpuno bez interneta.

## Status i novosti verzije 2.1.0 (2026-10-27)

- **Status sadržaja: nije službeno potvrđen od strane ANCOM-a.** Banka od 723 pitanja nije potvrđena niti odobrena od strane ANCOM-a; to je sada prikazano i u aplikaciji (zaslon Početna). **Postotak provjerenih pitanja nije utvrđen i ne tvrdi se.** Jedina činjenica koju autor podupire: numerički odgovori iz radiotehnike (više od 150 od 723) ponovno su izračunati skriptom.
- **Gumb „Prijavi pogrešku“** na svakom pitanju (trening i ispit): otvara vaš vlastiti klijent e-pošte s porukom za alexio@trom.tf, unaprijed ispunjenom šifrom i tekstom pitanja. **Aplikacija ništa ne šalje automatski** (bez mreže, CSP nepromijenjen).
- **ANCOM-ova shema bodovanja**: simulacija ispita s mjeračem vremena već je postojala. Shema (pitanja / minimum po testu) usporedena je 2026-10-27 s čl. 14 Odluke ANCOM-a 245/2017, izvorni tekst M.Of. 261/2017 kako je reproduciran na legeaz.net — vrijednosti se podudaraju. Odluka ne određuje trajanje ispita; kasnije izmjene (Odluka 139/2022) i pročišćeni tekst **nisu provjereni** -> „za provjeru“ na ancom.ro. Napomena se prikazuje na zaslonu Ispit.
- Novi tekstovi postoje na 8 jezika; prijevodi na fr/it/es/pt/hu/de automatski su i nisu provjereni od izvornih govornika.

## Povijest / Popis promjena

### 2.2.0 — 2026-10-27 (prethodna: 2.1.0)

- Novi test `tests/barem.test.mjs` (bez preglednika): shema bodovanja simulacije (`EXAM_STRUCTURE`) ostaje jednaka čl. 14 Odluke ANCOM-a 245/2017, izvorni tekst (M.Of. 261/2017). Bez promjene ponašanja.
- **Još nije implementirano**: službena potvrda banke (potreban je ANCOM); potvrda sheme prema pročišćenom tekstu na snazi / Odluci 139/2022 (iz radnog okruženja nije dostupan provjeren izvor — samo izvorni tekst na legeaz.net); službeno trajanje ispita (nije određeno u odluci); postotak provjerenih pitanja ostaje **neizmjeren**.

### 2.1.0 — 2026-10-27 (prethodna: 2.0.0)

- Gumb „Prijavi pogrešku“ (mailto), obavijest „banka pitanja nije službeno potvrđena od strane ANCOM-a“ i napomena o shemi bodovanja (čl. 14, Odluka 245/2017); postotak provjerenih pitanja ne tvrdi se.

### 1.3.9 — 2026-10-23

- Ispravak: niz dana učenja vraćao se na 1 kad ste učili u prvom satu nakon proljetne promjene vremena (jučer se računalo kao „sada − 24 h“); sada se koristi prethodni kalendarski dan. Novi regresijski test.

### 1.3.8 — 2026-10-23

- Dijalozi: izvorni okviri `alert`/`confirm`/`prompt` zamijenjeni su pristupačnim, prevedenim dijalozima `FFF.dialog` (tipkovnica, zamka fokusa, Escape) s istim ponašanjem (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta. Ciljevi dodira/tekst ispravljeni u aplikaciji.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.
### 1.3.4 — 2026-10-22
- Izvan mreže: dodani pravi service worker i manifest web-aplikacije s ikonama (može se instalirati; trener se nakon prvog posjeta otvara bez veze). Stari ugrađeni data: manifest uklonjen je.
- Blokirajuće poruke `alert()` pri uvozu napretka i `prompt()` preglednika za dodavanje profila zamijenjene su nemodalnom obavijesti i dijalogom u aplikaciji (preveden na svih 8 jezika).

### 1.3.3 — 2026-10-22
- Skriveni predlošci „0 od 0 točnih“ i „Položili ste sve dijelove“ sada su u jezičnom rječniku (8 jezika).

### 1.3.2 — 2026-10-22
- Ispravak prijevoda: natpis za nastavak, podoznake treninga i pregleda te gumb „pregled pogrešaka“ na ispitu više ne prikazuju rumunjski tekst na drugim jezicima.

- 1.3.1 — 2026-10-19: pomoć pri prevođenju cijele banke pitanja (723 pitanja) na 7 jezika, prikazana ispod službenog rumunjskog teksta; prevedene su i kategorije, predmeti i 19 naznaka formula.
- 1.2.0 — 2026-10-19: nakon odgovora, u treningu, poveznica „pročitaj u ETER-u“ (nova kartica) na odjeljak koji pokriva temu pitanja (~136 od 723 pitanja); poveznica na Abecede u fonetskoj referenci. Samo poveznice, bez mrežnih zahtjeva.
- 1.1.0 — 2026-10-14: neobvezni mjerač vremena u simuliranom ispitu (s automatskim zatvaranjem i preostalim pitanjima računatima kao pogrešna); povijest posljednjih 5 ispita; komplet fff-kit (Transparentnost + sigurnosna kopija). Banka pitanja nije se promijenila.

- 1.0.0 — 2026-10-12: verzija i datum posljednjeg ažuriranja prikazuju se u aplikaciji
- Formule prikazane nakon odgovora u treningu sada pokrivaju 100 od 216 numeričkih pitanja iz radiotehnike (ranije 29): serijski i paralelni otpori, žarulja sa serijskim otpornikom, induktivitet na feritnoj toroidnoj jezgri (AL), širina pojasa i indeks modulacije NBFM-a, snaga na opterećenju, omjer pojačanja dBd, SI prefiksi i frekvencija–period. Svaka je obitelj numerički provjerena skriptom prema točnom odgovoru svih odgovarajućih pitanja (56 pitanja koja se mogu izračunati, 0 nepodudaranja).
- Nakon svakog odgovora u treningu sada se prikazuju točan odgovor, tema pitanja i, kad postoji, korisna formula (ne samo „Točno.“). Pojedinačna objašnjenja za svih 723 pitanja još ne postoje u banci.
- Dodano pretraživanje banke pitanja (Referenca); naslov aplikacije sada je `<h1>`, a zaslon Referenca koristi ispravnu hijerarhiju naslova; stil za ispis (bez navigacijske trake); CSP: `script-src` pomoću SHA-256 sažetka, bez `'unsafe-inline'`.
- Dijakritici sa sedilom (ş, ţ) u sučelju i u banci zamijenjeni su ispravnim oblikom sa zarezom (ș, ț).
- Navigacijska traka na mobitelu sada prati temu (bila je uvijek tamna, s nedovoljnim kontrastom u svijetloj temi).
- Semantička struktura (`header`, `main`, `nav`) radi pristupačnosti; axe-core: 0 povreda pri 1280 i 360 px.
- Propisi se 11.10.2026. nisu mogli neovisno ponovno provjeriti; tekst u „Ograničenja i upozorenja“ ostaje onaj iz listopada 2026., uz upućivanje na ANCOM.

## Licencija

Licencija još nije deklarirana. Zbog podrijetla pitanja (uključujući materijale zajednice navedene pod GNU GPL-om), odabir licencije za sadržaj ovisi o razjašnjenju prava.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

INDICATIV je neslužbeni trener u jednoj datoteci, koji radi izvan mreže (na rumunjskom), za ispit ANCOM-a za radioamatere: 723 pitanja s višestrukim izborom, ponavljanje u razmacima SM-2 i simulirani ispit prema strukturi iz Odluke ANCOM-a 245/2017. Napredak se pohranjuje samo u `localStorage` preglednika; aplikacija ne šalje mrežne zahtjeve (stroga CSP). Nije službeni materijal ANCOM-a; licenciranje tekstova pitanja nije riješeno, pa licencija još nije deklarirana.
