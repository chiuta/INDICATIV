# INDICATIV — stërvitës për provimin e radioamatorëve ANCOM

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësimi i fundit:** 2026-11-22

**Statusi:** i qëndrueshëm (aplikacioni); përmbajtja nuk është vërtetuar zyrtarisht nga ANCOM · **Offline:** i plotë (pa kërkesa rrjeti; lidhjet mailto/ETER hapen vetëm me klikim)

Gjuhët e ndërfaqes: **rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht (PT), gjermanisht, hungarisht**

Një stërvitës offline, jozyrtar për provimin e radioamatorëve (radioamator) të ANCOM: përsëritje e hapësuar dhe provim i simuluar, në një skedar të vetëm HTML. Shoqërues i [ETER](https://chiuta.github.io/ETER/).

**Aplikacioni live:** https://chiuta.github.io/INDICATIV/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

INDICATIV është një projekt personal studimi për radioamatorët e ardhshëm në Rumani. Përmban një bankë me 723 pyetje me katër opsione përgjigjeje, të ndara sipas testeve të provimit: radioteknikë (469), rregullore (122), procedura operative (67) dhe siguri në punë (65). Aplikacioni mban mend lokalisht ato që i keni gabuar dhe ju i shfaq këto pyetje më shpesh.

**Aplikacioni nuk është material zyrtar i ANCOM**, nuk është bërë dhe as miratuar nga ANCOM dhe nuk ka vlerë juridike. Provimi i vërtetë mund të ndryshojë (pyetjet, struktura, rregulloret e përditësuara).

## Veçoritë

Të verifikuara në kod dhe në shfletues:
- Stërvitje me përsëritje të hapësuar (algoritëm i tipit SM-2): pyetjet e caktuara dhe të reja shfaqen të parat; ato që i keni gabuar kthehen në të njëjtin raund pas disa kartave. Madhësia e raundit: 10, 20 ose 30 pyetje.
- Zgjedhja e klasës së synuar (IV, III, I/II); aplikacioni shfaq testet përkatëse (klasa IV nuk ka test radioteknike; për klasën III radioteknika përdor vetëm pyetjet e nivelit A dhe B).
- Provim i simuluar me strukturën e testeve nga Vendimi ANCOM 245/2017 (numri i pyetjeve dhe pragu minimal për çdo test), pa reagim gjatë provimit, me rezultat KALUAR/DËSHTUAR (ADMIS/RESPINS) dhe rishikim të gabimeve.
- „Rishiko vetëm gabimet", „Rishikim i shpejtë" (rregullore + procedura), „Sprinti final", rifillimi i një raundi të ndërprerë.
- Tregues përparimi për çdo test, seri ditësh studimi dhe grafik i 14 ditëve të fundit.
- Referenca: alfabeti fonetik (me lexim zanor, nëse shfletuesi e ofron), kodet Q, shkurtimet, raporti RST, sinjalet e rrezikut, frekuencat e emergjencës (orientuese, të paverifikuara si të përditësuara).
- Profile lokale të veçanta, tematikë automatike/e çelët/e errët, përmbledhje e përparimit, eksport/import i përparimit (JSON), rivendosje.
- „Kërko në bankën e pyetjeve" (në ekranin Referenca): kërkon në tekstin e pyetjes dhe të opsioneve, duke i shpërfillur shenjat diakritike, dhe shfaq përgjigjen e saktë; rezultatet kufizohen në 30, me mesazhe për kërkimet shumë të shkurtra ose pa rezultate.
- Shkurtore tastiere në kuiz: 1–4 zgjedhin opsionin, Enter/Hapësira vazhdojnë.

## Veçori të reja (v2.0.0, 26 tetor 2026)

- **Simulator adaptiv i provimit**: provimi provë ruan strukturën reale të klasës së zgjedhur (pjesët, numri i pyetjeve, minimumet); në modalitetin *Adaptiv* (parazgjedhur) tërheq kryesisht pyetjet që i njihni më pak, duke përdorur kartat e përsëritjes së hapësuar (të pa parat, të gabuarat, të vonuarat). Modaliteti *I rastësishëm* mbetet si provimi i vërtetë.
- **Vlerësim kalimi**: në ekranin e provimit, një gjasë e përafërt për të kaluar të gjitha pjesët në një provim me pyetje të rastësishme, për çdo pjesë, me përqindjen e bankës që keni parë dhe kategoritë më të dobëta. Është një model i thjeshtuar nga historiku juaj (probabiliteti i të kujtuarit nga karta SM-2, në rënie për kartat e vonuara, pastaj një bisht binomial për çdo pjesë); **nuk është parashikim zyrtar**, dhe banka mbetet jozyrtare dhe pjesërisht e verifikuar.
- Rezultatet dhe historiku ruajnë modalitetin dhe vlerësimin e bërë përpara provimit.

## Veçori të reja (v1.1.0, 14 tetor 2026)

**Shënim:** modaliteti i provimit ekzistonte tashmë (një provim i simuluar me strukturën e testeve, pa reagim gjatë provimit, me rezultat KALUAR/DËSHTUAR dhe rishikim të gabimeve). Nuk u dyfishua; shtova atë që mungonte:

### Kohëmatës opsional në provimin e simuluar
Në ekranin „Provim i simuluar" zgjidhni një kufi kohor: **Asnjë** (parazgjedhur), 30, 60 ose 90 minuta. **Kohëzgjatja zyrtare e provimit nuk është caktuar në këtë aplikacion** (nuk e kam konfirmuar nga një burim zyrtar), ndaj vlerën e zgjidhni ju. Kohëmatësi (`role="timer"`) shfaqet në shiritin e pyetjeve, bëhet i kuq në 5 minutat e fundit, njofton në 10, 5 dhe 1 minutë për lexuesit e ekranit dhe bazohet te një afat (`Date.now`), ndaj nuk ngrin kur skeda është në sfond. Kur skadon, provimi mbaron automatikisht: **pyetjet pa përgjigje numërohen si të gabuara**, dhe vendimi e shprehet këtë. Braktisja e provimit e ndalon kohëmatësin. Zgjedhja ruhet në profilin lokal (`settings.examMinutes`).

### Historiku i provimeve të simuluara
Ekrani „Provim i simuluar" shfaq 5 provimet e fundit (data, klasa, KALUAR/DËSHTUAR, „koha skadoi", sipas rastit). Të dhënat ekzistonin tashmë në profil (`examLog`); tani janë të dukshme. Eksporti/importi i përparimit i ruan ato.

