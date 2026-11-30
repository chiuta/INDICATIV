# INDICATIV — exercitator ad examen ANCOM radioamatorum

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis (applicatio); contentum ab ANCOM non officiose comprobatum · **Sine rete:** plene (nullae petitiones retis; nexus mailto/ETER solum clicco aperiuntur)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Exercitator sine rete et non officialis ad examen ANCOM radioamatorum (radioamator): repetitio intervallata et examen simulatum, in uno tantum fasciculo HTML. Socius [ETER](https://chiuta.github.io/ETER/).

**Applicatio viva:** https://chiuta.github.io/INDICATIV/

![Imago ecranii](screenshot.en.png)

## Quid sit

INDICATIV est propositum studii privatum pro futuris radioamatoribus in Romania. Continet thesaurum 723 quaestionum cum quattuor responsis, secundum probationes examinis divisum: radiotechnica (469), regulae (122), procedurae operandi (67) et securitas laboris (65). Applicatio localiter meminit quae male respondisti et has quaestiones saepius tibi ostendit.

**Applicatio non est materia officialis ANCOM**, ab ANCOM nec facta nec probata est et nullum valorem iuridicum habet. Verum examen differre potest (quaestiones, structura, regulae renovatae).

## Facultates

In codice et in navigatro comprobatae:
- Exercitatio cum repetitione intervallata (algorithmus generis SM-2): quaestiones debitae et novae primae apparent; quas male respondisti in eodem circuitu post paucas tesserae redeunt. Magnitudo circuitus: 10, 20 aut 30 quaestiones.
- Electio classis propositae (IV, III, I/II); applicatio probationes pertinentes ostendit (classis IV probationem radiotechnicae non habet; pro classe III radiotechnica solum quaestionibus gradus A et B utitur).
- Examen simulatum cum structura probationum secundum Decisionem ANCOM 245/2017 (numerus quaestionum et limen minimum pro probatione), sine responso inter agendum, cum eventu ADMIS/RESPINS (ADMISSUS/REPULSUS) et recensione errorum.
- „Solos errores recensere“, „Recensio celeris“ (regulae + procedurae), „Impetus finalis“, circuitus interruptus resumendus.
- Index progressus per probationem, series dierum studii et diagramma ultimorum 14 dierum.
- Referentia: alphabetum phoneticum (cum lectione vocali, si navigator eam praebet), codices Q, abbreviationes, relatio RST, signa periculi, frequentiae necessitatis (indicativae, non comprobatae ut novae).
- Profilia localia separata, thema automaticum/clarum/obscurum, summarium progressus, exportatio/importatio progressus (JSON), reinitiatio.
- „Thesaurum quaestionum quaerere“ (in ecrano Referentia): textum quaestionis et optiones quaerit, diacriticis neglectis, et responsum rectum ostendit; eventus ad 30 limitati, cum nuntiis pro quaestionibus nimis brevibus aut sine eventibus.
- Breviationes claviaturae in quizzo: 1–4 optionem eligunt, Enter/Spatium pergunt.

## Facultates novae (v2.0.0, 26 Octobris 2026)

- **Simulator examinis adaptivus**: examen simulatum veram structuram classis electae servat (partes, numerum quaestionum, minima); in modo *Adaptivo* (praeposito) maxime quaestiones tibi minime notas eligit, tesseris repetitionis intervallatae utens (non visae, errore respondae, morosae). Modus *Fortuitus* sicut verum examen manet.
- **Aestimatio successus**: in ecrano examinis, probabilitas approximata omnes partes transeundi in examine cum quaestionibus fortuitis, per partes, cum parte thesauri quam iam vidisti et categoriis infirmissimis. Est exemplar simplificatum ex historia tua (probabilitas memoriae ex tessera SM-2, decrescens pro tesseris morosis, deinde cauda binomialis per partem); **non praedictio officialis**, et thesaurus non officialis et ex parte comprobatus manet.
- Eventus et historia modum et aestimationem ante examen factam servant.

## Facultates novae (v1.1.0, 14 Octobris 2026)

**Nota:** modus examinis iam exstabat (examen simulatum cum structura probationum, sine responso inter agendum, eventu ADMIS/RESPINS et recensione errorum). Non duplicatus est; quod deerat addidi:

### Horologium facultativum in examine simulato
In ecrano „Examen simulatum“ limitem temporis eligis: **Nullum** (praepositum), 30, 60 aut 90 minuta. **Duratio officialis examinis in hac applicatione non est constituta** (eam ex fonte officiali non confirmavi), itaque valorem ipse eligis. Horologium (`role="timer"`) in vecte quaestionum apparet, in ultimis 5 minutis rubescit, ad 10, 5 et 1 minutum lectoribus ecranii nuntiat et in termino (`Date.now`) nititur, itaque cum tabula in fundo est non sistitur. Cum exspirat, examen sponte finitur: **quaestiones non responsae pro erroneis numerantur**, et sententia hoc declarat. Examen deserere horologium sistit. Electio in profilo locali servatur (`settings.examMinutes`).

### Historia examinum simulatorum
Ecranum „Examen simulatum“ ultima 5 examina ostendit (dies, classis, ADMIS/RESPINS, „tempus exspiravit“, prout accidit). Data iam in profilo exstabant (`examLog`); nunc visibilia sunt. Exportatio/importatio progressus ea servat.

### Perspicuitas et exemplar subsidiarium (fff-kit)

Clicco (aut Enter) in versionem ostensam (`v 1.1.0 · 2026-10-14`) fenestra „Perspicuitas“ aperitur: hospites retis declarati (0 petitiones externae), claves repositionis localis cum magnitudinibus, API adhibitae, magnitudo et SHA-256 fasciculi (cum verificatore pro fasciculo deposito) et **exemplar subsidiarium** datorum applicationis in fasciculum `.fff.json` (facultative cum tessera cryptatum, AES-GCM 256 / PBKDF2; tessera recuperari non potest), importatio cum confirmatione et deletio datorum applicationis. Instrumentarium (`fff-kit`, moduli: core, label, bundle) in `index.html` insertum est, nullas petitiones retis facit et data exstantia non mutat; sine eo applicatio eodem modo operatur. Exemplar subsidiarium instrumentarii claves `localStorage` profiliorum INDICATIV (progressum, optiones, historiam) comprehendit; exportatio propria applicationis („Optiones“ → exportare progressum) praesto manet. Textus instrumentarii in 8 linguis sunt (ro, en, fr, it, es, pt, hu, de); **versiones fr/it/es/pt/hu/de automaticae sunt et a locutoribus nativis non comprobatae**. Interfacies ipsa applicationis Romanice manet.

## Manuale usus

1. Aperi paginam et nuntium salutationis lege.
2. In ecrano „Domus“ classem propositam elige (IV, III aut I/II).
3. Preme „Exerce nunc“ aut probationem ex „Studium“ elige.
4. Quaestionibus responde; post singula responsa preme „Perge“.
5. Ex „Examen“ simulationem plenam pro classe electa incipis.
6. In „Optiones“ progressum (fasciculum JSON) ut exemplar subsidiarium exportas et postea importare potes.

## Secretum et rete

- **Repositio:** progressus (repetitiones, statistica, optiones, profilia) in `localStorage` navigatri servatur, solum in instrumento tuo, cum tractatione errorum (si repositio impeditur, applicatio sine servando operatur). Nullis crustulis, `sessionStorage` aut IndexedDB utitur.
- **Rete:** applicatio nullas vocationes retis facit (nullum `fetch`, nullae res externae, nulli hospites externi). Pagina politicam CSP restrictivam habet (`default-src 'none'`). Solus nexus est `mailto:` ad auctorem, qui solum aperitur si eum premis.
- **Permissiones:** nullas permissiones petit (nullum microphonum, locum aut cameram). Lectio vocalis alphabeti phonetici synthesi vocis navigatri/systematis utitur; in quibusdam navigatris voces online a venditore navigatri praeberi possunt, extra potestatem applicationis.
- Exportatio progressus est fasciculus localiter depositus; importatio fasciculum a te electum legit et eum ante usum validat.

## Fines et monita

- **Versiones quaestionum (v1.3.1):** omnes 723 quaestiones (enuntiatio et 4 optiones) praesto sunt etiam in en, fr, it, es, pt, de, hu, sub textu officiali Romanico ostensae (commutator in Optionibus; quaestio eas quoque comprehendit). Textus Romanicus textus officialis examinis manet; versiones sunt **auxilium studii**, automaticae, a locutoribus nativis non comprobatae et in applicatione ut non officiales notatae. Contentum regulatorium (Decisio ANCOM 245/2017, procedurae) et quaestiones de securitate laboris / primis auxiliis (e.g. electrocutio) sunt versiones fideles sine consiliis additis et **recensione periti aut iuridica egent**.
- **Non officialis:** non est materia ANCOM; textus officiales vigentes apud ANCOM inveniuntur (ancom.ro, sectio Radioamatores). Decisio ANCOM 245/2017 (textus consolidatus diei 31.03.2022, decisione 139/2022 mutatus) fundamentum regularum est, secundum paginam ANCOM mense Octobri 2026 consultam.
- **Thesaurus quaestionum:** ex parte comprobatus est. Responsa numerica radiotechnicae (plus quam 150 quaestiones) scripto recalculata sunt et nulla responsa erronea inventa sunt; reliquae quaestiones (conceptuales, regulae, procedurae, securitas laboris) singillatim non confirmatae sunt. Quaedam responsa verba materiae studii referunt et obsoleta esse possunt (exempli gratia colores conductorum phasis, bandae 70 cm exactae, tempus servandi libri diurni). Si errorem invenis, auctori scribe (codex quaestionis in titulo supra eam apparet).
- **Origo et iura in quaestiones:** capita I–III radiotechnicae, secundum auctorem, ex „Indice argumentorum“ ab ANCOM publicato veniunt; capita IV–IX ex fontibus communitatis (propositum SimEx), pro quibus auctor licentiam GNU GPL memorat; reliqua ex materiis studii ANCOM Iași et communitati radioamatorum adscriptis. Status iuridicus horum textuum non est declaratus; itaque repositorium nullam licentiam pro contento declarat (vide infra).
- Optiones responsorum non permiscentur (ordo ex materia officiali servatur), quia quaedam quaestiones ad „responsa praecedentia“ referunt.
- Simulatio examinis didactica est: eventus ADMIS/RESPINS eventum in vero examine non praedicit.
- Telegraphia non est probatio in structura examinis decisionis et hic non exercetur.

## Localiter / sine rete currere

Deponere `index.html` et in navigatro aperire; sine interrete plene operatur.

## Status et novitates 2.1.0 (2026-10-27)

- **Status contenti: ab ANCOM non officiose comprobatum.** Thesaurus 723 quaestionum ab ANCOM nec comprobatus nec probatus est; hoc nunc etiam in applicatione ostenditur (ecranum Domus). **Percentum quaestionum comprobatarum non est constitutum nec asseritur.** Unicum factum quod auctor sustinet: responsa numerica radiotechnicae (plus quam 150 ex 723) scripto recalculata sunt.
- **Pulsator „Errorem nuntiare“** in qualibet quaestione (exercitatio et examen): clientem epistularum tuum aperit cum nuntio ad alexio@trom.tf, codice et enuntiatione quaestionis praeimpletis. **Nihil sponte mittitur** ab applicatione (nullum rete, CSP immutata).
- **Schema punctorum ANCOM**: simulatio examinis temporata iam exstabat. Schema (quaestiones / minimum per probationem) die 2026-10-27 cum Art. 14 Decisionis ANCOM 245/2017, textu originali M.Of. 261/2017 ut in legeaz.net reproducto comparatum est — valores congruunt. Decisio nullam durationem examinis constituit; mutationes posteriores (Decisio 139/2022) et textus consolidatus **non sunt comprobati** -> „comprobandum“ apud ancom.ro. Nota in ecrano Examinis apparet.
- Textus novi in 8 linguis exstant; versiones fr/it/es/pt/hu/de automaticae sunt et a locutoribus nativis non comprobatae.

## Historia / Tabula mutationum

### 2.2.0 — 2026-10-27 (prior: 2.1.0)

- Novum experimentum `tests/barem.test.mjs` (sine navigatro): schema punctorum simulationis (`EXAM_STRUCTURE`) aequale manet Art. 14 Decisionis ANCOM 245/2017, textu originali (M.Of. 261/2017). Nulla mutatio morum.
- **Nondum effectum**: comprobatio officialis thesauri (ANCOM requirit); confirmatio schematis contra textum consolidatum vigentem / Decisionem 139/2022 (nullus fons comprobatus ex ambitu laboris attingibilis — solus textus originalis in legeaz.net); duratio examinis officialis (in decisione non constituta); percentum quaestionum comprobatarum **immensum** manet.

### 2.1.0 — 2026-10-27 (prior: 2.0.0)

- Pulsator „Errorem nuntiare“ (mailto), monitio „thesaurus quaestionum ab ANCOM non officiose comprobatus“ et nota de schemate punctorum (Art. 14, Decisio 245/2017); percentum quaestionum comprobatarum non asseritur.

### 1.3.9 — 2026-10-23

- Correctio: series dierum studii ad 1 reiciebatur cum prima hora post mutationem horae verni studebas (heri computabatur ut „nunc − 24 h“); nunc die calendario praecedenti utitur. Novum experimentum regressionis.

### 1.3.8 — 2026-10-23

- Dialogi: arcae nativae `alert`/`confirm`/`prompt` dialogis `FFF.dialog` accessibilibus, translatis (claviatura, captura foci, Escape) eodem more substitutae sunt (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo textus minima. Areae tactus/textus in applicatione correctae.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking.
### 1.3.4 — 2026-10-22
- Sine rete: verum service worker et manifestum applicationis interretialis cum iconibus additum est (installabile; exercitator post primam visitationem sine nexu aperitur). Vetus manifestum data: inlinea remotum est.
- Nuntii impedientes `alert()` in importatione progressus et `prompt()` navigatri ad profilum addendum nuntio non modali et dialogo in applicatione substituti sunt (in omnes 8 linguas translati).

### 1.3.3 — 2026-10-22
- Exemplaria occulta „0 ex 0 recta“ et „Omnes sectiones transisti“ nunc in lexico linguarum sunt (8 linguae).

### 1.3.2 — 2026-10-22
- Correctio translationis: vitta resumptionis, subtituli exercitationis et recensionis et pulsator examinis „errores recensere“ non iam textum Romanicum in aliis linguis ostendunt.

- 1.3.1 — 2026-10-19: auxilium translationis pro toto thesauro quaestionum (723 quaestiones) in 7 linguis, sub textu officiali Romanico ostensum; categoriae, argumenta et 19 indicia formularum etiam translata sunt.
- 1.2.0 — 2026-10-19: post responsum, in exercitatione, nexus „lege in ETER“ (nova tabula) ad sectionem quae argumentum quaestionis tractat (~136 ex 723 quaestionibus); nexus ad Alphabeta apud referentiam phoneticam. Nexus tantum, nullae petitiones retis.
- 1.1.0 — 2026-10-14: horologium facultativum in examine simulato (cum clausura automatica et quaestionibus reliquis pro erroneis numeratis); historia ultimorum 5 examinum; instrumentarium fff-kit (Perspicuitas + exemplar subsidiarium). Thesaurus quaestionum non mutatus est.

- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur
- Formulae post responsum in exercitatione ostensae nunc 100 ex 216 quaestionibus numericis radiotechnicae comprehendunt (antea 29): resistentiae serie et parallelae, lampas cum resistore serie, inductantia in toro ferritico (AL), latitudo bandae et index modulationis NBFM, potentia in onere, ratio lucri dBd, praefixa SI et frequentia–periodus. Quaeque familia numerice scripto contra responsum rectum omnium quaestionum congruentium comprobata est (56 quaestiones computabiles, 0 discrepantiae).
- Post singula responsa in exercitatione nunc responsum rectum, argumentum quaestionis et, ubi est, formula utilis ostenduntur (non solum „Recte.“). Explicationes singulares pro omnibus 723 quaestionibus in thesauro nondum exstant.
- Quaestio in thesauro quaestionum addita (Referentia); titulus applicationis nunc est `<h1>`, et ecranum Referentia recta hierarchia titulorum utitur; stilus impressionis (sine vecte navigationis); CSP: `script-src` per haschisch SHA-256, sine `'unsafe-inline'`.
- Diacritica cum cedilla (ş, ţ) in interfacie et in thesauro correcta forma cum virgula (ș, ț) substituta sunt.
- Vectis navigationis in telephono mobili nunc thema sequitur (semper obscurus erat, cum contrasto insufficienti in themate claro).
- Structura semantica (`header`, `main`, `nav`) ad accessibilitatem; axe-core: 0 violationes ad 1280 et 360 px.
- Regulae die 11.10.2026 independenter rursus comprobari non potuerunt; textus in „Fines et monita“ ille mensis Octobris 2026 manet, cum referentia ad ANCOM.

## Licentia

Licentia nondum declarata est. Propter originem quaestionum (inclusis materiis communitatis sub GNU GPL memoratis), electio licentiae pro contento ex iuribus declarandis pendet.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

INDICATIV est exercitator unius fasciculi, sine rete, non officialis (Romanice) ad examen ANCOM radioamatorum: 723 quaestiones cum multiplici electione, repetitio intervallata SM-2 et examen simulatum structuram Decisionis ANCOM 245/2017 sequens. Progressus solum in `localStorage` navigatri servatur; applicatio nullas petitiones retis facit (CSP stricta). Non est materia officialis ANCOM; licentia textuum quaestionum non soluta est, itaque nulla licentia adhuc declaratur.
