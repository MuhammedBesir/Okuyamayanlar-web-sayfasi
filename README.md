# Okuyamayanlar Kitap Kulübü

Eskişehir Teknik Üniversitesi'nde kurulan Okuyamayanlar kitap kulübünün web sitesi. Üyeler etkinliklere katılıyor, forumda kitapları tartışıyor, kulüp kütüphanesinden kitap ödünç alıyor ve okuma listesi tutuyor.

**Canlı site:** https://okuyamayanlar-web-sayfasi.vercel.app

<p align="center">
  <img src="docs/media/tanitim.gif" alt="Sitenin tanıtım videosu: ana sayfa, kütüphane, kitap detayı, forum ve karanlık mod" width="720">
</p>

<p align="center"><a href="docs/media/tanitim.mp4">Tanıtım videosunu yüksek kalitede izle (MP4, 17 sn)</a></p>

## Ekran görüntüleri

| Ana sayfa | Karanlık mod |
| --- | --- |
| ![Ana sayfa](docs/media/anasayfa.webp) | ![Ana sayfa, karanlık mod](docs/media/anasayfa-karanlik.webp) |

**Ayın kitabı:** Ana sayfada öne çıkan kitap, alıntısı ve okuma listesine ekleme butonuyla.

![Ana sayfadaki ayın kitabı bölümü](docs/media/ayin-kitabi.webp)

| Kütüphane | Kitap detayı |
| --- | --- |
| ![Kütüphane](docs/media/kutuphane.webp) | ![Kitap detay sayfası](docs/media/kitap-detay.webp) |

| Forum | Etkinlik detayı |
| --- | --- |
| ![Forum](docs/media/forum.webp) | ![Etkinlik detay sayfası](docs/media/etkinlik-detay.webp) |

| Hakkımızda | Giriş |
| --- | --- |
| ![Hakkımızda](docs/media/hakkimizda.webp) | ![Giriş sayfası](docs/media/giris.webp) |

**Mobil görünüm**

<p align="center">
  <img src="docs/media/mobil.webp" alt="Mobilde ana sayfa" width="280">
  &nbsp;&nbsp;
  <img src="docs/media/mobil-karanlik.webp" alt="Mobilde kütüphane, karanlık mod" width="280">
</p>

## Özellikler

- **Ana sayfa:** Ayın kitabı, forumdaki güncel başlıklar ve geçmiş buluşmalar.
- **Etkinlikler:** Yaklaşan ve geçmiş etkinlikler, katılım (RSVP), yorumlar, fotoğraflar, harita üzerinde konum.
- **Forum:** Konu açma, yanıtlama, beğeni, kategoriler ve sabitlenmiş konular.
- **Kütüphane:** Kitap arama ve filtreleme, değerlendirmeler, ödünç alma durumu.
- **Okuma listesi ve profil:** Kişisel okuma listesi, rozetler, seviye sistemi.
- **Bildirimler:** Etkinlik ve forum hareketleri için site içi bildirimler.
- **Giriş:** E-posta/şifre ya da Google ile. E-posta doğrulama ve şifre sıfırlama destekleniyor.
- **Admin paneli:** Kitap, etkinlik, forum, kullanıcı, rozet, ödünç kayıtları ve ayın kitabı yönetimi.

## Teknolojiler

| Alan | Kullanılan |
| --- | --- |
| Çatı | Next.js 16 (App Router), React 18, TypeScript |
| Arayüz | Tailwind CSS, Radix UI, lucide-react |
| Veritabanı | PostgreSQL (Neon), Prisma 5 |
| Kimlik doğrulama | Auth.js (NextAuth v5): Credentials ve Google |
| Görseller | Cloudinary |
| E-posta | Nodemailer (SMTP) |
| Yayın | Vercel, Vercel Analytics, Speed Insights |

## Kurulum

Node.js 18 veya üzeri gerekir.

```bash
git clone https://github.com/MuhammedBesir/Okuyamayanlar-web-sayfasi.git
cd Okuyamayanlar-web-sayfasi
npm ci                 # bağımlılıkları kurar, Prisma client'ı üretir
touch .env.local       # ardından aşağıdaki değişkenleri doldur
npm run db:push        # şemayı veritabanına uygular
npm run db:seed        # (isteğe bağlı) örnek veri ekler
npm run dev            # http://localhost:3000
```

