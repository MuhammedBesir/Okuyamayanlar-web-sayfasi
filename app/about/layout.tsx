import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hakkımızda - Okuyamayanlar Kitap Kulübü',
  description: 'Eskişehir Teknik Üniversitesi öğrencilerinin kurduğu Okuyamayanlar Kitap Kulübü hakkında bilgi edinin.',
  openGraph: {
    title: 'Hakkımızda - Okuyamayanlar Kitap Kulübü',
    description: 'Eskişehir Teknik Üniversitesi öğrencilerinin kurduğu Okuyamayanlar Kitap Kulübü hakkında bilgi edinin.',
    images: [
      {
        url: '/og-about.jpg',
        width: 1200,
        height: 630,
        alt: 'Okuyamayanlar Hakkımızda',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hakkımızda - Okuyamayanlar Kitap Kulübü',
    description: 'Okuyamayanlar Kitap Kulübü hakkında bilgi edinin.',
    images: ['/og-about.jpg'],
  },
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
