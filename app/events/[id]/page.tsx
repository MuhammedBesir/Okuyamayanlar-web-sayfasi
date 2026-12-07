import { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import EventDetailPage from './ClientPage'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  
  try {
    const event = await prisma.event.findUnique({
      where: { id },
      select: {
        title: true,
        description: true,
        image: true,
        eventType: true,
      },
    })

    if (!event) {
      return {
        title: 'Etkinlik Bulunamadı - Okuyamayanlar',
      }
    }

    const description = event.description
      ? event.description.slice(0, 160)
      : `${event.eventType || 'Etkinlik'} - Okuyamayanlar Kitap Kulübü`

    return {
      title: `${event.title} - Okuyamayanlar Kitap Kulübü`,
      description,
      openGraph: {
        title: event.title,
        description,
        images: [
          {
            url: event.image || '/og-events.jpg',
            width: 1024,
            height: 1024,
            alt: event.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: event.title,
        description,
        images: [event.image || '/og-events.jpg'],
      },
    }
  } catch (error) {
    return {
      title: 'Etkinlik - Okuyamayanlar Kitap Kulübü',
    }
  }
}

export default function Page() {
  return <EventDetailPage />
}