### Transparenca dhe kopja rezervë (fff-kit)

Një klikim (ose Enter) mbi versionin e shfaqur (`v 1.1.0 · 2026-10-14`) hap dritaren „Transparenca": hostet e rrjetit të deklaruara (0 kërkesa të jashtme), çelësat e ruajtjes lokale me madhësitë, API-t e përdorura, madhësia dhe SHA-256 e skedarit (me një verifikues për një skedar të shkarkuar) dhe **kopja rezervë** e të dhënave të aplikacionit në një skedar `.fff.json` (opsionalisht e enkriptuar me fjalëkalim, AES-GCM 256 / PBKDF2; fjalëkalimi nuk mund të rikthehet), importi me konfirmim dhe fshirja e të dhënave të aplikacionit. Paketa (`fff-kit`, modulet: core, label, bundle) është ngjitur në `index.html`, nuk bën kërkesa rrjeti dhe nuk ndryshon të dhënat ekzistuese; pa të aplikacioni punon njësoj. Kopja rezervë e paketës mbulon çelësat `localStorage` të profileve INDICATIV (përparimi, cilësimet, historiku); eksporti i vetë aplikacionit („Cilësimet" → eksporto përparimin) mbetet i disponueshëm. Tekstet e paketës janë në 8 gjuhë (ro, en, fr, it, es, pt, hu, de); **përkthimet fr/it/es/pt/hu/de janë automatike dhe të paverifikuara nga folës amtarë**. Vetë ndërfaqja e aplikacionit mbetet në rumanisht.

## Udhëzues përdoruesi

1. Hapni faqen dhe lexoni mesazhin e mirëseardhjes.
2. Në ekranin „Kryefaqja" zgjidhni klasën e synuar (IV, III ose I/II).
3. Shtypni „Stërvitu tani" ose zgjidhni një test nga „Studim".
4. Përgjigjuni pyetjeve; pas çdo përgjigjeje shtypni „Vazhdo".
5. Nga „Provimi" nisni një simulim të plotë për klasën e zgjedhur.
6. Në „Cilësimet" eksportoni përparimin (skedar JSON) si kopje rezervë dhe mund ta importoni më vonë.

