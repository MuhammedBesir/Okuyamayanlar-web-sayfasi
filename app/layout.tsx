import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { SessionProvider } from "next-auth/react"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"
import Footer from "@/components/footer"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css";

const nunito = Nunito({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  preload: true,
  fallback: ["system-ui", "arial"],
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: "Okuyamayanlar Kitap Kulübü",
  description: "Kitaplarla birlikte büyüyen bir topluluk. Her ay yeni kitaplar, keyifli sohbetler ve sınırsız eğlence!",
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'https://okuyamayanlar.com.tr'),
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    viewportFit: "cover"
  },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F0E8" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" }
  ],
  // Open Graph - Facebook, WhatsApp, LinkedIn vb.
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://okuyamayanlar.com.tr',
    siteName: 'Okuyamayanlar Kitap Kulübü',
    title: 'Okuyamayanlar Kitap Kulübü',
    description: 'Kitaplarla birlikte büyüyen bir topluluk. Her ay yeni kitaplar, keyifli sohbetler ve sınırsız eğlence!',
    images: [
      {
        url: '/og-image.jpg', // Bu dosyayı oluşturmanız gerekiyor (1200x630 px önerilir)
        width: 1200,
        height: 630,
        alt: 'Okuyamayanlar Kitap Kulübü',
        type: 'image/jpeg',
      },
    ],
  },
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Okuyamayanlar Kitap Kulübü',
    description: 'Kitaplarla birlikte büyüyen bir topluluk. Her ay yeni kitaplar, keyifli sohbetler ve sınırsız eğlence!',
    images: ['/og-image.jpg'],
    creator: '@okuyamayanlar',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Okuyamayanlar"
  },
  formatDetection: {
    telephone: false
  },
  icons: {
    icon: [
      {
        url: '/logo.jpg',
        type: 'image/jpeg',
      }
    ],
    shortcut: '/logo.jpg',
    apple: {
      url: '/logo.jpg',
      type: 'image/jpeg',
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className={nunito.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SessionProvider>
            <div className="relative flex min-h-screen flex-col">
              <Navbar />
              <main className="flex-1">{children}</main>
              
              {/* Modern Footer Component */}
              <Footer />
            </div>
          </SessionProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
