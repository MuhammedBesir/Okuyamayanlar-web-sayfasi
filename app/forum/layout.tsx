import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Forum - Okuyamayanlar Kitap Kulübü',
  description: 'Kitaplar hakkında tartışın, önerilerinizi paylaşın ve diğer okuyucularla fikir alışverişinde bulunun.',
  openGraph: {
    title: 'Forum - Okuyamayanlar Kitap Kulübü',
    description: 'Kitaplar hakkında tartışın, önerilerinizi paylaşın ve diğer okuyucularla fikir alışverişinde bulunun.',
    images: [
      {
        url: '/og-forum.jpg',
        width: 1024,
        height: 1024,
        alt: 'Okuyamayanlar Forum',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Forum - Okuyamayanlar Kitap Kulübü',
    description: 'Kitaplar hakkında tartışın, önerilerinizi paylaşın.',
    images: ['/og-forum.jpg'],
  },
}

export default function ForumLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