## Privatësia dhe rrjeti

- **Ruajtja:** përparimi (përsëritjet, statistikat, cilësimet, profilet) ruhet në `localStorage` të shfletuesit, vetëm në pajisjen tuaj, me trajtim gabimesh (nëse ruajtja është e bllokuar, aplikacioni punon pa ruajtur). Nuk përdor cookie, `sessionStorage` ose IndexedDB.
- **Rrjeti:** aplikacioni nuk bën asnjë thirrje rrjeti (pa `fetch`, pa burime të jashtme, pa hoste të jashtëm). Faqja ka një politikë të rreptë CSP (`default-src 'none'`). Lidhja e vetme është një `mailto:` te autori, që hapet vetëm nëse e shtypni.
- **Lejet:** nuk kërkon asnjë leje (pa mikrofon, vendndodhje ose kamerë). Leximi zanor i alfabetit fonetik përdor sintezën e të folurit të shfletuesit/sistemit; në disa shfletues zërat mund të ofrohen online nga prodhuesi i shfletuesit, jashtë kontrollit të aplikacionit.
- Eksporti i përparimit është një skedar i shkarkuar lokalisht; importi lexon një skedar të zgjedhur nga ju dhe e validon para se ta përdorë.

## Kufizime dhe paralajmërime

- **Përkthimet e pyetjeve (v1.3.1):** të gjitha 723 pyetjet (formulimi dhe 4 opsionet) disponohen edhe në en, fr, it, es, pt, de, hu, të shfaqura nën tekstin zyrtar rumun (çelës te Cilësimet; kërkimi i mbulon edhe ato). Teksti rumun mbetet teksti zyrtar i provimit; përkthimet janë një **ndihmë studimi**, automatike, të paverifikuara nga folës amtarë dhe të shënuara në aplikacion si jozyrtare. Përmbajtja rregullatore (Vendimi ANCOM 245/2017, procedurat) dhe pyetjet e sigurisë në punë / ndihmës së parë (p.sh. goditja elektrike) janë përkthime besnike pa këshilla të shtuara dhe **kanë nevojë për rishikim nga specialist ose jurist**.
- **Jozyrtar:** nuk është material i ANCOM; tekstet zyrtare në fuqi gjenden te ANCOM (ancom.ro, seksioni Radioamatorët). Vendimi ANCOM 245/2017 (tekst i konsoliduar i 31.03.2022, ndryshuar me Vendimin 139/2022) është baza e rregulloreve, sipas faqes së ANCOM të konsultuar në tetor 2026.
- **Banka e pyetjeve:** është verifikuar pjesërisht. Përgjigjet numerike të radioteknikës (mbi 150 pyetje) u rillogaritën me një skript dhe nuk u gjetën përgjigje të gabuara; pyetjet e tjera (konceptuale, rregullore, procedura, siguri në punë) nuk u konfirmuan një nga një. Disa përgjigje pasqyrojnë formulimin e materialit të studimit dhe mund të jenë të vjetruara (për shembull ngjyrat e përçuesve të fazës, brezat e saktë 70 cm, afati i ruajtjes së ditarit). Nëse gjeni një gabim, shkruani autorit (kodi i pyetjes shfaqet në etiketën sipër saj).
- **Origjina dhe të drejtat mbi pyetjet:** kapitujt I–III të radioteknikës vijnë, sipas autorit, nga „Lista e temave" e publikuar nga ANCOM; kapitujt IV–IX nga burime të komunitetit (projekti SimEx), për të cilat autori përmend licencën GNU GPL; pjesa tjetër nga materiale studimi që i atribuohen ANCOM Iași dhe komunitetit të radioamatorëve. Statusi juridik i këtyre teksteve nuk është qartësuar; prandaj depoja nuk deklaron asnjë licencë për përmbajtjen (shih më poshtë).
- Opsionet e përgjigjes nuk përzihen (ruhet rendi nga materiali zyrtar), sepse disa pyetje i referohen „përgjigjeve të mëparshme".
- Simulimi i provimit është didaktik: rezultati KALUAR/DËSHTUAR nuk parashikon rezultatin në provimin e vërtetë.
- Telegrafia nuk është test në strukturën e provimit sipas vendimit dhe nuk stërvitet këtu.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në shfletues; punon plotësisht pa internet.

