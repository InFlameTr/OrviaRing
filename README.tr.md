[![Orvia Ring](docs/img/banner-tr.png)](https://inflametr.github.io/OrviaRing/tr.html)

<p align="center">
  <strong><a href="https://inflametr.github.io/OrviaRing/tr.html">Etkileşimli demo</a></strong> &nbsp; · &nbsp;
  <a href="README.md">English</a> &nbsp; · &nbsp;
  <a href="PRIVACY.md">Gizlilik ve izinler</a> &nbsp; · &nbsp;
  <a href="https://github.com/InFlameTr/OrviaRing/issues/new/choose">Geri bildirim</a>
</p>

# Orvia Ring

**Mac ve Windows için kısayol halkası**

Mac’te Option + Space, Windows’ta Ctrl + Alt + Space tuşlarını basılı tut. İmleci bir kısayola yönelt ve Space’i bırak. Tıklayarak seçmek için kısa bas. Escape ile iptal et.

[Mac kullanım kılavuzu](#install) · [Dokuz tasarım](#looks) · [Sorun giderme](#help)

## macOS · İndir

| Platform | Gereksinimler | Durum |
| --- | --- | --- |
| macOS | Apple Silicon · macOS 14+ | **[Beta 2’yi indir](https://github.com/InFlameTr/OrviaRing/releases/download/v1.9.1-beta.2/OrviaRing-1.9.1-Beta2-37-arm64.dmg)** · 2,87 MB |

[1.9.1 Beta 2 (37) · Sürüm notları](https://github.com/InFlameTr/OrviaRing/releases/tag/v1.9.1-beta.2) · [SHA-256](https://github.com/InFlameTr/OrviaRing/releases/download/v1.9.1-beta.2/OrviaRing-1.9.1-Beta2-37-arm64.dmg.sha256)

> [!IMPORTANT]
> Orvia Ring hâlâ geliştiriliyor. Bu beta ad hoc imzalıdır. Apple geliştirici kimliğini doğrulamadı ve uygulamaya noter onayı vermedi. Bu nedenle macOS ilk açılışı engelleyebilir. [İlk açılış yardımı](#launch)

## Windows · 2.0 Developer Preview 5

Windows 10 22H2 / Windows 11 · [Sürüm notları](https://github.com/InFlameTr/OrviaRing/releases/tag/windows-v2.0-preview.5)

> İmzasız geliştirici önizlemesi. Gerçek Windows cihazında henüz doğrulanmadı. Windows korumalarını açık tut.

| Windows | İşlemci | Windows için indir |
| --- | --- | --- |
| Windows x64 | Intel veya AMD | **[x64 indir · ZIP](https://github.com/InFlameTr/OrviaRing/releases/download/windows-v2.0-preview.5/OrviaRing-Windows-2.0-Preview5-x64.zip)** · 1,36 MB · [SHA-256](https://github.com/InFlameTr/OrviaRing/releases/download/windows-v2.0-preview.5/OrviaRing-Windows-2.0-Preview5-x64.zip.sha256) |
| Windows ARM64 | Windows on Arm | **[ARM64 indir · ZIP](https://github.com/InFlameTr/OrviaRing/releases/download/windows-v2.0-preview.5/OrviaRing-Windows-2.0-Preview5-ARM64.zip)** · 1,21 MB · [SHA-256](https://github.com/InFlameTr/OrviaRing/releases/download/windows-v2.0-preview.5/OrviaRing-Windows-2.0-Preview5-ARM64.zip.sha256) |

ZIP’i çıkar ve `Check.cmd` dosyasını çalıştır. İki test de geçerse `OrviaRing.exe` dosyasını aç. Halkayı açmak için Ctrl + Alt + Space tuşlarına bas.

## Mac kullanım kılavuzu

**İlk kez kullanıyorsan** Ayarlar → Hızlı Kurulum → İşlem çalıştırmadan dene’yi aç. Ortadan bir simgeye doğru sürükle. İstediğin yuvayı seçebildiğinde gerçek halkada dene.

[Kurulum](#install) · [Kontroller](#controls) · [Kısayollar](#slots) · [Alt halkalar](#groups) · [Çalışma alanları](#spaces) · [Profiller](#profiles) · [Tasarım galerisi](#looks) · [Animasyonlar](#motion) · [Yedekleme](#backup) · [Sorun giderme](#help)

<a id="install"></a>
### 1. Kurulum ve güncelleme

1. Apple Silicon ve macOS 14 veya üzeri gerekir. Intel Mac desteklenmiyor. Önceki sürümü kullanıyorsan **Yedekleme → Ayarları dışa aktar** ile dosyanı sakla. Eski kopyayı menü çubuğundan kapat.
2. Yukarıdaki Mac bağlantısından DMG’yi indir. İstersen Terminal’de `shasum -a 256` yazıp bir boşluk bırak, dosyayı pencereye sürükle ve Return’e bas. Sonuç, indirme bağlantısının yanındaki SHA-256 dosyasıyla aynı olmalı.
3. DMG’yi aç. Orvia Ring’i Uygulamalar’a sürükle, disk görüntüsünü çıkar ve Uygulamalar’daki kopyayı aç. İki kopya aynı anda açık olursa kısayol çakışabilir.
4. Menü çubuğundaki halka simgesinden **Halkayı aç**, **Ayarlar** veya **Çık** komutunu seç. Hakkında ekranında 1.9.1 Beta 2 yazdığını kontrol et. [İlk açılış engellendiyse](#launch) uyarı metnine göre ilerle.

**Basit** görünümde Hızlı Kurulum, Kısayollar, Denetimler, Görünüm, Yedekleme ve Hakkında bulunur. **Gelişmiş** görünüm Profiller, Çalışma Alanları, özel simgeler, ayrıntılı görünüm ve başlangıç ayarlarını açar. Geçiş düzenini değiştirmez. Arama iki modda da Türkçe ve İngilizce çalışır. Örneğin `fare`, `renk`, `glide` veya bir uygulama adı yaz. Bir işlem sonucunu açtıktan sonra doğru yuvayı kontrol et ve **Bu yuvaya ata** düğmesini kullan.

<a id="controls"></a>
### 2. Halkayı açma ve seçim

| İstediğin | Yapacağın |
| --- | --- |
| Hızlı seçim | Option + Boşluk’u basılı tut, imleci hedefe yönelt ve Boşluk’u bırak. |
| Tıklama modu | Kısa basıp bırak, ardından simgeyi tıkla. Ekran kenarında halka içeri kaydırıldığında tıklama modu açılabilir. |
| İptal | Esc’ye bas. Basılı seçimde imleci merkeze geri getirip bırakabilirsin. |
| Sağ Option | Yeni kurulumlarda açıktır. İzin verildiyse sağdaki ⌥ tuşunu tek başına kullan. Sol Option tek başına halkayı açmaz. Önceki tercihler korunur. |
| Başka tuş | Denetimler → Menüyü aç listesinden seç veya Kısayol kaydet ile ⌃, ⌥ ya da ⌘ içeren bir kombinasyon gir. Esc kaydı iptal eder. |
| Fare | Hızlı Kurulum → Fare tuşu ile Orta, Yan 1 veya Yan 2’yi seç. Kapatmak için Kapalı’yı seç. |

**Yan düğme çalışmıyorsa** Fare tuşunu algıla’ya bas. İmleç Ayarlar üzerindeyken sekiz saniye içinde düğmeye basıp bırak. Algılanan tuşu kontrol edip **Ata**’yı seç. Atama tuşun normal işlevini değiştirir. Sol ve sağ tıklama korunur. Fare yazılımı düğmeyi Geri, İleri veya klavye komutuna dönüştürüyorsa Orvia fiziksel düğmeyi göremeyebilir. Fare yazılımındaki atamayı kontrol et.

**Hassasiyet** için Gelişmiş → Denetimler’i aç. Kesikli daire basılı seçim mesafesidir (5–100 pt, başlangıç 28). Daha az hareket için 14 pt dene. Merkez boşluğu tıklama sınırını belirler (%16–52). Çap halkayı büyütür veya küçültür. Deneme alanı işlem çalıştırmaz.

<a id="slots"></a>
### 3. Kısayol ekleme ve işlem kataloğu

**Örnek** Kısayollar → boş yuva → İşlem → Web sitesi. Ad alanına “Belgeler”, URL’ye tam bir HTTPS adresi yaz. Halkayı açıp o yönde seçim yap. Uygulama veya dosya için **Seç** düğmesini kullan.

- **+ / −** ile 4–12 yuva seç. Küçültmek sondaki yuvaları gizler. Sayıyı artırınca içerikleri geri gelir. Bir yuvayı seçmek için simgeye tıkla. Kısayollar önizlemesinde iki yuva arasında sürüklemek yerlerini değiştirir. Oklarla da sıralayabilirsin. Görünüm önizlemesinde sürüklemek yalnızca efekti gösterir.
- Bir atamayı kaldırmak için İşlem → Boş’u seç. Dolu bir grubun değiştirilmesi gizli alt yuvaları da kaldırabilir. Onay ekranını dikkatle oku.

| İşlem grubu | Ne yapar? |
| --- | --- |
| Aç | Uygulama başlatır, web sitesi açar veya dosya/klasörü varsayılan uygulamasına gönderir. Uygulama bulunamazsa kullanılacak alternatif URL’yi Gelişmiş modda belirleyebilirsin. |
| Ekran yakalama | Ekran görüntüsü alır, seçili alanı yakalar, ekranı panoya kopyalar veya macOS görüntü ve kayıt araçlarını açar. |
| Ses | Sesi artırır, azaltır veya sessiz durumu değiştirir. |
| Klavye | Kopyala, Yapıştır, Geri al veya kaydettiğin tuş birleşimini etkin uygulamaya gönderir. Halkayı açan tuş birleşimini işlem olarak kullanma. |
| Pencereler | Sol/sağ yarı, dört köşe, üçte bir ve üçte iki düzenleri, ortalama, büyütme, küçültme, sonraki ekran, önceki konuma dönme ve masaüstünü gösterme seçeneklerini içerir. |
| Sistem | Sistem Ayarları’nı veya Çöp Sepeti’ni açar, ekranı kilitler. |
| Alt halka ve çalışma alanı | Alt halkada gruptan tek hedef seçersin. Çalışma alanı birden fazla hedefi tek seçimle çalıştırır. |

**Pencere yönetimi:** Ortala boyutu korur. Sonraki ekran pencereyi kullanılabilir alana sığdırır. Önceki konuma dön, oturumda son taşınan 16 pencere için pencere başına bir adım saklar. Küçültme geri dönüş noktası oluşturmaz. Tam ekran ve uygulamaların minimum boyutları yerleşimi sınırlayabilir.

**Özel simgeler:** Gelişmiş → Kısayollar’dan yuvayı seç. Bir sembol veya en fazla 2 MB PNG/SVG kullan. HTTPS hedefinde Site simgesi al, ilgili siteye bir istek gönderir. Otomatik ton sembol kontrastını zemine uyarlar. Açık ve Koyu seçenekleri yuvaya özeldir. Sıfırla özel görseli kaldırır.

<a id="groups"></a>
### 4. Alt halkalar

Kısayollar → İşlem → **Alt halka** seç. Dolu yuvadaki eski işlem ilk alt yuvaya taşınır. Boş satırda **İşlem ekle** ile hedef seçip alttaki alanları doldur. Ana halka ile grubun adını, simgesini ve rengini düzenle. Bir alt halka 4–12 yuva taşır. İkinci bir alt halka içeremez.

Halkada grubu açınca alt menü tıklama moduna geçer. Bir eylemi tıkla, merkez oku ile geri dön veya Esc ile çık. Boş yuva işlem yapmadan kapatır. Grup içindeki çalışma alanını Kısayollar’dan düzenle.

<a id="spaces"></a>
### 5. Çalışma alanları

Gelişmiş → **Çalışma Alanları → Yeni çalışma alanı**. Adını ve halka yuvasını seç. Önerilen yer gizli bir boş yuva olabilir. Halkayı genişletirsen aradaki gizli kısayollar da görünür.

- **Yalnızca aç:** En fazla sekiz uygulama, dosya, klasör veya HTTP(S) adresi ekle. Oklarla istek sırasını değiştir. Bu bölüm tek başına pencere taşımaz.
- **Pencereleri yerleştir:** En fazla 12 farklı uygulama ekle veya ana ekrandaki düzeni al. Uygulama başına bir pencere kullanılır. Yakalama pencere koordinatlarını ve uygulama kimliklerini alır. Ekran görüntüsü veya pencere başlığı kaydetmez. Hazır yerleşim seçmek o uygulamanın yakalanmış ölçülerini değiştirir.
- **Birlikte:** Örneğin tarayıcıyı sola, not uygulamasını sağa yerleştirip proje klasörünü aç. Kaydet, sonra Çalıştır ile dene. Yerleşim varsa Erişilebilirlik izni gerekir. Açılışların bitiş sırasını macOS belirler.

Çalışan uygulamalar yeniden kullanılır. Orvia eksik uygulamaları açar ve uygun pencere için toplam sekiz saniyeye kadar bekler. Başarılı yerleşimler korunur. Hata alırsan tam ekrandan çıkıp görünür bir belge penceresi aç. Listeden düzenleyebilir, çoğaltabilir veya silebilirsin. Silmek bağlı yuvayı da temizler.

<a id="profiles"></a>
### 6. Profiller ve otomatik geçiş

Gelişmiş → **Profiller** altında sekiz boş yuvalı bir profil oluştur veya etkin profili gizli yuvalarıyla çoğalt. Profilleri yeniden adlandır, sırala ve başlangıç profilini seç. Son profil silinemez. Menü çubuğu veya kenar çubuğundan geçiş yapabilirsin.

**Profilleri otomatik değiştir** seçeneğini aç, uygulama ekle ve eşleşecek profili seç. Örneğin bir tasarım uygulamasına “Tasarım” profilini bağla. Başka bir uygulamaya geçip geri dönerek dene. Listede olmayan uygulamalar mevcut profili korur. Elle seçim bir sonraki uygulama değişimine kadar geçerlidir. Önceki profile dönüşü seçtiysen uygulamadan ⌘Q ile çıkmak gerekir. Yalnızca pencereyi kapatmak yetmez.

Geçiş açık seçimi iptal eder. Uygulama başlatmaz ve pencere taşımaz. Tetikleyiciler ortaktır. Otomatiği kapatmak kuralları korur. Bir profili silmek onun kurallarını da kaldırır.

<a id="looks"></a>
### 7. Dokuz tasarım ve kayıtlı temalar

Görünüm → Tasarım’dan seçim yap. Aşağıdaki görseller tarayıcı demosunu açar. **Classic** varsayılandır.

Classic | Minimal | Floating
:---: | :---: | :---:
[![Classic](docs/img/v3/Classic-0.webp)](https://inflametr.github.io/OrviaRing/tr.html?style=Classic) | [![Minimal](docs/img/v3/Minimal-0.webp)](https://inflametr.github.io/OrviaRing/tr.html?style=Minimal) | [![Floating](docs/img/v3/Floating-0.webp)](https://inflametr.github.io/OrviaRing/tr.html?style=Floating)

Outline | Glass | Classic Pro
:---: | :---: | :---:
[![Outline](docs/img/v3/Outline-0.webp)](https://inflametr.github.io/OrviaRing/tr.html?style=Outline) | [![Glass](docs/img/v3/Glass-0.webp)](https://inflametr.github.io/OrviaRing/tr.html?style=Glass) | [![Classic Pro](docs/img/v3/ClassicPro-0.webp)](https://inflametr.github.io/OrviaRing/tr.html?style=Classic%20Pro)

Orbit | Titanium | Halo
:---: | :---: | :---:
[![Orbit](docs/img/v3/Orbit-0.webp)](https://inflametr.github.io/OrviaRing/tr.html?style=Orbit) | [![Titanium](docs/img/v3/Titanium-0.webp)](https://inflametr.github.io/OrviaRing/tr.html?style=Titanium) | [![Halo](docs/img/v3/Halo-0.webp)](https://inflametr.github.io/OrviaRing/tr.html?style=Halo)

Gelişmiş modda **Ortak görünümü kullan** seçeneğini kapatırsan değişiklik yalnızca etkin profil için geçerlidir. Ortak görünüme geri dönmek kişisel görünümü saklar. Profil vurgu rengi bağımsızdır.

- **Renkler:** Vurgu, seçim, zemin, merkez ve opaklığı düzenle. Sistem renk seçicisini veya altı haneli HEX değerini kullan. Sıfırlama oku özel rengi kaldırır.
- **Boyut ve biçim:** Çapı, merkez boşluğunu ve simge boyutunu ayarla.
- **Efektler ve alt halkalar:** Tasarım varsayılanı, Dolgu, Çerçeve, Yay, Simge, Manyetik, Hareketli manyetik, Kayan vurgu, Odak veya Yok. Grup işaretlerini ve merkezde grup adını ayrı açabilirsin.
- **Kayıtlı temalar:** En fazla 32 görünüm sakla. Dışa aktarmadan önce kaydet. İçe aktarılan temayı seçip Uygula’ya bas. Tema dosyası kısayolları ve profilleri taşımaz.

<a id="motion"></a>
### 8. Animasyonlar

Görünüm → Animasyonlar’da hazır bir ayar seç. Gelişmiş modda süreleri ve geçişleri ayrı değiştirebilirsin.

| Hazır ayar | Açılış | Kapanış | Seçim | Alt halka |
| --- | --- | --- | --- | --- |
| Performans | Anında | Anında | Yay | Anında |
| Dengeli | Çiçeklenme · 120 ms | Küçülerek solma · 80 ms | Manyetik | Çapraz geçiş |
| Canlı | Esnek · 180 ms | Küçülme · 100 ms | Kayan vurgu | Yakınlaş ve uzaklaş |

Açılışta **Anında, Belirme, Çiçeklenme, Esnek, Merkezden yayılma, Sıralı açılış** veya **Yörünge** seç. Son üçü sırasıyla simgeleri dışarı taşır, saat yönünde gösterir ve halkayı hafifçe döndürür. Kapanışta Anında, Solma, Küçülme ve Küçülerek solma bulunur. Süreler 0–250 ms arasında ayarlanır. Sıfır ilgili hareketi kapatır.

Alt halka geçişini açılışa bağlayabilir, kapatabilir, çapraz geçiş veya yakınlaşma seçebilirsin. İki önizleme düğmesi işlem çalıştırmadan hareketi gösterir. macOS Hareketi Azalt açıkken hareketler atlanır. Ekran görüntüsü alınırken halka hemen kapanır.

<a id="backup"></a>
### 9. Yedekleme, başlangıç ve gizlilik

**Yedekleme → Ayarları dışa aktar** tüm profilleri, gizli yuvaları, simgeleri, kuralları, yolları, giriş ve görünüm ayarlarını JSON dosyasına kaydeder. Dosyayı özel tut. Uygulamaların ve hedef dosyaların kendileri yedeğe dahil değildir. Başka bir Mac’te yolları ve izinleri kontrol et.

**Ayarları içe aktar** onaylandığında tüm profillerin yerini alır. Eski tek halkalı dosyalar tek bir Personal profili oluşturur. Varsayılanlara dön tüm düzenleri değiştirir. Uygulama bu işlemlerden önce mevcut ayarları yedekler. Önceki yedeği Finder’da göster ile dosyayı bulabilirsin. Eski sürümler yeni özellikleri kaybedebileceğinden kendi dışa aktarımını da sakla.

Gelişmiş → Denetimler’den oturum açılışını ve menü simgesini yönet. Simgeyi gizlediysen Finder’dan Orvia Ring’i yeniden açarak Ayarlar’a dön. Oturum açma tercihi ve macOS izinleri bu Mac’te kalır. [Gizlilik ve izinler](PRIVACY.md)

<a id="help"></a>
### 10. Sorun giderme

| Belirti | Kontrol |
| --- | --- |
| Sağ Option açık ama çalışmıyor | Hızlı Kurulum’daki duruma bak. Giriş İzleme iznini kontrol et, Tekrar dene’ye bas. Gerekirse uygulamayı kapatıp yeniden aç. |
| Fare, klavye veya pencere işlemi çalışmıyor | Sistem Ayarları → Gizlilik ve Güvenlik → Erişilebilirlik altında kurduğun kopyayı kontrol et. |
| Kısayol kullanılamıyor | Diğer Orvia kopyalarını kapat. Denetimler’den çakışmayan bir birleşim seç. |
| Yuvalar eksik | Etkin profili ve yuva sayısını kontrol et. Gizli yuvaları göstermek için sayıyı artır. |
| Hareket görünmüyor | Hareketi Azalt, Performans ayarı, Anında seçimi ve süreyi kontrol et. |
| Bir seçeneği bulamıyorum | Gelişmiş’e geç veya Ayarlar’da özelliğin adını ara. |

<a id="launch"></a>
## Mac · İlk açılış yardımı

İndirme kaynağına güveniyorsan ve uyarı geliştiricinin veya uygulamanın doğrulanamamasıyla ilgiliyse uygulamayı bir kez açmayı dene. Ardından **Sistem Ayarları → Gizlilik ve Güvenlik → Yine de Aç** seçeneği görünüyorsa yalnızca Orvia Ring için onay verebilirsin.

> [!WARNING]
> Zararlı yazılım veya hasarlı uygulama uyarısı alırsan devam etme. Sistem korumalarını açık tut. [Apple güvenlik rehberi](https://support.apple.com/tr-tr/102445)


## Teste katkıda bulun

İşlemcini, işletim sistemi sürümünü, denediğin adımları ve varsa uyarı metnini yaz. Yedeklerini ve kişisel dosya yollarını paylaşma.

[Hata bildir](https://github.com/InFlameTr/OrviaRing/issues/new?template=bug.md) · [Özellik öner](https://github.com/InFlameTr/OrviaRing/issues/new?template=idea.md)
