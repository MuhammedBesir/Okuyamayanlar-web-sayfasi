'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search,
  Star,
  BookOpen,
  TrendingUp,
  Calendar,
  User,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface Book {
  id: string;
  title: string;
  author: string;
  description: string | null;
  coverImage: string | null;
  genre: string | null;
  publishedYear: number | null;
  pageCount: number | null;
  available: boolean;
  featured: boolean;
  borrower?: {
    id: string;
    name: string | null;
    email: string;
  } | null;
  _count?: {
    reviews: number;
    readingLists: number;
  };
  averageRating?: number;
}

function LibraryContent() {
  const searchParams = useSearchParams();
  const { data: session } = useSession();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<string>('all'); // "all", "available", "borrowed"
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryExpanded, setCategoryExpanded] = useState(false);
  const [statusExpanded, setStatusExpanded] = useState(false);
  const isAdmin = session?.user?.role === 'ADMIN';

  useEffect(() => {
    fetchBooks();
    // URL'deki search parametresini al
    const urlSearch = searchParams.get('search');
    if (urlSearch) {
      setSearchQuery(urlSearch);
    }
  }, [searchParams]);

  const fetchBooks = async () => {
    try {
      const res = await fetch('/api/books');
      if (res.ok) {
        const data = await res.json();
        console.log('Is Array?', Array.isArray(data));
        // API returns { books: [...] } format
        const booksArray = Array.isArray(data) ? data : data.books || [];
        setBooks(booksArray);
      }
    } catch (error) {
      setBooks([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const genres =
    Array.isArray(books) && books.length > 0
      ? ['all', ...Array.from(new Set(books.filter(b => b.genre).map(b => b.genre!)))]
      : ['all'];

  const filteredBooks = Array.isArray(books)
    ? books.filter((book: Book) => {
        const searchLower = searchQuery.toLocaleLowerCase('tr-TR');
        const matchesSearch =
          book.title.toLocaleLowerCase('tr-TR').includes(searchLower) ||
          book.author.toLocaleLowerCase('tr-TR').includes(searchLower);
        const matchesGenre = selectedGenre === 'all' || book.genre === selectedGenre;
        const matchesAvailability =
          availabilityFilter === 'all' ||
          (availabilityFilter === 'available' && book.available) ||
          (availabilityFilter === 'borrowed' && !book.available);
        return matchesSearch && matchesGenre && matchesAvailability;
      })
    : [];

  if (loading) {
    return (
      <div className="container max-w-7xl px-3 py-4 sm:px-4 sm:py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-10 w-1/3 rounded bg-gray-200 dark:bg-gray-800 sm:h-12"></div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-80 rounded bg-gray-200 dark:bg-gray-800 sm:h-96"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl px-3 py-4 sm:px-4 sm:py-8">
      <div className="mb-4 sm:mb-6 md:mb-8">
        <h1 className="mb-2 bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-2xl font-bold text-transparent sm:mb-3 sm:text-3xl md:mb-4 md:text-4xl lg:text-5xl">
          Kütüphane
        </h1>
        <p className="text-xs text-muted-foreground sm:text-sm md:text-base lg:text-lg">
          Kitap koleksiyonumuzu keşfedin
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3 md:mt-6 md:grid-cols-4 md:gap-4">
          <div className="rounded-lg border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 p-2.5 dark:border-amber-800 dark:from-amber-950/20 dark:to-orange-950/20 sm:p-3 md:p-4">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <BookOpen className="h-4 w-4 text-amber-600 sm:h-5 sm:w-5" />
              <div>
                <p className="text-base font-bold text-amber-700 dark:text-amber-400 sm:text-lg md:text-xl lg:text-2xl">
                  {books.length}
                </p>
                <p className="text-[10px] text-muted-foreground sm:text-xs">Toplam</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 p-2.5 dark:border-blue-800 dark:from-blue-950/20 dark:to-cyan-950/20 sm:p-3 md:p-4">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Star className="h-4 w-4 text-blue-600 sm:h-5 sm:w-5" />
              <div>
                <p className="text-base font-bold text-blue-700 dark:text-blue-400 sm:text-lg md:text-xl lg:text-2xl">
                  {books.filter(b => b.featured).length}
                </p>
                <p className="text-[10px] text-muted-foreground sm:text-xs">Öne Çıkan</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-2.5 dark:border-green-800 dark:from-green-950/20 dark:to-emerald-950/20 sm:p-3 md:p-4">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <TrendingUp className="h-4 w-4 text-green-600 sm:h-5 sm:w-5" />
              <div>
                <p className="text-base font-bold text-green-700 dark:text-green-400 sm:text-lg md:text-xl lg:text-2xl">
                  {books.filter(b => b.available).length}
                </p>
                <p className="text-[10px] text-muted-foreground sm:text-xs">Müsait</p>
              </div>
            </div>
          </div>
          <div className="rounded-lg border border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50 p-2.5 dark:border-purple-800 dark:from-purple-950/20 dark:to-pink-950/20 sm:p-3 md:p-4">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Calendar className="h-4 w-4 text-purple-600 sm:h-5 sm:w-5" />
              <div>
                <p className="text-base font-bold text-purple-700 dark:text-purple-400 sm:text-lg md:text-xl lg:text-2xl">
                  {Math.max(0, genres.length - 1)}
                </p>
                <p className="text-[10px] text-muted-foreground sm:text-xs">Kategori</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6 space-y-3 sm:mb-8 sm:space-y-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-2 h-4 w-4 text-muted-foreground sm:left-3 sm:top-2.5 sm:h-5 sm:w-5 md:top-3" />
          <Input
            placeholder="Kitap veya yazar ara..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="h-9 pl-8 text-sm sm:h-10 sm:pl-9 md:h-11 md:pl-10 md:text-base"
          />
        </div>

        {/* Kompakt Filtre Kartları */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {/* Kategori */}
          <div className="overflow-hidden rounded-lg border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50 dark:border-amber-800/50 dark:from-amber-950/20 dark:to-orange-950/20">
            <button
              onClick={() => setCategoryExpanded(!categoryExpanded)}
              className="flex w-full items-center justify-between p-3 transition-colors hover:bg-amber-100/50 dark:hover:bg-amber-900/20 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-amber-600" />
                <h3 className="text-xs font-bold text-amber-900 dark:text-amber-100 sm:text-sm">
                  Kategori
                </h3>
                <span className="rounded-full bg-amber-200 px-2 py-0.5 text-xs text-amber-600 dark:bg-amber-900/50 dark:text-amber-400">
                  {selectedGenre === 'all' ? 'Tümü' : selectedGenre}
                </span>
              </div>
              {categoryExpanded ? (
                <ChevronUp className="h-4 w-4 text-amber-600" />
              ) : (
                <ChevronDown className="h-4 w-4 text-amber-600" />
              )}
            </button>

            {categoryExpanded && (
              <div className="border-t border-amber-200 p-3 pt-0 dark:border-amber-800/30 sm:p-4">
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {genres.map(genre => (
                    <Button
                      key={genre}
                      variant={selectedGenre === genre ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedGenre(genre)}
                      className={`h-7 rounded-md px-2.5 text-xs font-medium transition-all ${
                        selectedGenre === genre
                          ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-sm hover:from-amber-700 hover:to-orange-700'
                          : 'border-amber-300 bg-white text-amber-700 hover:bg-amber-100 dark:border-amber-700 dark:bg-gray-800 dark:text-amber-300 dark:hover:bg-amber-900/30'
                      }`}
                    >
                      {genre === 'all' ? 'Tümü' : genre}
                    </Button>
                  ))}
                </div>
                <div className="mt-3 border-t border-amber-200 pt-3 dark:border-amber-800/30">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded bg-white p-2 dark:bg-gray-800/50">
                      <div className="font-semibold text-amber-600">
                        {
                          books.filter(b => selectedGenre === 'all' || b.genre === selectedGenre)
                            .length
                        }
                      </div>
                      <div className="text-gray-600 dark:text-gray-400">Kitap</div>
                    </div>
                    <div className="rounded bg-white p-2 dark:bg-gray-800/50">
                      <div className="font-semibold text-amber-600">
                        {Math.max(0, genres.length - 1)}
                      </div>
                      <div className="text-gray-600 dark:text-gray-400">Kategori</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Durum */}
          <div className="overflow-hidden rounded-lg border border-blue-200 bg-gradient-to-br from-blue-50 to-cyan-50 dark:border-blue-800/50 dark:from-blue-950/20 dark:to-cyan-950/20">
            <button
              onClick={() => setStatusExpanded(!statusExpanded)}
              className="flex w-full items-center justify-between p-3 transition-colors hover:bg-blue-100/50 dark:hover:bg-blue-900/20 sm:p-4"
            >
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-600" />
                <h3 className="text-xs font-bold text-blue-900 dark:text-blue-100 sm:text-sm">
                  Durum
                </h3>
                <span className="rounded-full bg-blue-200 px-2 py-0.5 text-xs text-blue-600 dark:bg-blue-900/50 dark:text-blue-400">
                  {availabilityFilter === 'all'
                    ? 'Tümü'
                    : availabilityFilter === 'available'
                      ? 'Müsait'
                      : 'Ödünçte'}
                </span>
              </div>
              {statusExpanded ? (
                <ChevronUp className="h-4 w-4 text-blue-600" />
              ) : (
                <ChevronDown className="h-4 w-4 text-blue-600" />
              )}
            </button>

            {statusExpanded && (
              <div className="border-t border-blue-200 p-3 pt-0 dark:border-blue-800/30 sm:p-4">
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Button
                    variant={availabilityFilter === 'all' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAvailabilityFilter('all')}
                    className={`h-7 rounded-md px-2.5 text-xs font-medium transition-all ${
                      availabilityFilter === 'all'
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm hover:from-blue-700 hover:to-cyan-700'
                        : 'border-blue-300 bg-white text-blue-700 hover:bg-blue-100 dark:border-blue-700 dark:bg-gray-800 dark:text-blue-300 dark:hover:bg-blue-900/30'
                    }`}
                  >
                    Tümü
                  </Button>
                  <Button
                    variant={availabilityFilter === 'available' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAvailabilityFilter('available')}
                    className={`h-7 rounded-md px-2.5 text-xs font-medium transition-all ${
                      availabilityFilter === 'available'
                        ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-sm hover:from-green-700 hover:to-emerald-700'
                        : 'border-green-300 bg-white text-green-700 hover:bg-green-100 dark:border-green-700 dark:bg-gray-800 dark:text-green-300 dark:hover:bg-green-900/30'
                    }`}
                  >
                    Müsait
                  </Button>
                  <Button
                    variant={availabilityFilter === 'borrowed' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAvailabilityFilter('borrowed')}
                    className={`h-7 rounded-md px-2.5 text-xs font-medium transition-all ${
                      availabilityFilter === 'borrowed'
                        ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-sm hover:from-red-700 hover:to-rose-700'
                        : 'border-red-300 bg-white text-red-700 hover:bg-red-100 dark:border-red-700 dark:bg-gray-800 dark:text-red-300 dark:hover:bg-red-900/30'
                    }`}
                  >
                    Ödünçte
                  </Button>
                </div>
                <div className="mt-3 border-t border-blue-200 pt-3 dark:border-blue-800/30">
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded bg-white p-2 dark:bg-gray-800/50">
                      <div className="font-semibold text-blue-600">{books.length}</div>
                      <div className="text-gray-600 dark:text-gray-400">Toplam</div>
                    </div>
                    <div className="rounded bg-white p-2 dark:bg-gray-800/50">
                      <div className="font-semibold text-green-600">
                        {books.filter(b => b.available).length}
                      </div>
                      <div className="text-gray-600 dark:text-gray-400">Müsait</div>
                    </div>
                    <div className="rounded bg-white p-2 dark:bg-gray-800/50">
                      <div className="font-semibold text-red-600">
                        {books.filter(b => !b.available).length}
                      </div>
                      <div className="text-gray-600 dark:text-gray-400">Ödünçte</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
        {filteredBooks.map((book: Book) => (
          <Link key={book.id} href={`/library/${book.id}`} className="block">
            <Card className="group flex h-full cursor-pointer flex-col overflow-hidden transition-all duration-300 hover:shadow-xl">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={
                    book.coverImage ||
                    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400'
                  }
                  alt={book.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <CardHeader className="flex-shrink-0 p-2 pb-1.5 sm:p-3 sm:pb-2 md:p-4 md:pb-3">
                <CardTitle className="line-clamp-2 break-words text-xs transition-colors group-hover:text-amber-600 dark:group-hover:text-amber-500 sm:text-sm md:text-base lg:text-lg">
                  {book.title}
                </CardTitle>
                <CardDescription className="truncate text-[10px] sm:text-xs md:text-sm">
                  {book.author}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-1 p-2 pb-2 sm:space-y-1.5 sm:p-3 sm:pb-3 md:space-y-2 md:p-4 md:pb-4">
                {book.genre && (
                  <span className="inline-block rounded-full bg-amber-100 px-1.5 py-0.5 text-[10px] text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 sm:px-2 sm:py-1 sm:text-xs">
                    {book.genre}
                  </span>
                )}
                {book.featured && (
                  <div className="inline-flex items-center gap-0.5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 dark:bg-amber-900/30 sm:gap-1 sm:px-2 sm:py-1 sm:text-xs">
                    <Star className="h-2.5 w-2.5 fill-current sm:h-3 sm:w-3" />
                    <span className="hidden sm:inline">Öne Çıkan</span>
                  </div>
                )}

                {/* Rating Display */}
                {book._count?.reviews &&
                  book._count.reviews > 0 &&
                  book.averageRating &&
                  book.averageRating > 0 && (
                    <div className="space-y-1">
                      <div className="flex items-center gap-1">
                        {/* 5 Yıldızlı Gösterim */}
                        {[1, 2, 3, 4, 5].map(star => {
                          const rating = book.averageRating || 0;
                          const difference = rating - (star - 1);

                          return (
                            <div
                              key={star}
                              className="relative h-3 w-3 sm:h-3.5 sm:w-3.5 md:h-4 md:w-4"
                            >
                              {difference >= 1 ? (
                                // Tam yıldız
                                <Star className="h-full w-full fill-amber-400 text-amber-400" />
                              ) : difference > 0 ? (
                                // Kısmi yıldız
                                <>
                                  <Star className="absolute h-full w-full fill-gray-300 text-gray-300 dark:fill-gray-600 dark:text-gray-600" />
                                  <div
                                    className="absolute inset-0 overflow-hidden"
                                    style={{ width: `${difference * 100}%` }}
                                  >
                                    <Star className="h-full w-full fill-amber-400 text-amber-400" />
                                  </div>
                                </>
                              ) : (
                                // Boş yıldız
                                <Star className="h-full w-full fill-gray-300 text-gray-300 dark:fill-gray-600 dark:text-gray-600" />
                              )}
                            </div>
                          );
                        })}
                        <span className="ml-1 text-[10px] font-semibold text-gray-900 dark:text-gray-100 sm:text-xs">
                          {book.averageRating.toFixed(1)}
                        </span>
                      </div>
                      <div className="text-[9px] text-gray-500 dark:text-gray-400 sm:text-[10px]">
                        {book._count.reviews} değerlendirme
                      </div>
                    </div>
                  )}

                <div
                  className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-semibold sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-xs md:gap-2 md:px-3 ${
                    book.available
                      ? 'bg-green-100 text-green-700 dark:bg-green-900/30'
                      : 'bg-red-100 text-red-700 dark:bg-red-900/30'
                  }`}
                >
                  <div
                    className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${book.available ? 'bg-green-500' : 'bg-red-500'}`}
                  />
                  {book.available ? 'Müsait' : 'Ödünçte'}
                </div>

                {!book.available && isAdmin && book.borrower && (
                  <div className="rounded-lg border border-blue-200 bg-blue-50 px-2 py-1.5 text-[10px] text-blue-700 dark:border-blue-800 dark:bg-blue-950/30 dark:text-blue-300 sm:px-2.5 sm:py-2 sm:text-xs md:px-3">
                    <div className="mb-0.5 flex items-center gap-1 sm:mb-1 sm:gap-1.5">
                      <User className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                      <span className="font-semibold">Ödünç Alan:</span>
                    </div>
                    <div className="pl-3 sm:pl-3.5 md:pl-4">
                      <div className="truncate font-medium">{book.borrower.name || 'İsimsiz'}</div>
                      <div className="truncate text-[9px] opacity-75 sm:text-[10px]">
                        {book.borrower.email}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>

              <CardFooter className="mt-auto p-2 sm:p-3 md:p-4">
                <Button
                  className="h-7 w-full bg-gradient-to-r from-amber-600 to-orange-600 text-xs hover:from-amber-700 hover:to-orange-700 sm:h-8 sm:text-sm md:h-9"
                  size="sm"
                >
                  Detayları Gör
                </Button>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <div className="py-12 text-center sm:py-16 md:py-20">
          <h3 className="mb-2 text-xl font-bold sm:text-2xl">Sonuç bulunamadı</h3>
          <p className="text-sm text-muted-foreground sm:text-base">
            Farklı bir arama terimi deneyin.
          </p>
        </div>
      )}
    </div>
  );
}

export default function LibraryPage() {
  return (
    <Suspense
      fallback={
        <div className="container max-w-7xl px-3 py-4 sm:px-4 sm:py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-10 w-1/3 rounded bg-gray-200 dark:bg-gray-800 sm:h-12"></div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-80 rounded bg-gray-200 dark:bg-gray-800 sm:h-96"></div>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <LibraryContent />
    </Suspense>
  );
}
