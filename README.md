# Biyometrik Doğrulama Sistemlerinin Yapay Zeka ile Sentetik Olarak Aşılması

## Proje Özeti

Bu proje; yüz, ses, hareket ve davranış tabanlı biyometrik doğrulama sistemlerine yönelik
yapay zeka destekli sentetik saldırıları, bu saldırıların savunma yöntemlerini ve yol açtığı
riskleri inceleyen statik bir araştırma/tanıtım sitesidir.

Sitede yer alan bölümler:

- **Modaliteler (Bölüm 01):** Dört biyometrik modalitenin işleyişi, saldırı yüzeyi ve
  savunma noktaları; tıklanabilir kavram bilgi kutucukları ile.
- **Saldırı–Savunma Matrisi (Bölüm 02):** Sunum (presentation) ve enjeksiyon (injection)
  saldırılarının karşı önlemlerle karşılaştırıldığı, filtrelenebilir matris.
- **Karşı Karşıya Olduğumuz Tehlikeler (Bölüm 03):** Finansal KYC riskleri, sosyal mühendislik
  ve biyometrik verinin kalıcılığı; açılır-kapanır akordeon yapısında.
- **Metodoloji ve Kaynakça (Bölüm 04):** Kullanılan standartlar, raporlar, akademik makaleler
  ve kurumsal kaynaklar.

Sayfanın sonundaki alt bilgide yer alan **Proje Sunumu** bağlantısı, `Bio-Bypass Proje Sunumu.pdf`
dosyasını yeni sekmede açar.

**Canlı adres (Türkçe):** https://merve-d-a.github.io/Bio-Bypass/

**Canlı adres (English):** https://merve-d-a.github.io/Bio-Bypass/en.html

Üst menüdeki **EN / TR** düğmesiyle Türkçe (`index.html`) ve İngilizce (`en.html`) sürümler
arasında geçiş yapılabilir. Seçilen dil tarayıcıda (`localStorage`) hatırlanır.

## Teknoloji Yığını

| Katman | Kullanılan Teknoloji |
| --- | --- |
| İşaretleme | HTML5 |
| Stil | CSS3 (CSS değişkenleri, Grid, Flexbox, `prefers-reduced-motion`) |
| Etkileşim | Vanilla JavaScript (ES6+, harici kütüphane yok) |
| Yazı Tipleri | Google Fonts — Inter, JetBrains Mono |
| İkonlar | Satır içi SVG |
| Veritabanı | Yok |
| Backend / API | Yok (tamamen istemci tarafında çalışır) |
| Paket Yöneticisi / Build Aracı | Yok |

Harici servisler: Yalnızca Google Fonts CDN ve kaynakça bölümündeki dış bağlantılar
kullanılır. Uygulamanın çalışması için internet bağlantısı zorunlu değildir; yazı tipleri
yüklenemezse sistem yedek fontları devreye girer.

## Gereksinimler

- Modern bir web tarayıcısı (Chrome, Firefox, Edge, Safari — güncel sürüm)
- Kod düzenleyici (isteğe bağlı, ör. VS Code)
- Yerel sunucu ile çalıştırmak için aşağıdakilerden biri (isteğe bağlı):
  - Python 3.x (`python -m http.server`)
  - Node.js 18+ (`npx serve`)
  - VS Code Live Server eklentisi

Node.js, Python veya veritabanı kurulumu zorunlu değildir.

## Kurulum Adımları

Bağımlılık yönetimi (npm, pip vb.) yoktur; kurulum için depoyu indirmek yeterlidir.

```bash
git clone https://github.com/Merve-D-A/Bio-Bypass.git
cd Bio-Bypass
```

Alternatif olarak depoyu ZIP olarak indirip bir klasöre çıkarabilirsiniz.

Proje dosya yapısı:

```text
Bio-Bypass/
├── index.html      # Türkçe sayfa içeriği
├── en.html         # İngilizce sayfa içeriği
├── css/
│   └── style.css   # Tema, bileşenler ve responsive kurallar
├── js/
│   └── main.js     # Sekmeler, filtre, mobil menü, dil geçişi, kavram kutucukları
├── favicon.svg
├── Bio-Bypass Proje Sunumu.pdf   # Proje sunumu (footer'daki bağlantı)
└── README.md
```

## Ortam Değişkenleri

Projede `.env` dosyası veya ortam değişkeni kullanılmamaktadır.

## Veritabanı Kurulumu

Projede veritabanı, şema veya migration bulunmamaktadır. Tüm içerik `index.html`, `en.html` ve
`js/main.js` içinde statik olarak tanımlıdır.

## Çalıştırma

### Doğrudan tarayıcıda

`index.html` dosyasına çift tıklayarak açabilirsiniz.

### Yerel sunucu ile (önerilen)

Proje klasöründe:

```bash
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açın.

Node.js tercih edenler için:

```bash
npx serve .
```

## Build / Derleme

Derleme adımı yoktur. Proje doğrudan statik dosyalardan oluşur ve herhangi bir derleme aracı
gerektirmez.

## Deploy

Proje **GitHub Pages** üzerinde yayınlanmak üzere hazırlanmıştır.

1. Depoyu GitHub'a aktarın.
2. GitHub deposunda **Settings → Pages** bölümüne gidin.
3. **Build and deployment → Source** olarak **Deploy from a branch** seçin.
4. Branch olarak `main` (veya kullandığınız dal) ve klasör olarak `/ (root)` seçin.
5. **Save** düğmesine basın.

Kısa süre içinde site https://merve-d-a.github.io/Bio-Bypass/ adresinde yayınlanır.

## Test

Otomatik test bulunmamaktadır. Yayın öncesi manuel kontrol önerilir:

- [ ] Üst menüdeki EN / TR düğmesi iki dil arasında geçiş yapıyor ve tercih hatırlanıyor mu?
- [ ] İngilizce sayfada (`en.html`) kavram kutucukları İngilizce açıklama gösteriyor mu?
- [ ] Mobil menü açılıp kapanıyor mu?
- [ ] Modalite sekmeleri klavye ok tuşlarıyla gezilebiliyor mu?
- [ ] Matris filtre düğmeleri (Tümü / Saldırı / Savunma) doğru satırları gösteriyor mu?
- [ ] Tehlikeler bölümündeki akordeon satırları açılıp kapanıyor mu?
- [ ] Kavram bilgi kutucukları (popover) açılıp ESC ile kapanıyor mu?
- [ ] Kaynakça bağlantıları doğru adreslere gidiyor mu?
- [ ] Sayfa mobil ve masaüstü genişliklerde taşma yapmadan görüntüleniyor mu?

## Bilinen Sorunlar ve Kısıtlar

- Site tamamen statik ve istemci tarafında çalışır; kullanıcı verisi toplamaz, oturum veya
  backend işlevi yoktur.
- Kaynakça bağlantıları harici sitelere yönelir; bağlantıların güncelliği dış kaynaklara
  bağlıdır.
- Google Fonts bağlantısı çevrimdışı ortamlarda yüklenmez; bu durumda sistem fontları
  kullanılır.
- Otomatik test kapsamı yoktur.

## Ekip ve İş Bölümü

| Üye | Görev |
| --- | --- |
| Merve Duygu Akbal | Araştırma, içerik yazımı, tasarım, HTML/CSS/JS geliştirme, manuel test |

Tek kişilik projedir; tüm görevler yukarıdaki üye tarafından üstlenilmiştir.
