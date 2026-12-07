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

## Teknolojiler

| Alan | Kullanılan |
| --- | --- |
| Çatı | Next.js 16 (App Router), React 18, TypeScript |
| Arayüz | Tailwind CSS, Radix UI, lucide-react |
| Veritabanı | PostgreSQL (Neon), Prisma 5 |
| Giriş | Auth.js: e-posta/şifre ve Google |
| Görseller | Cloudinary |
| E-posta | Nodemailer (SMTP) |
| Yayın | Vercel |

## Çalıştırma

Node.js 18 veya üzeri gerekir.

```bash
git clone https://github.com/MuhammedBesir/Okuyamayanlar-web-sayfasi.git
cd Okuyamayanlar-web-sayfasi
npm ci
npm run dev
```

Site http://localhost:3000 adresinde açılır. Çalışması için `.env.local` dosyasında bir PostgreSQL veritabanı adresi (`DATABASE_URL`) ve oturum ayarları (`NEXTAUTH_SECRET`, `NEXTAUTH_URL`) tanımlı olmalı.
