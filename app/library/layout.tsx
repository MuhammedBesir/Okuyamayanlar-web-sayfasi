import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Kütüphane - Okuyamayanlar Kitap Kulübü',
  description: 'Kitap koleksiyonumuzu keşfedin, kitap ödünç alın ve okuma listenizi oluşturun.',
  openGraph: {
    title: 'Kütüphane - Okuyamayanlar Kitap Kulübü',
    description: 'Kitap koleksiyonumuzu keşfedin, kitap ödünç alın ve okuma listenizi oluşturun.',
    images: [
      {
        url: '/og-library.jpg',
        width: 1024,
        height: 1024,
        alt: 'Okuyamayanlar Kütüphane',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kütüphane - Okuyamayanlar Kitap Kulübü',
    description: 'Kitap koleksiyonumuzu keşfedin ve okuma listenizi oluşturun.',
    images: ['/og-library.jpg'],
  },
}

export default function LibraryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
