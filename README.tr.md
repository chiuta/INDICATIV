# INDICATIV — ANCOM amatör telsiz sınavı için çalışma aracı

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı (uygulama); içerik ANCOM tarafından resmî olarak doğrulanmamıştır · **Çevrimdışı:** tam (ağ isteği yok; mailto/ETER bağlantıları yalnızca tıklandığında açılır)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

ANCOM amatör telsiz (radioamator) sınavı için çevrimdışı, gayriresmî bir çalışma aracı: aralıklı tekrar ve sınav simülasyonu, tek bir HTML dosyasında. [ETER](https://chiuta.github.io/ETER/) için tamamlayıcıdır.

**Canlı uygulama:** https://chiuta.github.io/INDICATIV/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

INDICATIV, Romanya'daki geleceğin telsiz amatörleri için kişisel bir çalışma projesidir. Dört cevap seçenekli 723 soruluk bir soru bankası içerir; sorular sınavın testlerine göre dağıtılmıştır: radyo tekniği (469), mevzuat (122), işletme prosedürleri (67) ve iş güvenliği (65). Uygulama, yanlış yaptıklarınızı yerel olarak hatırlar ve bu soruları size daha sık gösterir.

**Uygulama resmî bir ANCOM materyali değildir**, ANCOM tarafından hazırlanmamıştır veya onaylanmamıştır ve hukuki bir değeri yoktur. Gerçek sınav farklı olabilir (sorular, yapı, güncellenmiş mevzuat).

## Özellikler

Kodda ve tarayıcıda doğrulanmıştır:
- Aralıklı tekrarla (SM-2 türü algoritma) alıştırma: zamanı gelen ve yeni sorular önce görünür; yanlış yaptıklarınız birkaç karttan sonra aynı turda geri gelir. Tur boyutu: 10, 20 veya 30 soru.
- Hedef sınıfın seçimi (IV, III, I/II); uygulama ilgili testleri gösterir (IV. sınıfta radyo tekniği testi yoktur; III. sınıfta radyo tekniği yalnızca A ve B düzeyindeki soruları kullanır).
- ANCOM'un 245/2017 sayılı Kararı'ndaki testlerin yapısına uygun sınav simülasyonu (test başına soru sayısı ve asgari eşik); süreç boyunca geri bildirim yoktur, sonuç GEÇTİ/KALDI (ADMIS/RESPINS) olarak verilir ve hatalar gözden geçirilir.
- "Yalnızca hataları gözden geçir", "Hızlı tekrar" (mevzuat + prosedürler), "Son sprint", yarıda kalan turun sürdürülmesi.
- Test başına ilerleme göstergesi, ardışık çalışma günü sayısı ve son 14 günün grafiği.
- Başvuru: fonetik alfabe (tarayıcı destekliyorsa sesli okumayla), Q kodları, kısaltmalar, RST raporu, tehlike işaretleri, acil durum frekansları (gösterge niteliğinde, güncelliği doğrulanmamıştır).
- Ayrı yerel profiller, otomatik/açık/koyu tema, ilerleme özeti, ilerlemeyi dışa/içe aktarma (JSON), sıfırlama.
- "Soru bankasında ara" (Başvuru ekranında): soru metninde ve seçeneklerde, aksanlı harfleri yok sayarak arar ve doğru cevabı gösterir; sonuçlar 30 ile sınırlıdır, çok kısa veya sonuçsuz aramalar için iletiler gösterilir.
- Sınavda klavye kısayolları: 1–4 seçeneği seçer, Enter/Boşluk devam eder.

## Yenilikler (v2.0.0, 26 Ekim 2026)

- **Uyarlanabilir sınav simülatörü**: deneme sınavı, seçilen sınıfın gerçek yapısını (bölümler, soru sayısı, asgari değerler) korur; *Uyarlanabilir* modda (varsayılan) aralıklı tekrar kartlarını (görülmemiş, kaçırılmış, zamanı geçmiş) kullanarak çoğunlukla en az bildiğiniz soruları çeker. *Rastgele* modu gerçek sınav gibi kalır.
- **Geçme tahmini**: sınav ekranında, rastgele sorulu bir sınavda tüm bölümleri geçme olasılığının bölüm başına kaba bir tahmini; gördüğünüz soru bankası oranı ve en zayıf kategorilerle birlikte. Geçmişinizden çıkarılan basitleştirilmiş bir modeldir (SM-2 kartından hatırlama olasılığı, zamanı geçmiş kartlar için azalan, ardından bölüm başına binom kuyruğu); **resmî bir öngörü değildir**, ve soru bankası gayriresmî ve kısmen doğrulanmış olarak kalır.
- Sonuçlar ve geçmiş, modu ve sınavdan önce yapılan tahmini saklar.

## Yenilikler (v1.1.0, 14 Ekim 2026)

**Not:** sınav modu zaten vardı (testlerin yapısına uygun, süreç boyunca geri bildirimsiz, GEÇTİ/KALDI sonuçlu ve hataların gözden geçirildiği bir sınav simülasyonu). Tekrarlanmadı; eksik olanları ekledim:

### Sınav simülasyonunda isteğe bağlı zamanlayıcı
"Sınav simülasyonu" ekranında bir süre sınırı seçersiniz: **Yok** (varsayılan), 30, 60 veya 90 dakika. **Sınavın resmî süresi bu uygulamada belirlenmemiştir** (resmî bir kaynaktan doğrulamadım), bu yüzden değeri siz seçersiniz. Zamanlayıcı (`role="timer"`) soru çubuğunda görünür, son 5 dakikada kırmızıya döner, ekran okuyucular için 10, 5 ve 1 dakikada duyuru yapar ve bir bitiş zamanına (`Date.now`) dayanır; bu nedenle sekme arka plandayken donmaz. Süre dolduğunda sınav otomatik olarak biter: **cevaplanmamış sorular yanlış sayılır** ve karar bunu belirtir. Sınavdan vazgeçmek zamanlayıcıyı durdurur. Seçim yerel profilde saklanır (`settings.examMinutes`).

### Sınav simülasyonlarının geçmişi
"Sınav simülasyonu" ekranı son 5 sınavı gösterir (tarih, sınıf, GEÇTİ/KALDI, duruma göre "süre doldu"). Veriler profilde zaten vardı (`examLog`); artık görünür. İlerlemenin dışa/içe aktarılması bunları korur.

### Şeffaflık ve yedekleme (fff-kit)

Görüntülenen sürüme (`v 1.1.0 · 2026-10-14`) bir tıklama (veya Enter) "Şeffaflık" penceresini açar: bildirilen ağ sunucuları (0 harici istek), boyutlarıyla yerel depolama anahtarları, kullanılan API'ler, dosyanın boyutu ve SHA-256 değeri (indirilmiş bir dosya için doğrulayıcıyla birlikte) ve uygulama verilerinin bir `.fff.json` dosyasına **yedeklenmesi** (isteğe bağlı olarak bir parolayla şifrelenir, AES-GCM 256 / PBKDF2; parola kurtarılamaz), onayla içe aktarma ve uygulama verilerinin silinmesi. Kit (`fff-kit`, modüller: core, label, bundle) `index.html` içine yapıştırılmıştır, ağ isteği yapmaz ve mevcut verileri değiştirmez; o olmadan da uygulama aynı şekilde çalışır. Kitin yedeği, INDICATIV profillerinin `localStorage` anahtarlarını (ilerleme, ayarlar, geçmiş) kapsar; uygulamanın kendi dışa aktarması ("Ayarlar" → ilerlemeyi dışa aktar) kullanılabilir kalır. Kitin metinleri 8 dildedir (ro, en, fr, it, es, pt, hu, de); **fr/it/es/pt/hu/de çevirileri otomatiktir ve anadili konuşanlarca doğrulanmamıştır**. Uygulamanın arayüzü kendisi Romence kalır.

## Kullanım kılavuzu

1. Sayfayı açın ve karşılama iletisini okuyun.
2. "Ana sayfa" ekranında hedef sınıfı seçin (IV, III veya I/II).
3. "Şimdi çalış"a basın veya "Çalışma"dan bir test seçin.
4. Soruları cevaplayın; her cevaptan sonra "Devam"a basın.
5. "Sınav"dan seçilen sınıf için tam bir simülasyon başlatırsınız.
6. "Ayarlar"da ilerlemeyi yedek olarak dışa aktarırsınız (JSON dosyası) ve daha sonra içe aktarabilirsiniz.

## Gizlilik ve ağ

- **Depolama:** ilerleme (tekrarlar, istatistikler, ayarlar, profiller) tarayıcının `localStorage` alanına, yalnızca cihazınıza kaydedilir ve hata yönetimi vardır (depolama engellenirse uygulama kaydetmeden çalışır). Çerez, `sessionStorage` veya IndexedDB kullanmaz.
- **Ağ:** uygulama hiçbir ağ çağrısı yapmaz (`fetch` yok, harici kaynak yok, harici sunucu yok). Sayfada kısıtlayıcı bir CSP politikası vardır (`default-src 'none'`). Tek bağlantı, yazara giden bir `mailto:` bağlantısıdır ve yalnızca ona basarsanız açılır.
- **İzinler:** hiçbir izin istemez (mikrofon, konum veya kamera yok). Fonetik alfabenin sesli okunması tarayıcının/sistemin konuşma sentezini kullanır; bazı tarayıcılarda sesler, uygulamanın denetimi dışında, tarayıcının sağlayıcısı tarafından çevrimiçi olarak sağlanabilir.
- İlerlemenin dışa aktarımı yerel olarak indirilen bir dosyadır; içe aktarma, sizin seçtiğiniz bir dosyayı okur ve kullanmadan önce doğrular.

## Sınırlar ve uyarılar

- **Soruların çevirileri (v1.3.1):** 723 sorunun tamamı (soru metni ve 4 seçenek) ayrıca en, fr, it, es, pt, de, hu dillerinde de mevcuttur ve resmî Romence metnin altında gösterilir (Ayarlar'da açma/kapama düğmesi; arama bunları da kapsar). Romence metin resmî sınav metni olarak kalır; çeviriler bir **çalışma yardımcısıdır**, otomatiktir, anadili konuşanlarca doğrulanmamıştır ve uygulamada gayriresmî olarak işaretlenmiştir. Mevzuat içeriği (ANCOM 245/2017 sayılı Kararı, prosedürler) ve iş güvenliği / ilk yardım soruları (ör. elektrik çarpması) eklenmiş öneri olmaksızın sadık çevirilerdir ve **uzman veya hukuki inceleme gerektirir**.
- **Gayriresmî:** ANCOM materyali değildir; yürürlükteki resmî metinler ANCOM'da bulunur (ancom.ro, Radyo amatörleri bölümü). ANCOM'un 245/2017 sayılı Kararı (31.03.2022 tarihli konsolide metin, 139/2022 sayılı Kararla değiştirilmiş), Ekim 2026'da incelenen ANCOM sayfasına göre mevzuatın temelidir.
- **Soru bankası:** kısmen doğrulanmıştır. Sayısal radyo tekniği cevapları (150'den fazla soru) bir betikle yeniden hesaplanmış ve yanlış cevap bulunmamıştır; kalan sorular (kavramsal, mevzuat, prosedürler, iş güvenliği) tek tek doğrulanmamıştır. Bazı cevaplar çalışma materyalinin ifadesini yansıtır ve güncelliğini yitirmiş olabilir (örneğin faz iletkenlerinin renkleri, tam 70 cm bantları, günlüğün saklanma süresi). Bir hata bulursanız yazara yazın (soru kodu, üstündeki etikette görünür).
- **Soruların kaynağı ve hakları:** radyo tekniğinin I–III. bölümleri, yazara göre ANCOM tarafından yayımlanan "Konu listesi"nden gelir; IV–IX. bölümler topluluk kaynaklarından (SimEx projesi) gelir ve yazar bunlar için GNU GPL lisansını belirtir; geri kalanı ANCOM Iași'ye ve radyo amatörü topluluğuna atfedilen çalışma materyallerinden gelir. Bu metinlerin hukuki statüsü açıklığa kavuşturulmamıştır; bu nedenle depo içerik için herhangi bir lisans bildirmez (aşağıya bakın).
- Cevap seçenekleri karıştırılmaz (resmî materyaldeki sıra korunur), çünkü bazı sorular "önceki cevaplara" atıf yapar.
- Sınav simülasyonu didaktiktir: GEÇTİ/KALDI sonucu gerçek sınavdaki sonucu öngörmez.
- Telgraf çekme, kararın sınav yapısında bir test değildir ve burada çalışılmaz.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve tarayıcıda açın; internet olmadan tamamen çalışır.

## Durum ve 2.1.0 yenilikleri (2026-10-27)

- **İçerik durumu: ANCOM tarafından resmî olarak doğrulanmamıştır.** 723 soruluk banka ANCOM tarafından doğrulanmamış veya onaylanmamıştır; bu artık uygulamada da gösterilir (Ana sayfa ekranı). **Doğrulanmış soruların yüzdesi belirlenmemiştir ve iddia edilmez.** Yazarın savunduğu tek olgu: sayısal radyo tekniği cevapları (723'ün 150'den fazlası) bir betikle yeniden hesaplanmıştır.
- Her soruda (alıştırma ve sınav) **"Hata bildir" düğmesi**: soru koduyla ve soru metniyle önceden doldurulmuş, alexio@trom.tf adresine bir ileti içeren kendi e-posta istemcinizi açar. **Uygulama otomatik olarak hiçbir şey göndermez** (ağ yok, CSP değişmedi).
- **ANCOM puanlama şeması**: süreli sınav simülasyonu zaten vardı. Şema (sorular / test başına asgari değer), 2026-10-27 tarihinde ANCOM'un 245/2017 sayılı Kararı'nın 14. maddesiyle, legeaz.net'te yeniden üretildiği biçimiyle M.Of. 261/2017'nin özgün metniyle karşılaştırıldı — değerler örtüşüyor. Karar bir sınav süresi belirlemez; sonraki değişiklikler (139/2022 sayılı Karar) ve konsolide metin **denetlenmemiştir** -> ancom.ro'da "doğrulanacak". Not, Sınav ekranında görünür.
- Yeni metinler 8 dilde mevcuttur; fr/it/es/pt/hu/de çevirileri otomatiktir ve anadili konuşanlarca denetlenmemiştir.

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27 (önceki: 2.1.0)

- Yeni test `tests/barem.test.mjs` (tarayıcısız): simülasyonun puanlama şeması (`EXAM_STRUCTURE`), ANCOM'un 245/2017 sayılı Kararı'nın 14. maddesinin özgün metnine (M.Of. 261/2017) eşit kalır. Davranış değişikliği yok.
- **Hâlâ uygulanmadı**: bankanın resmî doğrulaması (ANCOM gerekir); şemanın yürürlükteki konsolide metne / 139/2022 sayılı Karara karşı doğrulanması (çalışma ortamından erişilebilen doğrulanmış kaynak yok — yalnızca legeaz.net'teki özgün metin); resmî sınav süresi (kararda belirlenmemiştir); doğrulanmış soruların yüzdesi **ölçülmemiş** kalır.

### 2.1.0 — 2026-10-27 (önceki: 2.0.0)

- "Hata bildir" düğmesi (mailto), "soru bankası ANCOM tarafından resmî olarak doğrulanmamıştır" uyarısı ve puanlama şemasına ilişkin bir not (14. madde, 245/2017 sayılı Karar); doğrulanmış soruların yüzdesi iddia edilmez.

### 1.3.9 — 2026-10-23

- Düzeltme: ilkbahar yaz saati değişiminden sonraki ilk saatte çalıştığınızda ardışık çalışma günü sayısı 1'e sıfırlanıyordu (dün "şimdi − 24 sa" olarak hesaplanıyordu); artık bir önceki takvim gününü kullanır. Yeni gerileme testi.

### 1.3.8 — 2026-10-23

- İletişim kutuları: yerel `alert`/`confirm`/`prompt` kutuları, aynı davranışa sahip erişilebilir, çevrilmiş `FFF.dialog` iletişim kutularıyla (klavye, odak tuzağı, Escape) değiştirildi (fff-kit 1.2.0).

### 1.3.6 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Dokunma hedefleri/metin uygulamada düzeltildi.

### 1.3.5 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama hırsızlığı (clickjacking) koruması.
### 1.3.4 — 2026-10-22
- Çevrimdışı: gerçek bir service worker ve simgeli bir web uygulaması manifestosu eklendi (yüklenebilir; çalışma aracı ilk ziyaretten sonra bağlantısız açılır). Eski satır içi data: manifestosu kaldırıldı.
- İlerleme içe aktarımındaki engelleyici `alert()` iletileri ve profil eklemek için tarayıcının `prompt()` kutusu, modal olmayan bir bildirim ve uygulama içi bir iletişim kutusuyla değiştirildi (8 dilin tümüne çevrildi).

### 1.3.3 — 2026-10-22
- Gizli "0 doğru / 0" ve "Tüm bölümleri geçtiniz" şablonları artık dil sözlüğündedir (8 dil).

### 1.3.2 — 2026-10-22
- Çeviri düzeltmesi: sürdürme başlığı, alıştırma ve gözden geçirme alt etiketleri ve sınavdaki "hataları gözden geçir" düğmesi artık diğer dillerde Romence metin göstermez.

- 1.3.1 — 2026-10-19: tüm soru bankası (723 soru) için 7 dilde çeviri yardımı, resmî Romence metnin altında gösterilir; kategoriler, konular ve 19 formül ipucu da çevrildi.
- 1.2.0 — 2026-10-19: alıştırmada bir cevaptan sonra, sorunun konusunu kapsayan bölüme (723 sorunun yaklaşık 136'sı) "ETER'de oku" bağlantısı (yeni sekme); fonetik başvuruda Alfabeler'e bir bağlantı. Yalnızca bağlantılar, ağ isteği yok.
- 1.1.0 — 2026-10-14: sınav simülasyonunda isteğe bağlı zamanlayıcı (otomatik kapanma ve kalan soruların yanlış sayılmasıyla); son 5 sınavın geçmişi; fff-kit kiti (Şeffaflık + yedekleme). Soru bankası değişmedi.

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- Alıştırmada bir cevaptan sonra gösterilen formüller artık 216 sayısal radyo tekniği sorusunun 100'ünü kapsıyor (29'dan): seri ve paralel dirençler, seri dirençli lamba, ferrit toroid üzerinde endüktans (AL), NBFM'nin bant genişliği ve modülasyon indeksi, yük üzerindeki güç, dBd kazanç oranı, SI önekleri ve frekans–periyot. Her aile, eşleşen tüm soruların doğru cevabına karşı bir betikle sayısal olarak denetlendi (56 hesaplanabilir soru, 0 uyuşmazlık).
- Alıştırmada her cevaptan sonra artık doğru cevap, sorunun konusu ve varsa yararlı formül gösteriliyor (yalnızca "Doğru." değil). 723 sorunun tamamı için tek tek açıklamalar bankada henüz yok.
- Soru bankasında arama eklendi (Başvuru); uygulama başlığı artık `<h1>`, ve Başvuru ekranı doğru bir başlık hiyerarşisi kullanıyor; yazdırma stili (gezinme çubuğu olmadan); CSP: `script-src` SHA-256 özetiyle, `'unsafe-inline'` olmadan.
- Arayüzdeki ve bankadaki sedilli harfler (ş, ţ) doğru virgüllü biçimle (ș, ț) değiştirildi.
- Mobildeki gezinme çubuğu artık temayı izliyor (her zaman koyuydu, açık temada yetersiz kontrast vardı).
- Erişilebilirlik için anlamsal yapı (`header`, `main`, `nav`); axe-core: 1280 ve 360 px'te 0 ihlal.
- Mevzuat 11.10.2026'da bağımsız olarak yeniden denetlenemedi; "Sınırlar ve uyarılar" içindeki metin, ANCOM'a atıfla Ekim 2026'daki metin olarak kalır.

## Lisans

Lisans henüz bildirilmemiştir. Soruların kaynağı nedeniyle (GNU GPL altında belirtilen topluluk materyalleri dahil), içerik için bir lisans seçmek hakların açıklığa kavuşturulmasına bağlıdır.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

INDICATIV, ANCOM amatör telsiz sınavı için tek dosyalı, çevrimdışı, gayriresmî bir çalışma aracıdır (Romence): 723 çoktan seçmeli soru, SM-2 aralıklı tekrar ve ANCOM'un 245/2017 sayılı Kararı'ndaki yapıyı izleyen bir sınav simülasyonu. İlerleme yalnızca tarayıcının `localStorage` alanında saklanır; uygulama hiçbir ağ isteği yapmaz (sıkı CSP). Resmî bir ANCOM materyali değildir; soru metinlerinin lisanslanması çözülmemiştir, bu yüzden henüz bir lisans bildirilmemiştir.
