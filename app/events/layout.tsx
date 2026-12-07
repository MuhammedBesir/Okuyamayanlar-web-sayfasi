import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Etkinlikler - Okuyamayanlar Kitap Kulübü',
  description: 'Kitap sohbetleri, söyleşiler, okuma etkinlikleri ve daha fazlası. Topluluğumuzla birlikte keyifli etkinliklere katılın!',
  openGraph: {
    title: 'Etkinlikler - Okuyamayanlar Kitap Kulübü',
    description: 'Kitap sohbetleri, söyleşiler, okuma etkinlikleri ve daha fazlası. Topluluğumuzla birlikte keyifli etkinliklere katılın!',
    images: [
      {
        url: '/og-events.jpg',
        width: 1024,
        height: 1024,
        alt: 'Okuyamayanlar Etkinlikler',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Etkinlikler - Okuyamayanlar Kitap Kulübü',
    description: 'Kitap sohbetleri, söyleşiler, okuma etkinlikleri ve daha fazlası.',
    images: ['/og-events.jpg'],
  },
}

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
