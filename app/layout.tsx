import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
// Literata Google üzerinden Turbopack ile Vercel'de derlenemiyor; projeden sunuluyor.
import "@fontsource-variable/literata/wght.css";
import "@fontsource-variable/literata/wght-italic.css";
import { SessionProvider } from "next-auth/react"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"
import Footer from "@/components/footer"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css";

const sans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F7F3" },
    { media: "(prefers-color-scheme: dark)", color: "#0F1512" },
  ],
};

export const metadata: Metadata = {
  title: "Okuyamayanlar Kitap Kulübü",
  description: "Kitaplarla birlikte büyüyen bir topluluk. Her ay yeni kitaplar, keyifli sohbetler ve sınırsız eğlence!",
  metadataBase: new URL(process.env.NEXTAUTH_URL || 'https://okuyamayanlar-web-sayfasi.vercel.app'),
  // Open Graph - Facebook, WhatsApp, LinkedIn vb.
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://okuyamayanlar-web-sayfasi.vercel.app',
    siteName: 'Okuyamayanlar Kitap Kulübü',
    title: 'Okuyamayanlar Kitap Kulübü',
    description: 'Kitaplarla birlikte büyüyen bir topluluk. Her ay yeni kitaplar, keyifli sohbetler ve sınırsız eğlence!',
    images: [
      {
        url: '/og-image.jpg',
        width: 1024,
        height: 1024,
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
      <body className={`${sans.variable} font-sans`}>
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