## Statusi dhe të rejat e 2.1.0 (2026-10-27)

- **Statusi i përmbajtjes: nuk është vërtetuar zyrtarisht nga ANCOM.** Banka me 723 pyetje nuk është vërtetuar as miratuar nga ANCOM; kjo shfaqet tani edhe në aplikacion (ekrani Kryefaqja). **Përqindja e pyetjeve të verifikuara nuk është përcaktuar dhe nuk pretendohet.** I vetmi fakt që autori mbështet: përgjigjet numerike të radioteknikës (mbi 150 nga 723) u rillogaritën me një skript.
- **Butoni „Raporto një gabim"** në çdo pyetje (stërvitje dhe provim): hap klientin tuaj të postës me një mesazh për alexio@trom.tf, të plotësuar paraprakisht me kodin dhe formulimin e pyetjes. **Aplikacioni nuk dërgon asgjë automatikisht** (pa rrjet, CSP e pandryshuar).
- **Skema e vlerësimit ANCOM**: simulimi i provimit me kohëmatës ekzistonte tashmë. Skema (pyetje / minimumi për çdo test) u krahasua më 2026-10-27 me Nenin 14 të Vendimit ANCOM 245/2017, teksti origjinal i M.Of. 261/2017 siç është riprodhuar në legeaz.net — vlerat përputhen. Vendimi nuk cakton kohëzgjatje provimi; ndryshimet e mëvonshme (Vendimi 139/2022) dhe teksti i konsoliduar **nuk janë kontrolluar** -> „për t'u verifikuar" në ancom.ro. Shënimi shfaqet në ekranin Provimi.
- Tekstet e reja ekzistojnë në 8 gjuhë; përkthimet fr/it/es/pt/hu/de janë automatike dhe të pakontrolluara nga folës amtarë.

## Historiku / Regjistri i ndryshimeve

### 2.2.0 — 2026-10-27 (e mëparshme: 2.1.0)

- Test i ri `tests/barem.test.mjs` (pa shfletues): skema e vlerësimit të simulimit (`EXAM_STRUCTURE`) mbetet e barabartë me Nenin 14 të Vendimit ANCOM 245/2017, teksti origjinal (M.Of. 261/2017). Pa ndryshim sjelljeje.
- **Ende e paimplementuar**: vërtetimi zyrtar i bankës (kërkon ANCOM); konfirmimi i skemës me tekstin e konsoliduar në fuqi / Vendimin 139/2022 (asnjë burim i verifikuar i arritshëm nga mjedisi i punës — vetëm teksti origjinal në legeaz.net); kohëzgjatja zyrtare e provimit (e pacaktuar në vendim); përqindja e pyetjeve të verifikuara mbetet **e pamatur**.

### 2.1.0 — 2026-10-27 (e mëparshme: 2.0.0)

- Butoni „Raporto një gabim" (mailto), njoftimi „banka e pyetjeve nuk është vërtetuar zyrtarisht nga ANCOM" dhe një shënim mbi skemën e vlerësimit (Neni 14, Vendimi 245/2017); përqindja e pyetjeve të verifikuara nuk pretendohet.

### 1.3.9 — 2026-10-23

