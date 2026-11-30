# INDICATIV — trejnilo por la ekzameno de ANCOM pri radioamatoreco

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila (la aplikaĵo); enhavo ne oficiale validigita de ANCOM · **Senrete:** plene (neniuj retaj petoj; ligiloj mailto/ETER malfermiĝas nur per klako)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Senreta, neoficiala trejnilo por la ekzameno de ANCOM pri radioamatoreco (radioamator): spaca ripetado kaj simulita ekzameno, en unu sola HTML-dosiero. Kunulo de [ETER](https://chiuta.github.io/ETER/).

**Vivanta aplikaĵo:** https://chiuta.github.io/INDICATIV/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

INDICATIV estas persona studprojekto por estontaj radioamatoroj en Rumanio. Ĝi enhavas demandaron de 723 demandoj kun kvar respondoj, dividitaj laŭ la provoj de la ekzameno: radiotekniko (469), regularo (122), funkciigaj proceduroj (67) kaj labora sekureco (65). La aplikaĵo loke memoras tion, kion vi respondis malĝuste, kaj montras al vi tiujn demandojn pli ofte.

**La aplikaĵo ne estas oficiala materialo de ANCOM**, ne estas farita nek aprobita de ANCOM kaj havas neniun juran valoron. La vera ekzameno povas diferenci (demandoj, strukturo, ĝisdatigitaj regularoj).

## Funkcioj

Kontrolite en la kodo kaj en la retumilo:
- Trejnado kun spaca ripetado (algoritmo de speco SM-2): la ripetendaj kaj novaj demandoj aperas unue; tiuj, kiujn vi respondis malĝuste, revenas en la sama rondo post kelkaj kartoj. Grandeco de la rondo: 10, 20 aŭ 30 demandoj.
- Elekto de la celata klaso (IV, III, I/II); la aplikaĵo montras la koncernajn provojn (la klaso IV ne havas provon pri radiotekniko; por la klaso III la radiotekniko uzas nur la demandojn de nivelo A kaj B).
- Simulita ekzameno kun la strukturo de la provoj laŭ la Decido 245/2017 de ANCOM (nombro de demandoj kaj minimuma sojlo por prove), sen reago survoje, kun rezulto ADMIS/RESPINS (SUKCESIS/FUŜIS) kaj revizio de la eraroj.
- „Revizii nur la erarojn“, „Rapida revizio“ (regularo + proceduroj), „Fina spurto“, reprenado de interrompita rondo.
- Indikilo de progreso por prove, serio de studtagoj kaj grafikaĵo de la lastaj 14 tagoj.
- Referenco: fonetika alfabeto (kun voĉlegado, se la retumilo ofertas ĝin), Q-kodoj, mallongigoj, la raporto RST, alarmaj signaloj, krizaj frekvencoj (indikaj, ne kontrolitaj kiel ĝisdataj).
- Apartaj lokaj profiloj, aŭtomata/hela/malhela etoso, resumo de progreso, eksporto/importo de progreso (JSON), nuligo.
- „Serĉi en la demandaro“ (en la ekrano Referenco): serĉas en la demanda teksto kaj en la respondoj, ignorante diakritaĵojn, kaj montras la ĝustan respondon; rezultoj limigitaj al 30, kun mesaĝoj pri tro mallongaj serĉoj aŭ pri manko de rezultoj.
- Fulmoklavoj en la kvizo: 1–4 elektas la respondon, Enter/Spaco daŭrigas.

## Novaj funkcioj (v2.0.0, 26 oktobro 2026)

- **Adapta ekzamena simulilo**: la provekzameno konservas la veran strukturon de la elektita klaso (partoj, nombro de demandoj, minimumoj); en la reĝimo *Adapta* (implicita) ĝi elektas plejparte la demandojn, kiujn vi malplej konas, per la kartoj de spaca ripetado (neviditaj, malĝuste respondititaj, malfruaj). La reĝimo *Hazarda* restas kiel la vera ekzameno.
- **Taksado de sukceso**: sur la ekzamena ekrano, proksimuma ŝanco trapasi ĉiujn partojn en ekzameno kun hazardaj demandoj, laŭ partoj, kun la parto de la demandaro, kiun vi jam vidis, kaj la plej malfortaj kategorioj. Ĝi estas simpligita modelo el via historio (probablo de rememoro el la karto SM-2, malkreskanta por malfruaj kartoj, poste binoma vosto por parto); **ne oficiala prognozo**, kaj la demandaro restas neoficiala kaj parte kontrolita.
- La rezultoj kaj la historio konservas la reĝimon kaj la taksadon faritan antaŭ la ekzameno.

## Novaj funkcioj (v1.1.0, 14 oktobro 2026)

**Noto:** la ekzamena reĝimo jam ekzistis (simulita ekzameno kun la strukturo de la provoj, sen reago survoje, rezulto ADMIS/RESPINS kaj revizio de la eraroj). Ĝi ne estis duobligita; mi aldonis tion, kio mankis:

### Nedeviga tempokalkulilo en la simulita ekzameno
Sur la ekrano „Simulita ekzameno“ vi elektas tempolimon: **Neniu** (implicite), 30, 60 aŭ 90 minutoj. **La oficiala daŭro de la ekzameno ne estas establita en ĉi tiu aplikaĵo** (mi ne konfirmis ĝin el oficiala fonto), do vi mem elektas la valoron. La tempokalkulilo (`role="timer"`) aperas en la demanda breto, ruĝiĝas en la lastaj 5 minutoj, anoncas je 10, 5 kaj 1 minuto por ekranlegiloj kaj baziĝas sur limdato (`Date.now`), do ĝi ne haltas kiam la langeto estas en la fono. Kiam ĝi eksvalidiĝas, la ekzameno finiĝas aŭtomate: **la neresponditaj demandoj estas kalkulataj kiel malĝustaj**, kaj la verdikto tion mencias. Rezigno pri la ekzameno haltigas la tempokalkulilon. La elekto estas konservita en la loka profilo (`settings.examMinutes`).

### Historio de simulitaj ekzamenoj
La ekrano „Simulita ekzameno“ montras la lastajn 5 ekzamenojn (dato, klaso, ADMIS/RESPINS, „tempo eksvalidiĝis“, laŭ la kazo). La datumoj jam ekzistis en la profilo (`examLog`); nun ili estas videblaj. La eksporto/importo de progreso konservas ilin.

### Travidebleco kaj savkopio (fff-kit)

Klako (aŭ Enter) sur la montrata versio (`v 1.1.0 · 2026-10-14`) malfermas la fenestron „Travidebleco“: la deklaritaj retaj gastigantoj (0 eksteraj petoj), la lokaj konservaj ŝlosiloj kun grandecoj, la uzataj API-oj, la grandeco kaj SHA-256 de la dosiero (kun kontrolilo por elŝutita dosiero) kaj la **savkopio** de la datumoj de la aplikaĵo en dosieron `.fff.json` (laŭvole ĉifritan per pasvorto, AES-GCM 256 / PBKDF2; la pasvorto ne eblas restarigi), importo kun konfirmo kaj forigo de la datumoj de la aplikaĵo. La ilaro (`fff-kit`, moduloj: core, label, bundle) estas algluita en `index.html`, ne faras retajn petojn kaj ne ŝanĝas ekzistantajn datumojn; sen ĝi la aplikaĵo funkcias same. La savkopio de la ilaro kovras la ŝlosilojn `localStorage` de la profiloj de INDICATIV (progreso, agordoj, historio); la propra eksporto de la aplikaĵo („Agordoj“ → eksporti progreson) restas disponebla. La tekstoj de la ilaro estas en 8 lingvoj (ro, en, fr, it, es, pt, hu, de); **la tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj**. La interfaco mem de la aplikaĵo restas rumana.

## Uzogvidilo

1. Malfermu la paĝon kaj legu la bonvenan mesaĝon.
2. Sur la ekrano „Hejmo“ elektu la celatan klason (IV, III aŭ I/II).
3. Premu „Trejnu nun“ aŭ elektu provon el „Studi“.
4. Respondu la demandojn; post ĉiu respondo premu „Daŭrigi“.
5. El „Ekzameno“ vi komencas plenan simuladon por la elektita klaso.
6. En „Agordoj“ vi eksportas la progreson (JSON-dosiero) kiel savkopion kaj povas importi ĝin poste.

## Privateco kaj reto

- **Konservado:** la progreso (ripetoj, statistikoj, agordoj, profiloj) estas konservata en la `localStorage` de la retumilo, nur en via aparato, kun traktado de eraroj (se la konservado estas blokita, la aplikaĵo funkcias sen konservi). Ĝi uzas neniujn kuketojn, `sessionStorage` nek IndexedDB.
- **Reto:** la aplikaĵo faras neniujn retajn alvokojn (neniu `fetch`, neniuj eksteraj rimedoj, neniuj eksteraj gastigantoj). La paĝo havas restriktan politikon CSP (`default-src 'none'`). La sola ligilo estas `mailto:` al la aŭtoro, kiu malfermiĝas nur se vi premas ĝin.
- **Permesoj:** ĝi petas neniujn permesojn (neniu mikrofono, loko aŭ fotilo). La voĉlegado de la fonetika alfabeto uzas la parolsintezon de la retumilo/sistemo; en kelkaj retumiloj la voĉoj povas esti liveritaj interrete de la vendisto de la retumilo, ekster la kontrolo de la aplikaĵo.
- La eksporto de progreso estas loke elŝutita dosiero; la importo legas dosieron elektitan de vi kaj validigas ĝin antaŭ uzi ĝin.

## Limoj kaj avertoj

- **Tradukoj de la demandoj (v1.3.1):** ĉiuj 723 demandoj (enunco kaj 4 respondoj) disponeblas ankaŭ en en, fr, it, es, pt, de, hu, montrataj sub la oficiala rumana teksto (ŝaltilo en Agordoj; la serĉo ankaŭ kovras ilin). La rumana teksto restas la oficiala ekzamena teksto; la tradukoj estas **lernhelpilo**, aŭtomataj, ne kontrolitaj de denaskaj parolantoj kaj markitaj en la aplikaĵo kiel neoficialaj. La reguliga enhavo (Decido 245/2017 de ANCOM, proceduroj) kaj la demandoj pri labora sekureco / unua helpo (ekz. elektrokuto) estas fidelaj tradukoj sen aldonitaj konsiloj kaj **bezonas reviziadon de fakulo aŭ jurkonsilanto**.
- **Neoficiala:** ĝi ne estas materialo de ANCOM; la validaj oficialaj tekstoj troviĝas ĉe ANCOM (ancom.ro, sekcio Radioamatoroj). La Decido 245/2017 de ANCOM (kunordigita teksto de 31.03.2022, modifita per la Decido 139/2022) estas la bazo de la regularo, laŭ la paĝo de ANCOM konsultita en oktobro 2026.
- **La demandaro:** ĝi estis parte kontrolita. La nombraj respondoj de radiotekniko (pli ol 150 demandoj) estis rekalkulitaj per skripto kaj neniuj malĝustaj respondoj troviĝis; la ceteraj demandoj (konceptaj, regularo, proceduroj, labora sekureco) ne estis konfirmitaj unuope. Kelkaj respondoj reflektas la formulon de la studmaterialo kaj povas esti malĝisdataj (ekzemple la koloroj de la fazaj konduktiloj, la precizaj bandoj de 70 cm, la konserva periodo de la protokolo). Se vi trovas eraron, skribu al la aŭtoro (la kodo de la demando aperas en la etikedo super ĝi).
- **Origino kaj rajtoj super la demandoj:** la ĉapitroj I–III de radiotekniko devenas, laŭ la aŭtoro, el la „Listo de temoj“ publikigita de ANCOM; la ĉapitroj IV–IX el komunumaj fontoj (la projekto SimEx), pri kiuj la aŭtoro mencias la licencon GNU GPL; la resto el studmaterialoj atribuitaj al ANCOM Iași kaj la komunumo de radioamatoroj. La jura statuso de tiuj tekstoj ne estis klarigita; tial la deponejo deklaras neniun licencon por la enhavo (vidu sube).
- La respondoj ne estas miksitaj (la ordo el la oficiala materialo estas konservita), ĉar kelkaj demandoj aludas al „la antaŭaj respondoj“.
- La ekzamena simulado estas didaktika: la rezulto ADMIS/RESPINS ne antaŭdiras la rezulton ĉe la vera ekzameno.
- Telegrafio ne estas prove en la ekzamena strukturo de la decido kaj ne estas trejnata ĉi tie.

## Lokan/senretan funkciigo

Elŝutu `index.html` kaj malfermu ĝin en la retumilo; ĝi funkcias plene sen interreto.

## Stato kaj novaĵoj de 2.1.0 (2026-10-27)

- **Stato de la enhavo: ne oficiale validigita de ANCOM.** La demandaro de 723 demandoj ne estis validigita nek aprobita de ANCOM; tio nun estas montrata ankaŭ en la aplikaĵo (ekrano Hejmo). **La procento de kontrolitaj demandoj ne estis establita kaj ne estas asertata.** La sola fakto, kiun la aŭtoro subtenas: la nombraj respondoj de radiotekniko (pli ol 150 el 723) estis rekalkulitaj per skripto.
- **Butono „Raporti eraron“** ĉe ĉiu demando (trejnado kaj ekzameno): ĝi malfermas vian propran retpoŝtan klienton kun mesaĝo al alexio@trom.tf, antaŭplenigita per la kodo kaj la enunco de la demando. **Nenio estas sendata aŭtomate** de la aplikaĵo (neniu reto, CSP senŝanĝa).
- **Poentara skemo de ANCOM**: la tempigita ekzamena simulado jam ekzistis. La skemo (demandoj / minimumo por prove) estis komparita la 2026-10-27 kun la Art. 14 de la Decido 245/2017 de ANCOM, originala teksto de M.Of. 261/2017 kiel reproduktita en legeaz.net — la valoroj kongruas. La decido ne fiksas ekzamenan daŭron; postaj modifoj (Decido 139/2022) kaj la kunordigita teksto **ne estis kontrolitaj** -> „kontrolenda“ ĉe ancom.ro. La noto aperas sur la ekzamena ekrano.
- La novaj tekstoj ekzistas en 8 lingvoj; la tradukoj fr/it/es/pt/hu/de estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.

## Historio / Ŝanĝprotokolo

### 2.2.0 — 2026-10-27 (antaŭa: 2.1.0)

- Nova testo `tests/barem.test.mjs` (sen retumilo): la poentara skemo de la simulado (`EXAM_STRUCTURE`) restas egala al la Art. 14 de la Decido 245/2017 de ANCOM, originala teksto (M.Of. 261/2017). Neniu ŝanĝo de konduto.
- **Ankoraŭ ne realigita**: oficiala validigo de la demandaro (bezonas ANCOM); konfirmo de la skemo kontraŭ la kunordigita teksto en vigo / Decido 139/2022 (neniu kontrolita fonto atingebla el la labora medio — nur la originala teksto en legeaz.net); oficiala ekzamena daŭro (ne fiksita en la decido); la procento de kontrolitaj demandoj restas **nemezurita**.

### 2.1.0 — 2026-10-27 (antaŭa: 2.0.0)

- Butono „Raporti eraron“ (mailto), avizo „demandaro ne oficiale validigita de ANCOM“ kaj noto pri la poentara skemo (Art. 14, Decido 245/2017); la procento de kontrolitaj demandoj ne estas asertata.

### 1.3.9 — 2026-10-23

- Riparo: la serio de studtagoj estis restarigita al 1 kiam vi studis en la unua horo post la printempa ŝanĝo al somera horo (hieraŭ estis kalkulita kiel „nun − 24 h“); nun ĝi uzas la antaŭan kalendaran tagon. Nova regresa testo.

### 1.3.8 — 2026-10-23

- Dialogoj: la denaskaj skatoloj `alert`/`confirm`/`prompt` estis anstataŭitaj per alireblaj, tradukitaj dialogoj `FFF.dialog` (klavaro, fokusa kaptilo, Escape) kun la sama konduto (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco. Tuŝcelaj areoj/teksto riparitaj en la aplikaĵo.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ klakŝtelo (clickjacking).
### 1.3.4 — 2026-10-22
- Senrete: aldonita vera servolaboristo (service worker) kaj manifesto de retaplikaĵo kun bildsimboloj (instalebla; la trejnilo malfermiĝas sen konekto post la unua vizito). La malnova enlinia manifesto data: estis forigita.
- La blokaj mesaĝoj `alert()` pri la importo de progreso kaj la `prompt()` de la retumilo por aldoni profilon estis anstataŭitaj per nemodala sciigo kaj dialogo en la aplikaĵo (tradukita en ĉiujn 8 lingvojn).

### 1.3.3 — 2026-10-22
- La kaŝitaj ŝablonoj „0 el 0 ĝustaj“ kaj „Vi trapasis ĉiujn sekciojn“ nun estas en la lingva vortaro (8 lingvoj).

### 1.3.2 — 2026-10-22
- Korekto de traduko: la bendo por reprenado, la subetikedoj de trejnado kaj revizio kaj la butono „revizii erarojn“ de la ekzameno ne plu montras rumanan tekston en aliaj lingvoj.

- 1.3.1 — 2026-10-19: tradukhelpilo por la tuta demandaro (723 demandoj) en 7 lingvoj, montrata sub la oficiala rumana teksto; ankaŭ la kategorioj, la temoj kaj la 19 formulaj aludoj estas tradukitaj.
- 1.2.0 — 2026-10-19: post respondo, en trejnado, ligilo „legi en ETER“ (nova langeto) al la sekcio, kiu kovras la temon de la demando (~136 el 723 demandoj); ligilo al Alfabetoj ĉe la fonetika referenco. Nur ligiloj, neniuj retaj petoj.
- 1.1.0 — 2026-10-14: nedeviga tempokalkulilo en la simulita ekzameno (kun aŭtomata fermo kaj la restantaj demandoj kalkulataj kiel malĝustaj); historio de la lastaj 5 ekzamenoj; ilaro fff-kit (Travidebleco + savkopio). La demandaro ne ŝanĝiĝis.

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- La formuloj montrataj post respondo en trejnado nun kovras 100 el la 216 nombraj demandoj de radiotekniko (antaŭe 29): seriaj kaj paralelaj rezistoroj, lampo kun seria rezistoro, induktanco sur ferita toro (AL), bandolarĝo kaj modula indico de NBFM, povo sur ŝarĝo, rilato de gajno dBd, SI-prefiksoj kaj frekvenco–periodo. Ĉiu familio estis kontrolita nombre per skripto kontraŭ la ĝusta respondo de ĉiuj kongruaj demandoj (56 kalkuleblaj demandoj, 0 diferencoj).
- Post ĉiu respondo en trejnado nun montriĝas la ĝusta respondo, la temo de la demando kaj, kiam ekzistas, la utila formulo (ne nur „Ĝuste.“). Individuaj klarigoj por ĉiuj 723 demandoj ankoraŭ ne ekzistas en la demandaro.
- Aldonita serĉo en la demandaro (Referenco); la titolo de la aplikaĵo nun estas `<h1>`, kaj la ekrano Referenco uzas ĝustan hierarkion de titoloj; presa stilo (sen la navigada breto); CSP: `script-src` per SHA-256-haketo, sen `'unsafe-inline'`.
- La cedilaj diakritaĵoj (ş, ţ) en la interfaco kaj en la demandaro estis anstataŭitaj per la ĝusta komforma formo (ș, ț).
- La navigada breto en poŝtelefono nun sekvas la etoson (ĝi ĉiam estis malhela, kun nesufiĉa kontrasto en la hela etoso).
- Semantika strukturo (`header`, `main`, `nav`) por alirebleco; axe-core: 0 malobservoj ĉe 1280 kaj 360 px.
- La regularo ne povis esti sendepende rekontrolita la 11.10.2026; la teksto en „Limoj kaj avertoj“ restas tiu de oktobro 2026, kun referenco al ANCOM.

## Licenco

La licenco ankoraŭ ne estas deklarita. Pro la origino de la demandoj (inkluzive de komunumaj materialoj menciitaj sub la GNU GPL), la elekto de licenco por la enhavo dependas de la klarigo de la rajtoj.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

INDICATIV estas unudosiera, senreta, neoficiala trejnilo (rumana) por la ekzameno de ANCOM pri radioamatoreco: 723 demandoj kun pluraj respondoj, spaca ripetado SM-2 kaj simulita ekzameno laŭ la strukturo de la Decido 245/2017 de ANCOM. La progreso estas konservata nur en la `localStorage` de la retumilo; la aplikaĵo faras neniujn retajn petojn (strikta CSP). Ĝi ne estas oficiala materialo de ANCOM; la licencado de la demandaj tekstoj ne estas solvita, do neniu licenco ankoraŭ estas deklarita.
