import { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import BookDetailPage from './ClientPage'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  
  try {
    const book = await prisma.book.findUnique({
      where: { id },
      select: {
        title: true,
        author: true,
        description: true,
        coverImage: true,
        genre: true,
      },
    })

    if (!book) {
      return {
        title: 'Kitap Bulunamadı - Okuyamayanlar',
      }
    }

    const description = book.description
      ? book.description.slice(0, 160)
      : `${book.author} tarafından yazılan ${book.title} - Okuyamayanlar Kitap Kulübü`

    return {
      title: `${book.title} - ${book.author} | Okuyamayanlar Kütüphane`,
      description,
      openGraph: {
        title: `${book.title} - ${book.author}`,
        description,
        images: [
          {
            url: book.coverImage || '/og-library.jpg',
            width: 1024,
            height: 1024,
            alt: book.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${book.title} - ${book.author}`,
        description,
        images: [book.coverImage || '/og-library.jpg'],
      },
    }
  } catch (error) {
    return {
      title: 'Kütüphane - Okuyamayanlar Kitap Kulübü',
    }
  }
}

export default function Page() {
  return <BookDetailPage />
}
