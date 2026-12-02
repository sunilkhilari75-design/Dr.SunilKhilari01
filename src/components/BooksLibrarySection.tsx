import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Search,
  X,
} from 'lucide-react';
import { BOOKS_LIST } from '../data/patentsAndIp';
import type { BookItem } from '../types/portfolio';
import { assetUrl } from '../utils/assetUrl';

export type BookCategory =
  | 'All'
  | 'Coding, Web & Systems'
  | 'Cyber Security & Testing'
  | 'Networks & Data Science'
  | 'Management & Global Studies';

const CATEGORY_FILTERS: Exclude<BookCategory, 'All'>[] = [
  'Coding, Web & Systems',
  'Cyber Security & Testing',
  'Networks & Data Science',
  'Management & Global Studies',
];

export function getBookCategory(book: BookItem): Exclude<BookCategory, 'All'> {
  const title = book.title.toLowerCase();
  if (
    title.includes('python') ||
    title.includes('web technology') ||
    title.includes('digital electronics')
  ) {
    return 'Coding, Web & Systems';
  }
  if (
    title.includes('security') ||
    title.includes('cryptography') ||
    title.includes('testing')
  ) {
    return 'Cyber Security & Testing';
  }
  if (title.includes('network') || title.includes('data science')) {
    return 'Networks & Data Science';
  }
  return 'Management & Global Studies';
}

interface CoverTheme {
  bg: string;
  spine: string;
  titleColor: string;
  metaColor: string;
  accentLine: string;
  isLight: boolean;
}

const BOOK_COVER_THEMES: CoverTheme[] = [
  {
    bg: 'bg-gradient-to-br from-[#641E32] via-[#57192B] to-[#3B101D]',
    spine: 'from-[#320C17] via-[#481525] to-[#280811]',
    titleColor: 'text-[#F8F5F0]',
    metaColor: 'text-[#E9DFC1]',
    accentLine: 'border-[#C69A58]/50',
    isLight: false,
  },
  {
    bg: 'bg-gradient-to-br from-[#481525] via-[#3A101E] to-[#260913]',
    spine: 'from-[#220710] via-[#340E1A] to-[#1A050B]',
    titleColor: 'text-[#F8F5F0]',
    metaColor: 'text-[#E9DFC1]',
    accentLine: 'border-[#B8794B]/55',
    isLight: false,
  },
  {
    bg: 'bg-gradient-to-br from-[#F8F5F0] via-[#F2ECE1] to-[#E6DDD0]',
    spine: 'from-[#641E32] via-[#481525] to-[#3A101E]',
    titleColor: 'text-[#481525]',
    metaColor: 'text-[#641E32]',
    accentLine: 'border-[#B8794B]/55',
    isLight: true,
  },
  {
    bg: 'bg-gradient-to-br from-[#2E2726] via-[#252525] to-[#191616]',
    spine: 'from-[#481525] via-[#641E32] to-[#3A101E]',
    titleColor: 'text-[#F8F5F0]',
    metaColor: 'text-[#C69A58]',
    accentLine: 'border-[#C69A58]/50',
    isLight: false,
  },
  {
    bg: 'bg-gradient-to-br from-[#763729] via-[#641E32] to-[#481525]',
    spine: 'from-[#3B101D] via-[#53192A] to-[#290913]',
    titleColor: 'text-[#F8F5F0]',
    metaColor: 'text-[#E9DFC1]',
    accentLine: 'border-[#C69A58]/55',
    isLight: false,
  },
];

interface Book3DCoverProps {
  book: BookItem;
  compact?: boolean;
  onSelect?: (book: BookItem) => void;
}

