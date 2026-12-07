import { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import ForumTopicPage from './ClientPage'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  
  try {
    const topic = await prisma.forumTopic.findUnique({
      where: { id },
      select: {
        title: true,
        content: true,
        image: true,
        category: true,
        user: {
          select: { name: true }
        },
      },
    })

    if (!topic) {
      return {
        title: 'Konu Bulunamadı - Okuyamayanlar',
      }
    }

    const description = topic.content
      ? topic.content.slice(0, 160)
      : `${topic.category || 'Forum'} konusu - Okuyamayanlar Kitap Kulübü`

    return {
      title: `${topic.title} - Okuyamayanlar Forum`,
      description,
      openGraph: {
        title: topic.title,
        description,
        images: [
          {
            url: topic.image || '/og-forum.jpg',
            width: 1024,
            height: 1024,
            alt: topic.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: topic.title,
        description,
        images: [topic.image || '/og-forum.jpg'],
      },
    }
  } catch (error) {
    return {
      title: 'Forum - Okuyamayanlar Kitap Kulübü',
    }
  }
}

export default function Page() {
  return <ForumTopicPage />
}
