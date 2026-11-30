# INDICATIV — ANCOM amatör radio imtihanına azırlanmaq içün trenajör

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.4.3 · **Soñki yañartma:** 2026-11-22

**Alet:** sabit (ilova); münderice ANCOM tarafından resmiy tasdiqlanmağan · **Oflayn:** tam (ağ soravları yoq; mailto/ETER bağlantıları ancaq basqanda açılır)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

ANCOM amatör radio (radioamator) imtihanı içün oflayn, resmiy olmağan trenajör: aralıqlı tekrarlama ve imtihan simulâsiyası, bir HTML dosyasında. [ETER](https://chiuta.github.io/ETER/)niñ tamamlayıcısı.

**Canlı ilova:** https://chiuta.github.io/INDICATIV/

![Ekran körünişi](screenshot.en.png)

## Bu ne

INDICATIV — Romaniyadaki kelecek radio amatörleri içün şahsiy öğrenüv projesidir. Dört cevap variantlı 723 sualdan ibaret bank ihtiva etedir; sualler imtihannıñ testlerine köre bölünğen: radiotexnika (469), nizamnamelerniñ (122), işletüv usulları (67) ve iş havfsizligi (65). İlova yañlış cevap bergenlerinizni yerli olaraq hatırlay ve bu sualleri size daa sıq köstere.

**İlova ANCOM'nıñ resmiy materialı degildir**, ANCOM tarafından azırlanmağan ya da tasdiqlanmağan ve yuridik qıymeti yoq. Aqiqiy imtihan farqlı ola bilir (sualler, qurulış, yañartılğan nizamnameler).

## İmkânlar

Kodda ve brauzerde teşkerilgen:
- Aralıqlı tekrarlama (SM-2 türü algoritm) ile talim: vaqtı kelgen ve yañı sualler evel çıqa; yañlış cevap bergenleriñiz bir qaç kartadan soñ aynı turda qaytalar. Tur büyüklügi: 10, 20 ya da 30 sual.
- Maqsat sınıfnıñ saylanuvı (IV, III, I/II); ilova alâqalı testlerni köstere (IV sınıfta radiotexnika testi yoq; III sınıf içün radiotexnika ancaq A ve B seviyeli suallerni qullana).
- ANCOM'nıñ 245/2017 sayılı Qararındaki testlerniñ qurulışı ile imtihan simulâsiyası (her test içün sual sayısı ve asgariy eşik); barış devamında cevap körsetilmey, ADMIS/RESPINS (GEÇTİ/GEÇMEDİ) neticesi ile ve yañlışlarnıñ közden keçirilüvi ile.
- "Ancaq yañlışlarnı közden keçir", "Tez tekrarlama" (nizamnameler + usullar), "Soñki sprint", yarımda qalğan turnıñ devam ettirilüvi.
- Her test içün ilerleyiş köstergiçi, ardışıq ögrenüv künleri sayısı ve soñki 14 künniñ diagramması.
- Malümat: fonetik elifbe (brauzer teklif etse, sesli okuv ile), Q kodları, qısqartmalar, RST raporu, ıztırap işaretleri, acil vaziyet frekansları (köstermeli, yañılığı teşkerilmegen).
- Ayrı yerli profiller, avtomatik/açıq/qaranğı tema, ilerleyiş hulâsası, ilerleyişni ihraç/idhal (JSON), sıfırlama.
- "Sual bankasında qıdır" (Malümat ekranında): sualniñ metininde ve variantlarında, diakritik işaretlerge diqqat etmey qıdıra ve doğru cevapnı köstere; neticeler 30 ile sınırlı, pek qısqa ya da netice bermegen soravlar içün haberler bar.
- Quizde klaviatura qısqa yolları: 1–4 variantnı saylay, Enter/Boşluq devam ete.

## Yañılıqlar (v2.0.0, 26 Ekim 2026)

- **Uyğunlaşqan imtihan simulâtörü**: tecribe imtihanı saylanğan sınıfnıñ aqiqiy qurulışını (qısımlar, sual sayısı, asgariy qıymetler) saqlay; *Uyğunlaşqan* rejimde (kelişilgen) aralıqlı tekrarlama kartalarını (körülmegen, qaçırılğan, vaqtı keçken) qullanıp, esasen eñ az bilgen suallerinizni çeker. *Tesadüfiy* rejim aqiqiy imtihan kibi qala.
- **Keçüv taxmini**: imtihan ekranında, tesadüfiy sualli imtihanda bütün qısımlarnı keçüv ihtimalınıñ qısım başına qaba taxmini; körgen bank payı ve eñ zayıf kategoriyalar ile. Tarihıñızdan alınğan sadeleştirilgen modeldir (SM-2 kartasından hatırlav ihtimalı, vaqtı keçken kartalar içün azala, soñra qısım başına binomial quyruq); **resmiy bir ögrenüv degildir**, ve bank resmiy olmağan ve qısmen teşkerilgen qala.
- Neticeler ve tarih rejimni ve imtihannen evel yapılğan taxminni saqlay.

## Yañılıqlar (v1.1.0, 14 Ekim 2026)

**Qayd:** imtihan rejimi evelden bar edi (testlerniñ qurulışı ile, barış devamında cevap körsetilmey, GEÇTİ/GEÇMEDİ neticesi ve yañlışlarnıñ közden keçirilüvi ile imtihan simulâsiyası). O tekrarlanmadı; eksik olğanını ekledim:

### İmtihan simulâsiyasında ihtiyariy taymer
"İmtihan simulâsiyası" ekranında vaqıt sınırını saylaysıñız: **Yoq** (kelişilgen), 30, 60 ya da 90 daqqa. **İmtihannıñ resmiy devamlılığı bu ilovada belgilenmegen** (resmiy menbadan teşkermedim), şuña köre qıymetni özüñiz saylaysıñız. Taymer (`role="timer"`) sual çubuğında peyda ola, soñki 5 daqqada qırmızığa kece, ekran okuyıcıları içün 10, 5 ve 1 daqqada haber bere ve soñ vaqıtqa (`Date.now`) dayana; şuña köre sekme fonda olğanda donmay. Vaqıt tügegende imtihan avtomatik biter: **cevapsız qalğan sualler yañlış sayıla** ve hükümde bu aytıla. İmtihandan vazgeçüv taymerni toqtata. Saylav yerli profilde saqlana (`settings.examMinutes`).

### İmtihan simulâsiyalarınıñ tarihı
"İmtihan simulâsiyası" ekranı soñki 5 imtihannı köstere (tarih, sınıf, GEÇTİ/GEÇMEDİ, duruma köre "vaqıt tügedi"). Malümat profilde evelden bar edi (`examLog`); endi körüne. İlerleyişniñ ihracı/idhalı olarnı saqlay.

### Şeffaflıq ve rezerv kopiya (fff-kit)

Köstergen versiyağa (`v 1.1.0 · 2026-10-14`) bir basuv (ya da Enter) "Şeffaflıq" penceresini aça: bildirilgen ağ serverleri (0 haricî soravlar), ölçüleri ile yerli saqlav açqıçları, qullanılğan API'ler, dosyanıñ ölçüsi ve SHA-256 (endirilgen dosya içün teşkergiç ile) ve ilova malümatınıñ `.fff.json` dosyasına **rezerv kopiyası** (ihtiyariy olaraq parol ile şifrelengen, AES-GCM 256 / PBKDF2; parolni tiklep olmaz), tasdıqlav ile idhal ve ilova malümatınıñ silinüvi. Kit (`fff-kit`, modüller: core, label, bundle) `index.html` içine yapıştırılğan, ağ soravı yapmay ve mevcut malümatnı deñiştirmey; onsız ilova aynı çalışa. Kitniñ rezerv kopiyası INDICATIV profillerinıñ `localStorage` açqıçlarını (ilerleyiş, ayarlar, tarih) qapsay; ilovanıñ öz ihracı ("Ayarlar" → ilerleyişni ihraç et) mevcut qala. Kitniñ metinleri 8 tilde (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de tercimeleri avtomatikdir ve ana tilli olğanlar tarafından teşkerilmegen**. İlovanıñ interfeysi özü Romen tilinde qala.

## Qullanıcı rehberi

1. Saifeni açıñ ve qarşılav haberini oqunıñ.
2. "Ana saife" ekranında maqsat sınıfnı saylañız (IV, III ya da I/II).
3. "Şimdi talim et"ke basıñız ya da "Ögrenüv"den bir test saylañız.
4. Suallerge cevap beriñiz; er cevaptan soñ "Devam"ğa basıñız.
5. "İmtihan"dan saylanğan sınıf içün tam simulâsiya başlatasıñız.
6. "Ayarlar"da ilerleyişni rezerv kopiya olaraq ihraç etesiñiz (JSON dosyası) ve soñra idhal ete bilesiñiz.

## Mahremiyet ve ağ

- **Saqlav:** ilerleyiş (tekrarlamalar, statistika, ayarlar, profiller) brauzerniñ `localStorage`ında, ancaq cihazıñızda saqlana, hata idaresi ile (saqlav bloklansa, ilova saqlamadan çalışa). Cookie, `sessionStorage` ya da IndexedDB qullanmay.
- **Ağ:** ilova ağ çağırışları yapmay (`fetch` yoq, haricî resurslar yoq, haricî serverler yoq). Saifede tıqıcı CSP siyaseti bar (`default-src 'none'`). Yegâne bağlantı müellifke `mailto:` olıp, ancaq ona bassañız açıla.
- **İcazetler:** hiç bir icazet soramay (mikrofon, yer ya da kamera yoq). Fonetik elifbeniñ sesli okuvı brauzerniñ/sistemanıñ nutuq sintezini qullana; bazı brauzerlerde sesler, ilovanıñ nezaretinden tışarıda, brauzer tedarikçisi tarafından onlayn berilmesi mümkün.
- İlerleyişniñ ihracı yerli olaraq endirilgen dosyadır; idhal siz saylağan dosyanı oqup, qullanmadan evel tasdıqlay.

## Sınırlar ve ihtarlar

- **Suallerniñ tercimeleri (v1.3.1):** bütün 723 sual (ifade ve 4 variant) en, fr, it, es, pt, de, hu tillerinde de bar ve resmiy Romen metniniñ altında körüne (Ayarlarda deñiştirgiç; qıdıruv olarnı da qapsay). Romen metni resmiy imtihan metni olaraq qala; tercimeler **ögrenüv yardımcısıdır**, avtomatikdir, ana tilli olğanlar tarafından teşkerilmegen ve ilovada resmiy olmağan olaraq işaretlengen. Nizamname mündericesi (ANCOM'nıñ 245/2017 sayılı Qararı, usullar) ve iş havfsizligi / ilk yardım sualleri (meselâ elektrik çarpuvı) qoşulğan tavsiyesiz sadıq tercimelerdir ve **mutaxassıs ya da yuridik közden keçirüv talap ete**.
- **Resmiy degil:** ANCOM materialı degildir; amel etken resmiy metinler ANCOM'da tapıla (ancom.ro, Radio amatörleri bölümi). ANCOM'nıñ 245/2017 sayılı Qararı (31.03.2022 tarihli birleştirilgen metin, 139/2022 sayılı Qarar ile deñiştirilgen), 2026 senesi Ekim ayında közden keçirilgen ANCOM saifesine köre nizamnamelerniñ esasıdır.
- **Sual bankası:** qısmen teşkerilgen. Sayılı radiotexnika cevapları (150'den ziyade sual) bir skript ile qaytadan esaplandı ve yañlış cevap tapılmadı; qalğan sualler (kavramsal, nizamnameler, usullar, iş havfsizligi) ayrı-ayrı tasdıqlanmadı. Bazı cevaplar öğrenüv materialınıñ ifadesini aks ete ve eskirgen ola bilir (meselâ faza ötkizgiçleriniñ renkleri, 70 sm bantlarınıñ tam sınırları, jurnalnıñ saqlanuv müddeti). Yañlışlıq tapsañız, müellifke yazıñız (sual kodu onıñ üstündeki yarlıqta körüne).
- **Suallerniñ menşesi ve aqları:** radiotexnikanıñ I–III babları, müellifniñ sözlerine köre, ANCOM tarafından neşir etilgen "Mevzular listesi"nden alınğan; IV–IX babları cemaat menbalarından (SimEx projesi), olar içün müellif GNU GPL lisenziyasını qayd ete; qalğanı ANCOM Iași'ge ve radio amatörler cemaatine ait ögrenüv materiallerinden. Bu metinlerniñ yuridik statusı açıqlanmağan; şuña köre depo mündericege hiç bir lisenziya bildirmey (aşağıya baqıñız).
- Cevap variantları qarıştırılmay (resmiy materialdaki sıra saqlana), çünki bazı sualler "evelki cevaplarğa" işaret ete.
- İmtihan simulâsiyası didaktikdir: GEÇTİ/GEÇMEDİ neticesi aqiqiy imtihandaki neticeni aldınca aytmay.
- Telegrafiya qararnıñ imtihan qurulışında test degildir ve bu yerde talim etilmey.

## Yerli / oflayn çalıştırmaq

`index.html` dosyasını endiriñiz ve brauzerde açıñız; internetsiz tamamen çalışa.

## Alet ve 2.1.0 yañılıqları (2026-10-27)

- **Mündericeniñ aleti: ANCOM tarafından resmiy tasdiqlanmağan.** 723 sualdan ibaret bank ANCOM tarafından tasdiqlanmağan ya da maqullanmağan; bu endi ilovada da körüne (Ana saife ekranı). **Teşkerilgen suallerniñ faizi belgilenmegen ve da'va etilmey.** Müellifniñ destekleğen yegâne fakt: sayılı radiotexnika cevapları (723'ten 150'den ziyade) bir skript ile qaytadan esaplandı.
- Her sualde (talim ve imtihan) **"Yañlışlıqnı bildir" düymesi**: sual kodu ve ifadesi ile evelden toldurılğan, alexio@trom.tf adresine haber ile öz e-poçta müşterinizni aça. **İlova avtomatik olaraq hiç nesne yiberemey** (ağ yoq, CSP deñişmedi).
- **ANCOM baalav şeması**: vaqıtlı imtihan simulâsiyası evelden bar edi. Şema (sualler / her test içün asgariy) 2026-10-27 tarihinde ANCOM'nıñ 245/2017 sayılı Qararınıñ 14-nci maddesi ile, legeaz.net'te çoğaltılğan şekilde M.Of. 261/2017 aslî metni ile tenkeştirildi — qıymetler tüşe. Qarar imtihan müddetini belgilemey; soñraki deñişiklikler (139/2022 sayılı Qarar) ve birleştirilgen metin **teşkerilmedi** -> ancom.ro'da "teşkerilmeli". Qayd İmtihan ekranında körüne.
- Yañı metinler 8 tilde bar; fr/it/es/pt/hu/de tercimeleri avtomatikdir ve ana tilli olğanlar tarafından teşkerilmegen.

## Tarih / Deñişiklikler jurnalı

### 2.2.0 — 2026-10-27 (evelki: 2.1.0)

- Yañı `tests/barem.test.mjs` testi (brauzersiz): simulâsiyanıñ baalav şeması (`EXAM_STRUCTURE`) ANCOM'nıñ 245/2017 sayılı Qararınıñ 14-nci maddesiniñ aslî metni (M.Of. 261/2017) ile aynı qala. Hareket deñişmey.
- **Ele de yapılmadı**: bankanıñ resmiy tasdıqlanuvı (ANCOM kerek); şemanıñ amel etken birleştirilgen metin / 139/2022 sayılı Qarar ile tasdıqlanuvı (çalışma muhitinden irişilgen teşkerilgen menba yoq — ancaq legeaz.net'teki aslî metin); resmiy imtihan müddeti (qararda belgilenmegen); teşkerilgen suallerniñ faizi **ölçülmegen** qala.

### 2.1.0 — 2026-10-27 (evelki: 2.0.0)

- "Yañlışlıqnı bildir" düymesi (mailto), "sual bankası ANCOM tarafından resmiy tasdiqlanmağan" ihtarı ve baalav şeması haqqında qayd (14-nci made, 245/2017 sayılı Qarar); teşkerilgen suallerniñ faizi da'va etilmey.

### 1.3.9 — 2026-10-23

- Tüzetüv: bahar yaz vaqıtı deñişkeninden soñraki ilk saatta ögrengende ardışıq ögrenüv künleri sayısı 1'ge sıfırlana edi (dünki kün "şimdi − 24 saat" olaraq esaplana edi); endi evelki takvim kününi qullana. Yañı regressiya testi.

### 1.3.8 — 2026-10-23

- Diyaloglar: yerli `alert`/`confirm`/`prompt` qutuları aynı hareketli, erişilir, tercime etilgen `FFF.dialog` diyaloglarına (klaviatura, fokus tuzağı, Escape) deñiştirildi (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: tuşuv maqsatları ve asgariy metin ölçüsi. Tuşuv maqsatları/metin ilovada tüzetildi.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: 600 000 tekrarlı PBKDF2, clickjacking'ge qarşı qorçalav.
### 1.3.4 — 2026-10-22
- Oflayn: aqiqiy service worker ve işaretçikli web ilova manifesti qoşuldı (qurulmaq mümkün; trenajör birinci ziyaretten soñ bağlantısız açıla). Eski satır içi data: manifesti çıqarıldı.
- İlerleyiş idhalındaki toqtatıcı `alert()` haberleri ve profil qoşmaq içün brauzerniñ `prompt()`i modal olmağan bildiriv ve ilova içi diyalog ile deñiştirildi (8 tilniñ barısına tercime etildi).

### 1.3.3 — 2026-10-22
- Gizli "0 doğrudan 0" ve "Bütün qısımlarnı keçtiñiz" şablonları endi til lüğatinde (8 til).

### 1.3.2 — 2026-10-22
- Tercime tüzetüvi: devam ettirüv başlığı, talim ve közden keçirüv alt yarlıqları ve imtihandaki "yañlışlarnı közden keçir" düymesi endi diger tillerde Romen metnini köstermey.

- 1.3.1 — 2026-10-19: bütün sual bankası (723 sual) içün 7 tilde tercime yardımı, resmiy Romen metniniñ altında körüne; kategoriyalar, mevzular ve 19 formula ipucı da tercime etildi.
- 1.2.0 — 2026-10-19: talimde cevaptan soñ, sualniñ mevzusını qapsağan bölümge (723 sualdan ~136) "ETER'de oqu" bağlantısı (yañı sekme); fonetik malümatta Elifbelerge bağlantı. Ancaq bağlantılar, ağ soravları yoq.
- 1.1.0 — 2026-10-14: imtihan simulâsiyasında ihtiyariy taymer (avtomatik qapanuv ve qalğan suallerniñ yañlış sayılmasi ile); soñki 5 imtihannıñ tarihı; fff-kit kiti (Şeffaflıq + rezerv kopiya). Sual bankası deñişmedi.

- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihı ilovada körüne
- Talimde cevaptan soñ köstergen formulalar endi 216 sayılı radiotexnika sualinden 100'ünü qapsay (29'dan): ardışıq ve paralel qarşılıqlar, ardışıq qarşılıqlı lâmpa, ferrit toroidta induktivlik (AL), NBFM'niñ bant kenişligi ve modulâsiya indeksi, yük üstündeki quvet, dBd qazanç nisbeti, SI ögeleri ve frekans–devir. Her grup uyğun kelgen bütün suallerniñ doğru cevabına qarşı skript ile sayılı teşkerildi (56 esaplanabilir sual, 0 uyğunsızlıq).
- Talimde her cevaptan soñ endi doğru cevap, sualniñ mevzusı ve, bar ise, faydalı formula körüne (ancaq "Doğru." degil). 723 sualniñ barısı içün ayrı añlatmalar bankada daa yoq.
- Sual bankasında qıdıruv qoşuldı (Malümat); ilovanıñ serlevası endi `<h1>`, ve Malümat ekranı doğru serleva iyerarxiyasını qullana; baqma stili (naviqatsiya çubuğısız); CSP: `script-src` SHA-256 haşı ile, `'unsafe-inline'` olmadan.
- İnterfeysteki ve bankadaki sedilli diakritik işaretler (ş, ţ) doğru vergüllü şekil (ș, ț) ile deñiştirildi.
- Mobildeki naviqatsiya çubuğı endi temağa ayaqlana (daima qaranğı edi, açıq temada kontrast yetersiz edi).
- Erişilebilirlik içün semantik qurulış (`header`, `main`, `nav`); axe-core: 1280 ve 360 px'te 0 bozuv.
- Nizamnameler 11.10.2026 tarihinde müstaqil olaraq qaytadan teşkerilmedi; "Sınırlar ve ihtarlar"daki metin ANCOM'ğa işaret ile 2026 Ekim metnidir.

## Lisenziya

Lisenziya daa bildirilmegen. Suallerniñ menşesi sebebinden (GNU GPL altında qayd etilgen cemaat materialları dahil), mündericeniñ lisenziyasını saylav aqlarnıñ açıqlanuvına bağlı.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf

## Hulâsa

INDICATIV — ANCOM amatör radio imtihanı içün bir dosyalı, oflayn, resmiy olmağan trenajördir (Romen tilinde): 723 çoq variantlı sual, SM-2 aralıqlı tekrarlama ve ANCOM'nıñ 245/2017 sayılı Qararındaki qurulışnı taqip etken imtihan simulâsiyası. İlerleyiş ancaq brauzerniñ `localStorage`ında saqlana; ilova hiç bir ağ soravı yapmay (qatı CSP). ANCOM'nıñ resmiy materialı degildir; sual metinleriniñ lisenziyalanuvı çezilmegen, şuña köre lisenziya daa bildirilmegen.