export function Book3DCover({
  book,
  compact = false,
  onSelect,
}: Book3DCoverProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const theme = BOOK_COVER_THEMES[(book.sn - 1) % BOOK_COVER_THEMES.length];
  const hasArtwork = Boolean(book.coverImage) && !imageFailed;

  const content = (
    <>
      {/* Soft Ground Shelf Shadow */}
      <div
        aria-hidden="true"
        className="absolute -bottom-2.5 inset-x-3 h-4 rounded-full bg-[#481525]/25 blur-md transition-all duration-300 group-hover:bg-[#481525]/38 group-hover:scale-x-95"
      />

      {/* 3D Book Volume Container */}
      <div className="relative aspect-[3/4] w-full rounded-r-[10px] rounded-l-[3px] overflow-visible transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:[transform:perspective(1000px)_rotateY(-9deg)_rotateX(1.5deg)] motion-reduce:group-hover:transform-none">
        {/* Realistic Multi-Page Cream Fore-Edge on Right */}
        <div
          aria-hidden="true"
          className="absolute top-[5px] bottom-[5px] -right-[6px] w-[7px] rounded-r-[4px] bg-[repeating-linear-gradient(90deg,#F5EFE4_0px,#F5EFE4_1px,#DCD1BE_1.5px,#FAF7F2_2px)] border-y border-r border-[#B8794B]/40 shadow-inner"
        />

        {/* Subtle Bottom Page Bevel */}
        <div
          aria-hidden="true"
          className="absolute -bottom-[3px] left-[12px] right-[1px] h-[4px] rounded-br-[4px] bg-gradient-to-r from-[#D9CEBC] via-[#EFE7DA] to-[#D4C7B2] border-b border-r border-[#B8794B]/30"
        />

        {/* Main Hardcover Front Board */}
        <div
          className={`relative h-full w-full rounded-r-[10px] rounded-l-[3px] overflow-hidden border ${
            hasArtwork
              ? 'border-[#C69A58]/45 bg-[#12070C]'
              : theme.isLight
                ? 'border-[#B8794B]/45 ' + theme.bg
                : 'border-[#C69A58]/35 ' + theme.bg
          } shadow-[0_14px_26px_-8px_rgba(32,12,20,0.42)] flex flex-col justify-between ${
            compact ? 'p-2.5 pl-4' : 'p-3 pl-[18px]'
          }`}
        >
          {/* Individual Cover Artwork Image */}
          {hasArtwork && book.coverImage && (
            <>
              <img
                src={assetUrl(book.coverImage)}
                alt={`${book.title} cover art`}
                width={450}
                height={600}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setImageFailed(true)}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              {/* Measured Contrast Scrims Keeping Center Artwork Clear */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#090612]/90 via-[#090612]/15 via-44% to-[#090612]/95"
              />
            </>
          )}

          {/* Bound Left Spine Strip & Copper Foil Crease */}
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 left-0 z-10 ${
              compact ? 'w-3' : 'w-3.5'
            } bg-gradient-to-r ${
              hasArtwork
                ? 'from-[#2A0B16] via-[#481525] to-[#1A060D]'
                : theme.spine
            }`}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 z-10 ${
              compact ? 'left-3' : 'left-3.5'
            } w-[1.5px] bg-[#C69A58]/70 shadow-[1px_0_4px_rgba(0,0,0,0.45)]`}
          />

          {/* Subtle Hardcover Surface Sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12]"
          />

          {/* Inner Editorial Framing Plate */}
          <div
            className={`relative z-20 h-full w-full rounded-r-[5px] border ${
              hasArtwork ? 'border-[#C69A58]/45' : theme.accentLine
            } flex flex-col justify-between ${
              compact ? 'p-2' : 'p-2.5'
            }`}
          >
            {/* Top Publisher Imprint & Publication Year */}
            <div className="flex items-start justify-between gap-1.5">
              <span
                className={`text-[8px] font-semibold uppercase tracking-[0.11em] leading-tight truncate max-w-[96px] drop-shadow-sm ${
                  hasArtwork ? 'text-[#E9DFC1]' : theme.metaColor
                }`}
              >
                {book.shortPublisher}
              </span>
              <span
                className={`font-mono text-[8.5px] font-semibold tabular-nums shrink-0 drop-shadow-sm ${
                  hasArtwork ? 'text-[#C69A58]' : theme.metaColor
                }`}
              >
                {book.shortYear}
              </span>
            </div>

            {/* Bottom-Weighted Title & Author Plate */}
            <div className="mt-auto pt-4 text-center">
              <div
                aria-hidden="true"
                className="mx-auto mb-1.5 flex items-center justify-center gap-1.5 opacity-90"
              >
                <span className="h-[1px] w-3.5 bg-[#C69A58]" />
                <BookOpen className="w-2.5 h-2.5 text-[#C69A58]" />
                <span className="h-[1px] w-3.5 bg-[#C69A58]" />
              </div>

              <p
                className={`font-editorial font-bold leading-snug tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.92)] line-clamp-3 ${
                  compact ? 'text-[10.5px]' : 'text-[13px]'
                } ${hasArtwork ? 'text-[#F8F5F0]' : theme.titleColor}`}
              >
                {book.title}
              </p>

              <p
                className={`mt-1.5 pt-1 border-t border-[#C69A58]/30 text-[7.5px] font-semibold tracking-[0.12em] uppercase drop-shadow-sm ${
                  hasArtwork ? 'text-[#E9DFC1]' : theme.metaColor
                }`}
              >
                Dr. Sunil Khilari
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (!onSelect) {
    return (
      <div
        className={`relative block mx-auto ${
          compact ? 'w-[138px]' : 'w-[166px] sm:w-[178px]'
        }`}
      >
        {content}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(book)}
      aria-label={`Inspect bibliographic details for ${book.title} (${book.publisher}, ${book.year})`}
      className={`group relative block text-left focus-visible:outline-2 focus-visible:outline-[#641E32] ${
        compact ? 'w-[138px]' : 'w-[166px] sm:w-[178px]'
      } mx-auto cursor-pointer`}
    >
      {content}
    </button>
  );
}