Eksik ortam değişkenlerini görmek için `npm run check:env` komutunu çalıştırabilirsin.

## Ortam değişkenleri

`.env.local` dosyasına yaz. Bu dosya git'e girmez.

| Değişken | Zorunlu | Açıklama |
| --- | --- | --- |
| `DATABASE_URL` | Evet | PostgreSQL bağlantı adresi |
| `NEXTAUTH_SECRET` | Evet | Oturum şifreleme anahtarı (`openssl rand -base64 32`) |
| `NEXTAUTH_URL` | Evet | Sitenin adresi, ör. `http://localhost:3000` |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google girişi için | Google Cloud OAuth istemcisi |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Görsel yükleme için | Cloudinary hesabı |
| `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASSWORD`, `EMAIL_FROM` | E-posta için | SMTP ayarları |
| `EMAIL_TEST_MODE` | Hayır | `true` ise e-postalar gönderilmez, konsola yazılır |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Harita için | Etkinlik konum seçici |
| `COOKIE_DOMAIN` | Hayır | Kendi domain'inde www ve www'suz adresin ortak oturum çerezi için, ör. `.ornek.com`. `vercel.app` adreslerinde boş bırak. |

Google girişi için OAuth istemcisine şu yönlendirme adresini ekle: `<NEXTAUTH_URL>/api/auth/callback/google`

## Komutlar

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Prisma client'ı üretir ve production build alır |
| `npm start` | Build alınmış uygulamayı çalıştırır |
| `npm run lint` | ESLint |
| `npm run format` | Prettier ile biçimlendirir |
| `npm run db:push` | Prisma şemasını veritabanına uygular |
| `npm run db:seed` | Örnek veri ekler |
| `npm run migrate:deploy` | Migration'ları uygular |
| `npm run check:env` | Ortam değişkenlerini kontrol eder |
| `npm run admin:verify` | `ADMIN_EMAIL` hesabının e-postasını doğrulanmış işaretler |

## Proje yapısı

```
app/            Sayfalar ve API route'ları (App Router)
  admin/        Admin paneli
  api/          REST uç noktaları
components/     Navbar, footer ve ortak bileşenler
  ui/           Radix tabanlı temel bileşenler
lib/            Prisma, e-posta, Cloudinary, yetki yardımcıları
prisma/         Şema, migration'lar, seed
scripts/        Bakım betikleri
public/         Logo ve paylaşım (OG) görselleri
docs/media/     README ekran görüntüleri ve tanıtım videosu
auth.ts         Auth.js yapılandırması
middleware.ts   Korunan sayfalar için yönlendirmeler
```

## Tasarım sistemi

Renkler `app/globals.css` içinde CSS değişkenleri olarak tanımlı ve açık/karanlık mod için ayrı değerleri var. Sayfalarda sabit renk kodu yazmak yerine bu değişkenleri kullan:

- `primary`: zümrüt yeşili. Butonlar ve vurgular için.
- `gilt`: yaldız sarısı. İnce vurgular, yıldızlar ve "ayın kitabı" etiketi için.
- `foreground` / `muted-foreground`: ana metin ve ikincil metin.
- `background`, `card`, `muted`, `border`: zeminler ve çizgiler.

`tailwind.config.ts` içinde `amber`, `blue`, `teal` gibi paletler yeşil tona; `orange`, `purple`, `pink` gibi paletler yaldız tonuna bağlıdır. Böylece eski sınıflar da kimliğe uyar. Anlam taşıyan `red` (hata), `green` (başarı) ve `yellow` olduğu gibi kalır.

Yazı tipleri: başlıklarda **Literata**, metinde **Instrument Sans**. Literata, `@fontsource-variable/literata` paketiyle projeden sunulur. Google Fonts üzerinden yüklendiğinde Vercel'deki Turbopack build'i hata veriyor.

## Yayına alma

Site Vercel'de yayında. Bilgisayardan yayına almak için:

```bash
vercel deploy --prod
```

Ortam değişkenleri Vercel panelinde **Settings → Environment Variables** altında tanımlı. Push'larla otomatik yayın için Vercel'de **Settings → Git** bölümünden bu repoyu bağla.

## Yetki

Süper admin hesabı `lib/admin.ts` içinde tanımlıdır. Admin paneli `/admin` adresindedir ve yalnızca admin rolündeki kullanıcılar erişebilir.
