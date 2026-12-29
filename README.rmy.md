# INDICATIV — sikavno vaś o ispito ANCOM vaś o radioamatorizmo

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.4.3 · **Palutno nevkerdipen:** 2026-11-22

**Stari:** stabilo (i aplikacia); o sar si ando kham na si oficial dino te sikaves katar ANCOM · **Offline:** sa (bi mrežake mangipena; e ligaturi mailto/ETER putran pe numa kana pritisinen len)

Čhiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline, na oficial sikavno vaś o ispito ANCOM vaś o radioamatorizmo (radioamator): irandino sikljovipen thaj simulacia e ispitoski, ande jekh HTML file. Sathi e [ETER](https://chiuta.github.io/ETER/)-sa.

**Aplikacia online:** https://chiuta.github.io/INDICATIV/

![Fotografia e ekranosi](screenshot.en.png)

## So si

INDICATIV si jekh personalo sikljovipnaskero projekto vaś e avutne radioamatorura ande Rumunia. Si les jekh banka katar 723 phučipena le štar zoropnasa, ladime pal e testura e ispitoski: radiotehnika (469), regulamento (122), procedurs e operarimaski (67) thaj sigurancia ande butji (65). I aplikacia dikhel ando lokalo so tu kerdal bilačhipen thaj sikavel tuke odola phučipena maj but.

**I aplikacia na si oficial material ANCOM**, na si kerdi thaj na si phandavdi katar ANCOM thaj nane les zakonosko zor. O pravo ispito šaj te avel aver (phučipena, struktura, neve regulamenturi).

## Šajdipena

Dikhle ando kodo thaj ando brauzeri:
- Treningo le irandine ripajipnaskea (algoritmo sar SM-2): angle avena o phučipena kai si the ko vagjo thaj e neve; okola kai bilačhardal boldon ando kodoleso raundo palo nekobor kartonura. O baripen le raundoski: 10, 20 vaj 30 phučipena.
- Alosaripen e klasako kai kames (IV, III, I/II); i aplikacia sikavel e relevantne testura (e klasa IV nane test radiotehnikaki; vaś e klasa III i radiotehnika lel numa e phučipena le nivelurenge A thaj B).
- Simulacia e ispitoski le strukturasa e testurenge katar o Hotărâre ANCOM 245/2017 (numero e phučipnengo thaj minimalo prago vaš sa test), bi paruvipen pe drom, le rezultatosa ADMIS/RESPINS thaj dikhipen e bilačhipnengo.
- „Dikh numa e bilačhipena“, „Sigo dikhipen“ (regulamento + procedurs), „Palutno sprinto“, boldipen ko raundo so sas ačhado.
- Indikatori e progresosko vaš sa test, seria e đivesengi kana sikljovea thaj grafiko vaš e palutne 14 đivesa.
- Referinca: fonetikano alfabeto (le glasosa, te da o brauzeri), kodurja Q, skurtimata, o raporto RST, signalurja katar nevoja, frekvencie vaš nevoja (orientativne, na dikhle te si nevo).
- Alge lokale profilurja, automatikani/ladži/kalo tema, rezumato e progresosko, export/import e progresosko (JSON), irandipen.
- „Rodipen ande banka e phučipnengi“ (ando ekrano Referinca): rodel ando teksto e phučipnengo thaj e zoropnengo, bi te dikhel e diakritikurja, thaj sikavel o sasto zoropen; rezultaturja ladime ko 30, le mesajurjasa vaš e rodipena kai si but cine vaj bi rezultaturja.
- Skurtimata e klaviaturaki ando test: 1–4 alosarel o zoropen, Enter/Space džal angle.

## Neve šajdipena (v2.0.0, 26 oktombri 2026)

- **Simulatori adaptivo e ispitoski**: o proba-ispito rakhel i sasti struktura e alosardi klasaki (kotora, numero e phučipnengo, minimumurja); ando režimo *Adaptivo* (le predefinisime) lel maj but o phučipena save tu džanes maj kamo, le kartonurjenca e irandine ripajipnaskere (na dikhle, bilačhardine, parudine). O režimo *Random* ačhel sar ando pravo ispito.
- **Dikhipen e šansako te nakhes**: ando ekrano e ispitoski, jekh aproksimativno šansa te nakhes sa o kotora ande jekh ispito le random phučipenca, vaš sa kotor, le kotorosa katar i banka kaj dikhlal thaj e maj slabe kategorie. Si jekh simplo model katar i istoria tiri (probabilitato e ripajipnaskero katar i karta SM-2, so kamlol vaš e parudine kartonurja, pale binomialo kotor vaš sa kotor); **na si oficial prognoza**, thaj i banka ačhel na oficial thaj ek kotor dikhli.
- O rezultaturja thaj i istoria rakhen o režimo thaj o dikhipen kerdo angle o ispito.

## Neve šajdipena (v1.1.0, 14 oktombri 2026)

**Ginavipen:** o režimo e ispitoski sas kolaver (simulacia e ispitoski le strukturasa e testurenge, bi paruvipen pe drom, rezultato ADMIS/RESPINS thaj dikhipen e bilačhipnengo). Na kerdem les duplo; thodem so naštisarda:

### Timeri sar kames ande simulacia e ispitoski
Ando ekrano „Simulacia e ispitoski“ alosares jekh limita vaš o vaxt: **Ni jekh** (predefinisime), 30, 60 vaj 90 minute. **O oficial vaxt e ispitoski na si dino ande kadi aplikacia** (na ačhardem les katar jekh oficial sursa), vaš kodo tu alosares i vrednost. O timeri (`role="timer"`) fanel ande bara e phučipnaskiri, ljalinel ando palutne 5 minute, phenel kana si 10, 5 thaj 1 minuta vaš e ekranosko ginavne thaj si vazdino pe jekh deadline (`Date.now`), vaš kodo na ačhel kana o tab si ando fundo. Kana nakhel o vaxt, o ispito agorisarel korkoro: **e phučipena bi zoropen ginavde sar bilačhe**, thaj o verdikto phenel kado. Kana mekhes o ispito, o timeri ačhel. I alosaripen ačhel ando lokalo profilo (`settings.examMinutes`).

### Istoria e simulirime ispitongi
O ekrano „Simulacia e ispitoski“ sikavel e palutne 5 ispitura (data, klasa, ADMIS/RESPINS, „nakhlo o vaxt“, sar si). O datenca sas dija ando profilo (`examLog`); akana si dikhle. O export/import e progresosko rakhel len.

### Transparenca thaj kopia vaš sigurancia (fff-kit)

Jekh klik (vaj Enter) pe i versia sikadi (`v 1.1.0 · 2026-10-14`) putrel o prozoro „Transparenca“: e deklarime mrežake hosturja (0 avrutne mangipena), e ključa e lokale rakhipnaskere le baripenca, e API so si xasnarde, o baripen thaj o SHA-256 e filesko (le verifikatorosa vaš jekh file so sas ladino) thaj **i kopia vaš sigurancia** e datenge e aplikaciake ando file `.fff.json` (sar kames šifrime le parolasa, AES-GCM 256 / PBKDF2; i parola na šaj te irandol), import le konfirmaciasa thaj čhingaripen e datenge e aplikaciake. O kit (`fff-kit`, moduluri: core, label, bundle) si thodino ando `index.html`, na kerel mrežake mangipena thaj na paruvel e datenca so si; bi leste i aplikacia kerel buti sar angla. I kopia vaš sigurancia e kitoski lel e ključa `localStorage` e profilurengere INDICATIV (progreso, setingurja, istoria); o export e aplikaciako korkoro („Setingurja“ → export progreso) ačhel. O teksturja e kitoske si ande 8 čhiba (ro, en, fr, it, es, pt, hu, de); **e prevodurja fr/it/es/pt/hu/de si automatikane thaj na dikhle katar manuša save si lengi čhib dej**. I interface e aplikaciaki korkoro ačhel ando rumunikano.

## Sikavno vaš o xasnaripen

1. Putre i pagina thaj ginav o mesaji vaš pale ale.
2. Ando ekrano „Kher“ alosar i klasa kai kames (IV, III vaj I/II).
3. Pritisin „Trenir akana“ vaj alosar jekh test katar „Sikljovipen“.
4. Zoropes pe o phučipena; palo sa zoropen pritisin „Džal angle“.
5. Katar „Ispito“ iranes jekh sasti simulacia vaš i alosardi klasa.
6. Ando „Setingurja“ exportines o progreso (file JSON) sar kopia vaš sigurancia thaj šaj importines les palal.

## Privatnost thaj mreža

- **Rakhipen:** o progreso (irandine ripajipena, statistike, setingurja, profilurja) si rakhlo ando `localStorage` e brauzerosko, numa pe ti mašina, le kontrolosa e bilačhipnengo (te si phandlo o rakhipen, i aplikacia kerel buti bi te rakhel). Na xasnarel cookies, `sessionStorage` vaj IndexedDB.
- **Mreža:** i aplikacia na kerel ni jekh mrežako mangipen (bi `fetch`, bi avrutne resursurja, bi avrutne hosturja). I pagina si la jekh strikto politika CSP (`default-src 'none'`). I jekhi ligatura si jekh `mailto:` ko autoro, so putrel pe numa te pritisines la.
- **Permisie:** na manđel ni jekh permisia (na mikrofono, na lokacia, na kamera). O glasosko ginavipen e fonetikane alfabetosko xasnarel i sinteza e vakeribnaskiri e brauzerosko/e sistemosko; ande nekobor brauzerurja o glasurja šaj te del len online o furnizori e brauzerosko, avri katar i kontrola e aplikaciaki.
- O export e progresosko si jekh file ladino lokalo; o import ginavel jekh file so alosardal tu thaj verificinel les angle te xasnarel les.

## Limiturja thaj avertismenturja

- **Prevodurja e phučipnengere (v1.3.1):** sa e 723 phučipena (o teksto thaj e 4 zoropena) si the ande en, fr, it, es, pt, de, hu, sikade tala o oficial rumunikano teksto (komutatori ando „Setingurja“; o rodipen den len the). O rumunikano teksto ačhel o oficial teksto e ispitoski; o prevodurja si **ajutori vaš sikljovipen**, automatikane, na dikhle katar manuša save si lengi čhib dej thaj sikade ande aplikacia sar na oficial. O regulamentosko kotor (Hotărâre ANCOM 245/2017, procedurs) thaj o phučipena vaš sigurancia ande butji / pervi ajutori (sar elektrokutarimos) si vernikane prevodurja bi dine kolaver sfaturja thaj **manđen dikhipen katar specialisto vaj jurist**.
- **Na oficial:** na si material ANCOM; o oficial teksturja so si ando zor arakhen pe ANCOM (ancom.ro, i sekcia Radioamatorura). O Hotărâre ANCOM 245/2017 (konsolidime teksto katar 31.03.2022, paruvdo le Hotărâre 139/2022) si i fundacia e regulamentosko, pal i pagina ANCOM so dikhlem ando oktombri 2026.
- **I banka e phučipnengi:** si dikhli ek kotor. O numerike zoropena katar i radiotehnika (maj but sar 150 phučipena) sas pale kalkulime le skriptosa thaj na arakhle bilačhe zoropena; o aver phučipena (konceptuale, regulamento, procedurs, sigurancia ande butji) na ačharde jekh-jekh. Nekobor zoropena sikaven o vakeripen e sikljovipnaskere materialosko thaj šaj te si purane (sar e ranga e faznone provodnikonge, e čače bande 70 cm, o vaxt e rakhipnaskero e jurnalosko). Te arakhes jekh bilačhipen, ramo ko autoro (o kodo e phučipnaskero si ando etiketa opral leste).
- **Sursa thaj prava pe o phučipena:** o kapitolurja I–III katar i radiotehnika avena, sar phenel o autoro, katar i „Lista e temenge“ publikime katar ANCOM; o kapitolurja IV–IX katar komunitarne sursi (o projekto SimEx), vaš save o autoro phenel i licenca GNU GPL; o aver katar sikljovipnaskere materialura phende ANCOM Iași thaj e komunitato e radioamatoronge. O zakonosko stari e kale tekstonge na si ačhardo; vaš kodo o repozitorio na deklarinel ni jekh licenca vaš o kotor (dikh tele).
- O zoropena na si mixtime (ačhel o rig katar o oficial material), vaš kodo kaj nekobor phučipena phenen „e angle zoropena“.
- I simulacia e ispitoski si didaktikani: o rezultato ADMIS/RESPINS na prevedel o rezultato ando pravo ispito.
- I telegrafia na si test ande i struktura e ispitoski e hotărârjaki thaj na trenirisaljol akate.

## Xasnaripen lokalo / offline

Ladin o `index.html` thaj putr les ando brauzeri; kerel buti sasto bi internet.

## Stari thaj nevipena 2.1.0 (2026-10-27)

- **Stari e kotorosko: na oficial dino te sikaves katar ANCOM.** I banka katar 723 phučipena na si dino te sikaves vaj phandavdi katar ANCOM; akana sikavel kado the i aplikacia (ekrano Kher). **O procento e phučipnengo kai si dikhle na si ačhardo thaj na mangel pe.** O jekh fakto so ašarel o autoro: o numerike zoropena katar i radiotehnika (maj but sar 150 katar 723) sas pale kalkulime le skriptosa.
- **Buton „Phen jekh bilačhipen“** pe sa phučipen (treningo thaj ispito): putrel o email-klijento teri thaj bičhalel jekh mesaji ko alexio@trom.tf, angle pherdo le kodosa thaj le teksto e phučipnaskero. **I aplikacia na bičhalel ni so korkoro** (bi mreža, CSP na paruvdo).
- **I shema e punktaripnaskiri ANCOM**: i simulacia e ispitoski le timerosa sas dija. I shema (phučipena / minimumo vaš sa test) sas paćardi 2026-10-27 le Art. 14 katar o Hotărâre ANCOM 245/2017, o purano teksto katar M.Of. 261/2017 sar si ramome ko legeaz.net — o vrednosti si jekh. O hotărâre na del o vaxt e ispitoski; e paluni paruvipena (Hotărâre 139/2022) thaj o konsolidime teksto **na dikhle** -> „te verificiniren“ pe ancom.ro. I nota fanel ando ekrano Ispito.
- O neve teksturja si ande 8 čhiba; o prevodurja fr/it/es/pt/hu/de si automatikane thaj na dikhle katar manuša save si lengi čhib dej.

## Istoria / Lista e paruvipnengi

### 2.2.0 — 2026-10-27 (angluni: 2.1.0)

- Nevo test `tests/barem.test.mjs` (bi brauzeri): i shema e punktaripnaskiri e simulaciaki (`EXAM_STRUCTURE`) ačhel jekh le Art. 14 katar o Hotărâre ANCOM 245/2017, o purano teksto (M.Of. 261/2017). Bi paruvipen ando kerdipen.
- **Ađi na kerdo**: oficial paćaripen e bankako (kamel ANCOM); paćaripen e shemako pal o konsolidime teksto ando zor / Hotărâre 139/2022 (nane ni jekh verificime sursa te šaj te pherdol katar o butjarno than — numa o purano teksto ko legeaz.net); oficial vaxt e ispitoski (na si dino ando hotărâre); o procento e verificime phučipnengo ačhel **na ginavdo**.

### 2.1.0 — 2026-10-27 (angluni: 2.0.0)

- Buton „Phen jekh bilačhipen“ (mailto), nota „i banka e phučipnengi na si oficial paćardi katar ANCOM“ thaj jekh nota vaš i shema e punktaripnaskiri (Art. 14, Hotărâre 245/2017); o procento e verificime phučipnengo na mangel pe.

### 1.3.9 — 2026-10-23

- Pharuvdo: i seria e đivesengi kana sikljovea irandilas ko 1 kana sikljovdal ando urme ora palo vernakuno paruvipen e orako (i nasul sas ginavdi sar „akana − 24 ore“); akana xasnarel o angluno kalendarosko đes. Neve test vaš regresia.

### 1.3.8 — 2026-10-23

- Dialogurja: o nativne kutije `alert`/`confirm`/`prompt` sas irandine le dostupne, prevodime dialogurjenca `FFF.dialog` (klaviatura, kontrola e fokusosko, Escape) le jekhe kerdipnaskea (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: thanuri vaš e ando ange thaj minimalo baripen e tekstoski. O thanuri/o teksto ande aplikacia si pharuvde.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600.000 iteracienca, arakhipen anda clickjacking.
### 1.3.4 — 2026-10-22
- Offline: thodem jekh pravo service worker thaj jekh manifesto e web aplikaciako le ikonenca (šaj te instalinel pe; o sikavno putrel pe bi konekcia palo angluno phirdipen). O purano manifesto data: sas čhindo.
- O phandle mesajurja `alert()` ko import e progresosko thaj o `prompt()` e brauzerosko vaš te thos jekh profilo sas irandine le nemodalo sikavipnaskea thaj le dialogosa ande aplikacia (prevodime ande sa e 8 čhiba).

### 1.3.3 — 2026-10-22
- O garude šablonurja „0 katar 0 čače“ thaj „Nakhlan sa e kotora“ si akana ando dikcionaro e čhibako (8 čhiba).

### 1.3.2 — 2026-10-22
- Pharuvdo ando prevodo: o banero vaš boldipen, o tele-etiketurja e treningoske thaj e dikhipnaske thaj o buton e ispitoski „dikh e bilačhipena“ na sikaven akana rumunikano teksto ande aver čhiba.

- 1.3.1 — 2026-10-19: ajutori vaš prevodo vaš i sasti banka e phučipnengi (723 phučipena) ande 7 čhiba, sikado tala o oficial rumunikano teksto; e kategorie, e temi thaj e 19 sugestie le formulenge si prevodime the.
- 1.2.0 — 2026-10-19: palo zoropen, ando treningo, jekh ligatura „ginav ando ETER“ (nevo tab) ko kotor so lel i tema e phučipnaskiri (~136 katar 723 phučipena); jekh ligatura ko Alphabets ko fonetikano referinca. Numa ligaturi, bi mrežake mangipena.
- 1.1.0 — 2026-10-14: timeri sar kames ande simulacia e ispitoski (le korkoro phandipnasa thaj le ačhade phučipena ginavde sar bilačhe); istoria e palutne 5 ispitongi; kit fff-kit (Transparenca + kopia vaš sigurancia). I banka e phučipnengi na paruvdilas.

- 1.0.0 — 2026-10-12: i versia thaj i data e palutne nevkerdipnaskiri si sikade ande aplikacia
- E formule so sikavna palo zoropen ando treningo akana len 100 katar e 216 numerike phučipena katar i radiotehnika (sas 29): rezistencie ande seria thaj paralel, lampa le rezistorosa ande seria, induktansa pe jekh toroido katar ferito (AL), o bando thaj o indekso e modulaciako e NBFM, zor pe jekh sarkina, o raporto e baripnaskero dBd, o prefiksurja SI thaj frekvencia–perioda. Sa familia sas verificime numerikones le skriptosa pal o čačo zoropen le sa e phučipnengo save si lende: (56 kalkulime phučipena, 0 diferencie).
- Palo sa zoropen ando treningo akana sikavna o čačo zoropen, i tema e phučipnaskiri thaj, kana si, i xasnarni formula (na numa „Čačo.“). Individuale sikavipena vaš sa e 723 phučipena na si ađi ande banka.
- Thodo rodipen ando banka e phučipnengi (Referinca); o anav e aplikaciako akana si `<h1>`, thaj o ekrano Referinca xasnarel jekh čači ierarhia e kapurengi; stilo vaš printaripen (bi i bara e navigaciaki); CSP: `script-src` pal hash SHA-256, bi `'unsafe-inline'`.
- E diakritikurja le cedilasa (ş, ţ) ando interface thaj ando banka sas irandine le čači forma le virgulasa (ș, ț).
- I bara e navigaciaki ando mobilo akana džal le temasa (sas sa kali, le nasul kontrastosa ando ladžo tema).
- Semantikani struktura (`header`, `main`, `nav`) vaš dostupnost; axe-core: 0 pharuvipena ko 1280 thaj 360 px.
- O regulamenturja na šaj sas te verificiniren korkoro pale ko 11.10.2026; o teksto ando „Limiturja thaj avertismenturja“ ačhel sar ando oktombri 2026, le referinca ko ANCOM.

## Licenca

I licenca na si ađi deklarime. Vaš o izvoro e phučipnengo (le materialura e komunitatoske phenden tala GNU GPL), o alosaripen e licencako vaš o kotor si pe jekh jasnipen e pravengo.

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato

INDICATIV si jekh sikavno ando jekh file, offline, na oficial (rumunikano) vaš o ispito ANCOM vaš o radioamatorizmo: 723 phučipena le alosaripnaskere zoropenca, irandino ripajipen SM-2 thaj jekh simulacia e ispitoski pal i struktura katar o Hotărâre ANCOM 245/2017. O progreso si rakhlo numa ando `localStorage` e brauzerosko; i aplikacia na kerel mrežake mangipena (strikto CSP). Na si oficial material ANCOM; i licenca e tekstonge e phučipnengere na si rezolvime, vaš kodo ni jekh licenca na si ađi deklarime.