interface BooksLibrarySectionProps {
  onOpenDirectoryBooks?: () => void;
}

export function BooksLibrarySection({
  onOpenDirectoryBooks,
}: BooksLibrarySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<BookCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllBooks, setShowAllBooks] = useState(false);
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);

  useEffect(() => {
    if (!selectedBook) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedBook(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedBook]);

  const categoryCounts = useMemo(() => {
    const counts: Record<BookCategory, number> = {
      All: BOOKS_LIST.length,
      'Coding, Web & Systems': 0,
      'Cyber Security & Testing': 0,
      'Networks & Data Science': 0,
      'Management & Global Studies': 0,
    };
    for (const book of BOOKS_LIST) {
      counts[getBookCategory(book)] += 1;
    }
    return counts;
  }, []);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOOKS_LIST.filter((book) => {
      const catMatch =
        selectedCategory === 'All' || getBookCategory(book) === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        book.publisher.toLowerCase().includes(q) ||
        book.shortPublisher.toLowerCase().includes(q) ||
        book.year.toLowerCase().includes(q) ||
        book.isbn.toLowerCase().includes(q) ||
        book.audience.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const isFiltered = selectedCategory !== 'All' || searchQuery.trim().length > 0;
  const visibleBooks =
    showAllBooks || isFiltered ? filteredBooks : filteredBooks.slice(0, 8);

  const handleFeaturedClick = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setShowAllBooks(false);
  };

  const handleViewAllBooksClick = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setShowAllBooks(true);
  };

  const isFeaturedActive =
    selectedCategory === 'All' && !showAllBooks && searchQuery.trim() === '';
  const isViewAllActive =
    selectedCategory === 'All' && showAllBooks && searchQuery.trim() === '';

  return (
    <section
      id="books"
      className="scroll-mt-24 py-14 lg:py-20 bg-[#F8F5F0] border-b border-[#B8794B]/20"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Author's Library Header */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8794B]">
            Author&apos;s Library · {BOOKS_LIST.length} Published Titles
          </p>
          <h2 className="mt-2 font-editorial font-bold text-3xl sm:text-4xl text-[#481525]">
            Books that shaped university syllabi
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#252525]/80 leading-relaxed">
            Reference textbooks and academic monographs prescribed across MCA,
            MBA-IT, MPM, and B.Sc. IT curricula (2005–2025).
          </p>
        </div>

        {/* Structured Filter & Search Toolbar */}
        <div className="mt-8 rounded-2xl bg-[#FFFFFF] border border-[#B8794B]/25 shadow-[0_8px_24px_rgba(72,21,37,0.05)] p-4 sm:p-5">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
            {/* Filter Controls including explicit "View All Books" button */}
            <div
              role="group"
              aria-label="Filter books by library view or subject category"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={handleFeaturedClick}
                aria-pressed={isFeaturedActive}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[40px] cursor-pointer ${
                  isFeaturedActive
                    ? 'bg-[#641E32] text-[#F8F5F0] shadow-xs'
                    : 'bg-[#F8F5F0] text-[#252525] border border-[#B8794B]/25 hover:border-[#641E32]/50 hover:text-[#641E32]'
                }`}
              >
                Featured{' '}
                <span
                  className={`ml-1 font-mono text-[11px] tabular-nums ${
                    isFeaturedActive ? 'text-[#E9DFC1]' : 'text-[#B8794B]'
                  }`}
                >
                  (8)
                </span>
              </button>

              <button
                type="button"
                onClick={handleViewAllBooksClick}
                aria-pressed={isViewAllActive}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[40px] cursor-pointer ${
                  isViewAllActive
                    ? 'bg-[#641E32] text-[#F8F5F0] shadow-xs'
                    : 'bg-[#F8F5F0] text-[#252525] border border-[#B8794B]/25 hover:border-[#641E32]/50 hover:text-[#641E32]'
                }`}
              >
                View All Books{' '}
                <span
                  className={`ml-1 font-mono text-[11px] tabular-nums ${
                    isViewAllActive ? 'text-[#E9DFC1]' : 'text-[#B8794B]'
                  }`}
                >
                  ({BOOKS_LIST.length})
                </span>
              </button>

              {CATEGORY_FILTERS.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[40px] cursor-pointer ${
                      isActive
                        ? 'bg-[#641E32] text-[#F8F5F0] shadow-xs'
                        : 'bg-[#F8F5F0] text-[#252525] border border-[#B8794B]/25 hover:border-[#641E32]/50 hover:text-[#641E32]'
                    }`}
                  >
                    {category}{' '}
                    <span
                      className={`ml-1 font-mono text-[11px] tabular-nums ${
                        isActive ? 'text-[#E9DFC1]' : 'text-[#B8794B]'
                      }`}
                    >
                      ({categoryCounts[category]})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <div className="relative w-full xl:w-72 shrink-0">
              <Search
                className="w-4 h-4 text-[#B8794B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="books-library-search" className="sr-only">
                Search books by title, publisher, year, or ISBN
              </label>
              <input
                id="books-library-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, publisher, ISBN..."
                className="w-full pl-10 pr-9 py-2 rounded-lg bg-[#F8F5F0] border border-[#B8794B]/30 text-sm text-[#252525] placeholder:text-[#252525]/50 focus:border-[#641E32] focus:bg-white transition-colors min-h-[40px]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear book search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#641E32] hover:text-[#481525] p-1"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-[#B8794B]/15 flex flex-wrap items-center justify-between gap-2 text-xs text-[#252525]/75">
            <span>
              Showing{' '}
              <strong className="font-mono text-[#481525] tabular-nums">
                {visibleBooks.length}
              </strong>{' '}
              of{' '}
              <strong className="font-mono text-[#481525] tabular-nums">
                {filteredBooks.length}
              </strong>{' '}
              published books
            </span>
            <span className="text-[11.5px] text-[#641E32] font-medium">
              Select any hardcover edition to inspect full bibliographic details &amp; ISBN
            </span>
          </div>
        </div>

        {/* Responsive Uniform 3D Book-Cover Grid */}
        {visibleBooks.length === 0 ? (
          <div className="mt-8 rounded-2xl bg-[#FFFFFF] border border-[#B8794B]/25 p-10 text-center">
            <p className="font-editorial text-lg font-semibold text-[#481525]">
              No books match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#252525]/75">
              Clear the search term or select View All Books to browse the complete shelf.
            </p>
            <button
              type="button"
              onClick={handleViewAllBooksClick}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#641E32] text-[#F8F5F0] text-xs font-semibold hover:bg-[#481525] transition-colors min-h-[40px] cursor-pointer"
            >
              View All Books ({BOOKS_LIST.length})
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {visibleBooks.map((book) => {
              const category = getBookCategory(book);
              return (
                <article
                  key={book.sn}
                  className="group flex flex-col h-full rounded-2xl bg-[#FFFFFF] border border-[#B8794B]/22 shadow-[0_8px_22px_rgba(72,21,37,0.05)] hover:shadow-[0_16px_36px_rgba(72,21,37,0.12)] hover:border-[#B8794B]/45 transition-all duration-300 overflow-hidden"
                >
                  {/* Sculpted 3D Book Shelf Plinth */}
                  <div className="relative bg-gradient-to-b from-[#F4ECE0] via-[#F8F5F0] to-[#EDE3D3] border-b border-[#B8794B]/18 pt-7 pb-6 px-5 flex items-center justify-center">
                    <Book3DCover book={book} onSelect={setSelectedBook} />
                  </div>

                  {/* Uniform Structured Bibliographic Plate */}
                  <div className="flex-1 p-5 flex flex-col justify-between text-left">
                    <div>
                      <p className="text-[11px] font-semibold text-[#B8794B] tracking-wide">
                        <span className="font-mono tabular-nums text-[#641E32]">
                          No. {String(book.sn).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-[#B8794B]/60">
                          ·
                        </span>
                        <span>{category}</span>
                      </p>

                      <h3 className="mt-1.5 font-editorial font-bold text-[17px] text-[#252525] leading-snug">
                        <button
                          type="button"
                          onClick={() => setSelectedBook(book)}
                          className="text-left hover:text-[#641E32] transition-colors cursor-pointer"
                        >
                          {book.title}
                        </button>
                      </h3>

                      <p className="mt-1.5 text-[13px] font-semibold text-[#641E32] leading-snug">
                        {book.publisher}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[#B8794B]/15 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#252525]/80">
                        <span className="font-mono font-semibold text-[#B8794B] tabular-nums">
                          {book.year}
                        </span>
                        <span className="font-mono text-[11px] text-[#481525] tabular-nums truncate">
                          ISBN {book.isbn}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <p className="text-[11.5px] text-[#252525]/70 leading-snug line-clamp-1">
                          {book.audience}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSelectedBook(book)}
                          className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#641E32] hover:text-[#481525] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Details</span>
                          <ArrowRight className="w-3 h-3" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* View All Books / ISBN Directory Action Row */}
        <div className="mt-10 pt-6 border-t border-[#B8794B]/20 flex flex-wrap items-center justify-center gap-4">
          {!isFiltered && filteredBooks.length > 8 && (
            <button
              type="button"
              onClick={() => setShowAllBooks((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#641E32] text-[#F8F5F0] text-sm font-semibold shadow-sm hover:bg-[#481525] transition-colors min-h-[44px] cursor-pointer"
            >
              <span>
                {showAllBooks
                  ? 'Show Featured 8 Books'
                  : `View All Books (${BOOKS_LIST.length})`}
              </span>
              {showAllBooks ? (
                <ChevronUp className="w-4 h-4 text-[#C69A58]" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#C69A58]" aria-hidden="true" />
              )}
            </button>
          )}

          {onOpenDirectoryBooks && (
            <button
              type="button"
              onClick={onOpenDirectoryBooks}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#B8794B]/45 bg-[#FFFFFF] text-[#481525] text-sm font-semibold hover:border-[#641E32] hover:bg-[#641E32]/5 transition-colors min-h-[44px] cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#B8794B]" aria-hidden="true" />
              <span>Open Complete ISBN Directory</span>
            </button>
          )}
        </div>
      </div>

      {/* Book Bibliographic Detail Modal */}
      {selectedBook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-detail-modal-title"
          className="fixed inset-0 z-50 bg-[#252525]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#F8F5F0] border border-[#B8794B]/35 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#481525] px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#C69A58]">
                  Book #{String(selectedBook.sn).padStart(2, '0')} · Verified Curriculum Title
                </p>
                <h3
                  id="book-detail-modal-title"
                  className="font-editorial font-bold text-xl text-[#F8F5F0] mt-0.5"
                >
                  {selectedBook.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBook(null)}
                aria-label="Close book details"
                className="w-9 h-9 rounded-full bg-white/10 text-[#F8F5F0] hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="shrink-0">
                <Book3DCover book={selectedBook} compact />
              </div>

              <dl className="w-full space-y-3 text-sm">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8794B]">
                    Publisher
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[#481525]">
                    {selectedBook.publisher}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8794B]">
                      Publication Year
                    </dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#252525] tabular-nums">
                      {selectedBook.year}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8794B]">
                      ISBN / Edition
                    </dt>
                    <dd className="mt-0.5 font-mono text-[#252525] tabular-nums">
                      {selectedBook.isbn}
                    </dd>
                  </div>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8794B]">
                    Academic Programme &amp; Subject Area
                  </dt>
                  <dd className="mt-0.5 text-[#252525]">
                    {selectedBook.audience} ({getBookCategory(selectedBook)})
                  </dd>
                </div>

                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B8794B]">
                    Author Attribution
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#481525]">
                    Dr. Sunil Khilari
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