- Korrigjim: seria e ditëve të studimit rivendosej në 1 kur studionit në orën e parë pas ndryshimit pranveror të orës (dje llogaritej si „tani − 24 orë"); tani përdor ditën kalendarike të mëparshme. Test i ri regresioni.

### 1.3.8 — 2026-10-23

- Dialogët: kutitë origjinale `alert`/`confirm`/`prompt` u zëvendësuan me dialogë `FFF.dialog` të përdorshëm dhe të përkthyer (tastierë, kurth fokusi, Escape) me të njëjtën sjellje (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti u rregulluan në aplikacion.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 iteracione, mbrojtje kundër clickjacking.
### 1.3.4 — 2026-10-22
- Offline: u shtuan një service worker i vërtetë dhe një manifest i aplikacionit web me ikona (i instalueshëm; stërvitësi hapet pa lidhje pas vizitës së parë). Manifesti i vjetër inline data: u hoq.
- Mesazhet bllokuese `alert()` gjatë importit të përparimit dhe `prompt()` i shfletuesit për shtimin e një profili u zëvendësuan me një njoftim jomodal dhe një dialog brenda aplikacionit (të përkthyer në të 8 gjuhët).

### 1.3.3 — 2026-10-22
- Shabllonet e fshehura „0 nga 0 të sakta" dhe „Kaluat të gjitha seksionet" janë tani në fjalorin e gjuhëve (8 gjuhë).

### 1.3.2 — 2026-10-22
- Korrigjim përkthimi: banderola e rifillimit, nën-etiketat e stërvitjes dhe të rishikimit dhe butoni „rishiko gabimet" i provimit nuk shfaqin më tekst rumun në gjuhë të tjera.

- 1.3.1 — 2026-10-19: ndihmë përkthimi për gjithë bankën e pyetjeve (723 pyetje) në 7 gjuhë, e shfaqur nën tekstin zyrtar rumun; kategoritë, lëndët dhe 19 shenjat e formulave janë gjithashtu të përkthyera.
- 1.2.0 — 2026-10-19: pas një përgjigjeje, në stërvitje, një lidhje „lexo në ETER" (skedë e re) te seksioni që mbulon temën e pyetjes (~136 nga 723 pyetje); një lidhje te Alfabetet në referencën fonetike. Vetëm lidhje, pa kërkesa rrjeti.
- 1.1.0 — 2026-10-14: kohëmatës opsional në provimin e simuluar (me mbyllje automatike dhe pyetjet e mbetura të numëruara si të gabuara); historiku i 5 provimeve të fundit; paketa fff-kit (Transparenca + kopje rezervë). Banka e pyetjeve nuk ndryshoi.

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Formulat e shfaqura pas një përgjigjeje në stërvitje tani mbulojnë 100 nga 216 pyetjet numerike të radioteknikës (nga 29): rezistenca në seri dhe paralele, llamba me rezistor në seri, induktiviteti në një toroid ferriti (AL), gjerësia e brezit dhe indeksi i modulimit të NBFM, fuqia në një ngarkesë, raporti i fitimit dBd, parashtesat SI dhe frekuenca–periudha. Çdo familje u kontrollua numerikisht me një skript kundrejt përgjigjes së saktë të të gjitha pyetjeve përkatëse (56 pyetje të llogaritshme, 0 mospërputhje).
- Pas çdo përgjigjeje në stërvitje tani shfaqen përgjigjja e saktë, tema e pyetjes dhe, kur ka, formula e dobishme (jo vetëm „E saktë."). Shpjegime individuale për të 723 pyetjet ende nuk ekzistojnë në bankë.
- U shtua kërkimi në bankën e pyetjeve (Referenca); titulli i aplikacionit është tani `<h1>`, dhe ekrani Referenca ka hierarki të saktë titujsh; stil shtypjeje (pa shiritin e navigimit); CSP: `script-src` me hash SHA-256, pa `'unsafe-inline'`.
- Diakritikët me cedilë (ş, ţ) në ndërfaqe dhe në bankë u zëvendësuan me formën e saktë me presje (ș, ț).
- Shiriti i navigimit në celular ndjek tani tematikën (ishte gjithmonë i errët, me kontrast të pamjaftueshëm në tematikën e çelët).
- Strukturë semantike (`header`, `main`, `nav`) për qasshmëri; axe-core: 0 shkelje në 1280 dhe 360 px.
- Rregulloret nuk u rikontrolluan dot në mënyrë të pavarur më 11.10.2026; teksti te „Kufizime dhe paralajmërime" mbetet ai i tetorit 2026, me referencë te ANCOM.

## Licenca

Licenca nuk është deklaruar ende. Për shkak të origjinës së pyetjeve (përfshirë materiale të komunitetit të përmendura nën GNU GPL), zgjedhja e një licence për përmbajtjen varet nga qartësimi i të drejtave.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakti: alexio@trom.tf

## Përmbledhje

INDICATIV është një stërvitës me një skedar të vetëm, offline, jozyrtar (në rumanisht) për provimin e radioamatorëve ANCOM: 723 pyetje me zgjedhje të shumëfishtë, përsëritje e hapësuar SM-2 dhe një provim i simuluar sipas strukturës së Vendimit ANCOM 245/2017. Përparimi ruhet vetëm në `localStorage` të shfletuesit; aplikacioni nuk bën kërkesa rrjeti (CSP e rreptë). Nuk është material zyrtar i ANCOM; licencimi i teksteve të pyetjeve është i pazgjidhur, prandaj ende nuk është deklaruar asnjë licencë.
