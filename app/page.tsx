"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, BookOpen, BookmarkPlus, Calendar, Check, Share2, Users, Star, MessageCircle, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useToast } from "@/components/ui/use-toast"

export default function HomePage() {
  const { data: session, status } = useSession()
  const { toast } = useToast()
  const [activeDiscussions, setActiveDiscussions] = useState<any[]>([])
  const [loadingDiscussions, setLoadingDiscussions] = useState(true)
  const [pastEvents, setPastEvents] = useState<any[]>([])
  const [loadingEvents, setLoadingEvents] = useState(true)
  const [bookOfTheMonth, setBookOfTheMonth] = useState<any>(null)
  const [loadingFeaturedBook, setLoadingFeaturedBook] = useState(true)
  const [addingToList, setAddingToList] = useState(false)
  const [isInReadingList, setIsInReadingList] = useState(false)

  // Öne çıkan kitabı çek
  useEffect(() => {
    const fetchFeaturedBook = async () => {
      try {
        const response = await fetch('/api/featured-book')
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        
        const data = await response.json()
        if (data && data.featuredBook) {
          setBookOfTheMonth(data.featuredBook)
        } else {
          setBookOfTheMonth(null)
        }
      } catch (error) {
        setBookOfTheMonth(null) // Hata durumunda null
      } finally {
        setLoadingFeaturedBook(false)
      }
    }

    fetchFeaturedBook()
  }, [])

  // Kitabın okuma listesinde olup olmadığını kontrol et
  useEffect(() => {
    const checkReadingList = async () => {
      if (!session?.user?.id || !bookOfTheMonth) return

      try {
        const response = await fetch('/api/reading-list')
        if (response.ok) {
          const readingList = await response.json()
          const bookId = bookOfTheMonth.bookId || bookOfTheMonth.id
          const isInList = readingList.some((item: any) => item.bookId === bookId)
          setIsInReadingList(isInList)
        }
      } catch (error) {
        console.error('Error checking reading list:', error)
      }
    }

    checkReadingList()
  }, [session, bookOfTheMonth])

  // Forum verilerini çek
  useEffect(() => {
    const fetchDiscussions = async () => {
      try {
        const response = await fetch('/api/forum?featured=true&limit=6')
        const data = await response.json()
        // Veriyi düzgün şekilde kontrol et
        if (data && data.topics && Array.isArray(data.topics)) {
          setActiveDiscussions(data.topics)
        } else if (Array.isArray(data)) {
          setActiveDiscussions(data)
        } else {
          setActiveDiscussions([]) // Fallback: boş array
        }
      } catch (error) {
        setActiveDiscussions([]) // Hata durumunda boş array
      } finally {
        setLoadingDiscussions(false)
      }
    }

    fetchDiscussions()
  }, [])

  // Geçmiş etkinlikleri çek
  useEffect(() => {
    const fetchPastEvents = async () => {
      try {
        const response = await fetch('/api/events?past=true&featured=true&limit=3')
        const data = await response.json()
        // Veriyi düzgün şekilde kontrol et
        if (data && data.events && Array.isArray(data.events)) {
          setPastEvents(data.events)
        } else if (Array.isArray(data)) {
          setPastEvents(data)
        } else {
          setPastEvents([]) // Fallback: boş array
        }
      } catch (error) {
        setPastEvents([]) // Hata durumunda boş array
      } finally {
        setLoadingEvents(false)
      }
    }

    fetchPastEvents()
  }, [])
  // Paylaşım fonksiyonu
  const handleShare = async () => {
    if (!bookOfTheMonth) return;
    
    const shareData = {
      title: `${bookOfTheMonth.title} - ${bookOfTheMonth.author}`,
      text: `Bu ayın seçimi: ${bookOfTheMonth.title} - ${bookOfTheMonth.quote || ''}`,
      url: window.location.origin + `/library/${bookOfTheMonth.bookId || bookOfTheMonth.id}`
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
      } else {
        // Fallback: URL'yi kopyala
        await navigator.clipboard.writeText(shareData.url)
      }
    } catch (err) {
    }
  }

  // Okuma listesine ekleme fonksiyonu
  const handleAddToReadingList = async () => {
    if (!bookOfTheMonth) return
    
    if (!session?.user) {
      toast({
        title: "⚠️ Giriş Yapmanız Gerekiyor",
        description: "Okuma listesine kitap eklemek için giriş yapmalısınız.",
        variant: "destructive",
      })
      return
    }
    
    setAddingToList(true)
    
    try {
      const bookId = bookOfTheMonth.bookId || bookOfTheMonth.id

      // Eğer kitap listede ise, çıkar
      if (isInReadingList) {
        const response = await fetch(`/api/reading-list?bookId=${bookId}`, {
          method: 'DELETE',
        })

        const data = await response.json()

        if (response.ok) {
          toast({
            title: "✅ Başarılı!",
            description: `"${bookOfTheMonth.title}" okuma listenizden çıkarıldı!`,
          })
          setIsInReadingList(false)
        } else {
          throw new Error(data.error || 'Bir hata oluştu')
        }
      } 
      // Eğer kitap listede değilse, ekle
      else {
        const response = await fetch('/api/reading-list', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            bookId: bookId
          }),
        })

        const data = await response.json()

        if (response.ok) {
          toast({
            title: "✅ Başarılı!",
            description: `"${bookOfTheMonth.title}" okuma listenize eklendi!`,
          })
          setIsInReadingList(true)
        } else if (response.status === 400 && data.error?.includes('already')) {
          toast({
            title: "ℹ️ Zaten Listenizde",
            description: "Bu kitap zaten okuma listenizde bulunuyor.",
          })
          setIsInReadingList(true)
        } else {
          throw new Error(data.error || 'Bir hata oluştu')
        }
      }
    } catch (error: any) {
      console.error('Reading list error:', error)
      toast({
        title: "❌ Hata",
        description: error.message || "İşlem sırasında bir hata oluştu. Lütfen tekrar deneyin.",
        variant: "destructive",
      })
    } finally {
      setAddingToList(false)
    }
  }

  return (
    <div className="flex flex-col">
      {/* Giriş: yalnızca misafirlere */}
      {!session && (
        <section className="border-b border-border bg-background">
          <div className="container px-4 sm:px-6 md:px-8 py-16 sm:py-20 md:py-28">
            <div className="max-w-6xl mx-auto">
              <p className="font-serif italic text-lg sm:text-xl text-muted-foreground">
                Bir kitap kulübü
              </p>
              <h1 className="mt-2 font-serif font-semibold tracking-tight text-[clamp(3rem,11vw,7.5rem)] leading-[0.92] text-foreground">
                Okuyamayanlar
              </h1>
              <div className="mt-6 h-1 w-24 rounded-full bg-gilt" aria-hidden="true" />
              <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-muted-foreground">
                Her ay birlikte bir kitap okuyor, sonra buluşup konuşuyoruz. Forumda tartışıyor,
                kulüp kütüphanesinden kitap ödünç alıyoruz.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="h-12 px-7 text-base font-semibold" asChild>
                  <Link href="/events">
                    <Calendar className="mr-2 h-5 w-5" />
                    Etkinliklere göz at
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-7 text-base font-semibold" asChild>
                  <Link href="/auth/signup">Üye ol</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Bu ayın kitabı */}
      {loadingFeaturedBook && (
        <section className="bg-amber-800 dark:bg-amber-950" aria-busy="true">
          <div className="container px-4 sm:px-6 md:px-8 py-14 md:py-20">
            <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-[minmax(0,20rem)_1fr] animate-pulse">
              <div className="aspect-[2/3] w-full max-w-[16rem] mx-auto md:mx-0 rounded-sm bg-white/10" />
              <div className="space-y-4">
                <div className="h-4 w-32 rounded bg-white/10" />
                <div className="h-10 w-3/4 rounded bg-white/10" />
                <div className="h-5 w-1/3 rounded bg-white/10" />
                <div className="h-24 w-full rounded bg-white/10" />
              </div>
            </div>
          </div>
        </section>
      )}
      {!loadingFeaturedBook && bookOfTheMonth && (
        <section className="bg-amber-800 text-white dark:bg-amber-950">
          <div className="container px-4 sm:px-6 md:px-8 py-14 md:py-20">
            <div className="max-w-6xl mx-auto grid gap-10 md:gap-16 md:grid-cols-[minmax(0,20rem)_1fr] items-center">
              {/* Kapak: cilt gibi */}
              <Link
                href={`/library/${bookOfTheMonth.bookId || bookOfTheMonth.id}`}
                className="group relative mx-auto md:mx-0 block w-full max-w-[16rem] md:max-w-none"
                aria-label={`${bookOfTheMonth.title} kitabının sayfasına git`}
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-r-md rounded-l-sm shadow-[0_1px_2px_rgba(0,0,0,.2),0_18px_40px_-12px_rgba(15,21,18,.45)] transition-transform duration-300 group-hover:-translate-y-1">
                  <Image
                    src={bookOfTheMonth.coverImage}
                    alt={`${bookOfTheMonth.title} kapağı`}
                    fill
                    sizes="(max-width: 768px) 16rem, 20rem"
                    priority
                    className="object-cover"
                  />
                  {/* Sırt gölgesi */}
                  <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/35 via-black/10 to-transparent" aria-hidden="true" />
                </div>
              </Link>

              <div className="text-center md:text-left">
                <p className="font-serif italic text-lg text-gilt">
                  {bookOfTheMonth.badge?.replace(/^[^\p{L}]+/u, '') || 'Bu ayın kitabı'}
                </p>
                <h2 className="mt-2 font-serif font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.05] text-white">
                  {bookOfTheMonth.title}
                </h2>
                <p className="mt-3 text-lg sm:text-xl text-white/85">
                  {bookOfTheMonth.author}
                  {(bookOfTheMonth.genre || bookOfTheMonth.category) && (
                    <span>, {bookOfTheMonth.genre || bookOfTheMonth.category}</span>
                  )}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-sm text-white/85">
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-gilt text-gilt" aria-hidden="true" />
                    <span className="font-semibold text-white">{bookOfTheMonth.rating || 0}</span>
                    <span>({bookOfTheMonth.reviewCount || 0} değerlendirme)</span>
                  </span>
                  {typeof bookOfTheMonth.readers === 'number' && (
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4" aria-hidden="true" />
                      <span className="font-semibold text-white">{bookOfTheMonth.readers}</span> okuyucu
                    </span>
                  )}
                </div>

                {bookOfTheMonth.quote && (
                  <blockquote className="mt-8 border-l-2 border-gilt pl-5 text-left font-serif italic text-xl sm:text-2xl leading-snug text-white max-w-2xl mx-auto md:mx-0">
                    “{bookOfTheMonth.quote}”
                  </blockquote>
                )}

                {bookOfTheMonth.description && (
                  <p className="mt-6 max-w-2xl mx-auto md:mx-0 text-left text-base sm:text-lg leading-relaxed text-white/85 line-clamp-4">
                    {bookOfTheMonth.description}
                  </p>
                )}

                <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                  {session?.user ? (
                    <Button
                      size="lg"
                      className={`h-12 px-7 text-base font-semibold ${isInReadingList ? "border border-white/50 bg-transparent text-white hover:bg-white/10" : "bg-gilt text-gray-950 hover:bg-gilt/90"}`}
                      onClick={handleAddToReadingList}
                      disabled={addingToList}
                    >
                      {isInReadingList ? <Check className="mr-2 h-5 w-5" /> : <BookmarkPlus className="mr-2 h-5 w-5" />}
                      {addingToList ? 'Kaydediliyor…' : isInReadingList ? 'Okuma listende (çıkar)' : 'Okuma listeme ekle'}
                    </Button>
                  ) : (
                    <Button size="lg" className="h-12 px-7 text-base font-semibold bg-gilt text-gray-950 hover:bg-gilt/90" asChild>
                      <Link href={`/library/${bookOfTheMonth.bookId || bookOfTheMonth.id}`}>
                        <BookOpen className="mr-2 h-5 w-5" />
                        Kitabı incele
                      </Link>
                    </Button>
                  )}
                  <Button size="lg" variant="outline" className="h-12 px-7 text-base font-semibold border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white" onClick={handleShare}>
                    <Share2 className="mr-2 h-5 w-5" />
                    Paylaş
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Active Discussions Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-background">
        <div className="container px-3 sm:px-4">
          <div className="max-w-6xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl md:text-5xl mb-3 text-foreground">
              Forumda bu hafta
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
              Üyelerin en çok konuştuğu başlıklar
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {loadingDiscussions ? (
              // Loading skeleton
              [...Array(6)].map((_, index) => (
                <Card key={index} className="animate-pulse">
                  <CardHeader className="pb-3 p-4 sm:p-6">
                    <div className="h-5 sm:h-6 bg-gray-200 dark:bg-gray-700 rounded mb-2 w-20"></div>
                    <div className="h-5 sm:h-6 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                  </CardHeader>
                  <CardContent className="p-4 sm:p-6">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6"></div>
                  </CardContent>
                </Card>
              ))
            ) : activeDiscussions.length > 0 ? (
              activeDiscussions.map((discussion, index) => {
                const replyCount = discussion._count?.replies || 0
                const createdDate = new Date(discussion.createdAt)
                const now = new Date()
                const diffTime = Math.abs(now.getTime() - createdDate.getTime())
                const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
                const diffHours = Math.floor(diffTime / (1000 * 60 * 60))
                
                let timeAgo = ""
                if (diffDays > 0) {
                  timeAgo = `${diffDays} gün önce`
                } else if (diffHours > 0) {
                  timeAgo = `${diffHours} saat önce`
                } else {
                  timeAgo = "Az önce"
                }

                return (
                  <div key={discussion.id}>
                    <Card className="group overflow-hidden transition-colors duration-200 border hover:border-primary/50 bg-card h-full flex flex-col">
                      <CardHeader className="pb-2 sm:pb-3 p-3 sm:p-4 md:p-6">
                        <div className="flex items-start justify-between mb-2 gap-2">
                          <span className="inline-block px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-bold rounded-full bg-primary dark:bg-primary text-primary-foreground flex-shrink-0">
                            {discussion.category}
                          </span>
                          <div className="flex items-center gap-0.5 sm:gap-1 text-xs text-gray-500 dark:text-gray-400">
                            <MessageCircle className="h-3 w-3" />
                            <span className="font-semibold">{replyCount}</span>
                          </div>
                        </div>
                        <CardTitle className="line-clamp-2 text-sm sm:text-base md:text-lg leading-tight text-gray-900 dark:text-gray-100 group-hover:text-primary dark:group-hover:text-primary transition-colors">
                          {discussion.title}
                        </CardTitle>
                        {discussion.pinned && (
                          <div className="flex items-center gap-1 text-[10px] sm:text-xs text-primary dark:text-primary mt-1">
                            <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-current" />
                            <span>Sabitlenmiş</span>
                          </div>
                        )}
                      </CardHeader>
                      <CardContent className="pb-2 sm:pb-3 p-3 sm:p-4 md:p-6 pt-0 flex-1">
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-3 mb-2 sm:mb-3">
                          {discussion.content}
                        </p>
                        <div className="flex items-center justify-between text-[10px] sm:text-xs">
                          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center text-primary-foreground text-[10px] sm:text-xs font-bold flex-shrink-0">
                              {discussion.user?.name?.charAt(0) || "?"}
                            </div>
                            <span className="font-medium text-gray-700 dark:text-gray-300 truncate">
                              {discussion.user?.name || "Anonim"}
                            </span>
                          </div>
                          <span className="text-gray-500 dark:text-gray-400 flex-shrink-0 ml-2">{timeAgo}</span>
                        </div>
                      </CardContent>
                      <CardFooter className="pt-0 p-3 sm:p-4 md:p-6">
                        <Button 
                          className="w-full h-8 sm:h-9 text-xs sm:text-sm bg-primary hover:bg-primary/90 font-bold text-primary-foreground" 
                          asChild
                        >
                          <Link href={`/forum/${discussion.id}`}>
                            💬 Tartışmaya Katıl
                          </Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </div>
                )
              })
            ) : (
              <div className="col-span-full text-center py-12">
                <MessageCircle className="h-12 w-12 sm:h-16 sm:w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">Henüz tartışma bulunmuyor</p>
              </div>
            )}
          </div>

          <div className="text-center mt-8 sm:mt-10 md:mt-12">
            <Button size="lg" variant="outline" className="font-semibold text-sm sm:text-base h-10 sm:h-11 md:h-12 px-6 sm:px-8" asChild>
              <Link href="/forum">
                Tüm Tartışmaları Gör
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Past Events Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-muted/40 border-t border-border">
        <div className="container px-3 sm:px-4">
          <div className="max-w-6xl mx-auto mb-8 sm:mb-10">
            <h2 className="font-serif font-semibold text-3xl sm:text-4xl md:text-5xl mb-3 text-foreground">
              Geçmiş buluşmalar
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl">
              Daha önce bir araya geldiğimiz etkinlikler
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto">
            {loadingEvents ? (
              // Loading skeleton
              [...Array(3)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-[16/10] bg-gray-200 dark:bg-gray-700 rounded-2xl mb-4"></div>
                  <div className="h-5 sm:h-6 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                </div>
              ))
            ) : pastEvents.length > 0 ? (
              pastEvents.map((event, index) => {
                const eventDate = new Date(event.startDate || event.date)
                const day = eventDate.getDate()
                const month = eventDate.getMonth() + 1
                const year = eventDate.getFullYear()
                const formattedDate = `${day}/${month}/${year}`

                const defaultImage = "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&h=500&fit=crop"

                return (
                  <Link href={`/events/${event.id}`} key={event.id} className="block">
                    <div
                      className="group cursor-pointer h-full"
                    >
                    {/* Event Image */}
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-3 sm:mb-4 shadow-xl">
                      <Image
                        src={event.image || defaultImage}
                        alt={event.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                          <div className="flex items-center gap-2 text-white">
                            <Eye className="h-4 w-4 sm:h-5 sm:w-5" />
                            <span className="text-xs sm:text-sm font-semibold">Detayları Gör</span>
                          </div>
                        </div>
                      </div>
                      {/* Date Badge */}
                      <div className="absolute top-3 left-3 sm:top-4 sm:left-4 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl shadow-lg">
                        <div className="text-xl sm:text-2xl font-black text-primary dark:text-primary">
                          {day}
                        </div>
                        <div className="text-[10px] sm:text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                          {month}/{year}
                        </div>
                      </div>
                    </div>

                    {/* Event Info */}
                    <div className="px-1 sm:px-2">
                      <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 text-gray-900 dark:text-gray-100 group-hover:text-primary dark:group-hover:text-primary transition-colors line-clamp-2">
                        {event.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2 sm:mb-3">
                        {event.description}
                      </p>
                      <div className="flex items-center justify-between text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-3 sm:mb-4">
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3 sm:h-4 sm:w-4" />
                          <span className="font-semibold">
                            {event.attendeeCount !== null && event.attendeeCount !== undefined 
                              ? event.attendeeCount 
                              : (event._count?.rsvps || 0)
                            }
                            {event.maxAttendees && ` / ${event.maxAttendees}`} Katılımcı
                          </span>
                        </div>
                        <div className="flex items-center gap-1 truncate">
                          <Calendar className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                          <span className="truncate">{event.location}</span>
                        </div>
                      </div>
                      
                      {/* Rating Göster - Geçmiş etkinlikler için */}
                      {event.averageRating !== null && (
                        <div className="mb-2 sm:mb-3 p-2 bg-amber-50 dark:bg-amber-950/20 rounded-lg border border-amber-200 dark:border-amber-800">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1 sm:gap-1.5">
                              <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <Star
                                    key={star}
                                    className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                                      star <= Math.round(event.averageRating!)
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300 dark:text-gray-600'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="font-semibold text-xs sm:text-sm text-gray-900 dark:text-gray-100">
                                {event.averageRating.toFixed(1)}
                              </span>
                            </div>
                            <span className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-400">
                              {event.totalRatings} değerlendirme
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  </Link>
                )
              })
            ) : (
              <div className="col-span-full text-center py-12">
                <Calendar className="h-12 w-12 sm:h-16 sm:w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">Henüz tamamlanmış etkinlik bulunmuyor</p>
              </div>
            )}
          </div>

          {pastEvents.length > 0 && (
            <div className="text-center mt-8 sm:mt-10 md:mt-12">
              <Button size="lg" variant="outline" className="border-2 border-primary text-primary hover:bg-primary/10 dark:border-primary dark:text-primary dark:hover:bg-primary/10 font-bold transition-all text-sm sm:text-base h-10 sm:h-11 md:h-12 px-6 sm:px-8" asChild>
                <Link href="/events">
                  Tüm Etkinlikler Sayfasına Git
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      </section>

    </div>
  )
}
