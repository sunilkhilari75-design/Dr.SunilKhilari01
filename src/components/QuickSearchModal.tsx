import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  BriefcaseBusiness,
  ExternalLink,
  FileText,
  HeartHandshake,
  Lightbulb,
  MessageSquareQuote,
  Search,
  UserCheck,
  X,
} from 'lucide-react';
import {
  COMMUNITY_MOMENTS,
  STUDENT_TESTIMONIALS,
} from '../data/communityAndTestimonials';
import {
  BOOKS_LIST,
  CONSULTANCY_PROJECTS,
  PATENTS_LIST,
} from '../data/patentsAndIp';
import { ACADEMIC_PROFILES } from '../data/profile';
import { PUBLICATIONS_LIST, getSafeExternalUrl } from '../data/publications';
import type { NavSectionId } from '../types/portfolio';
import type { PortfolioTab } from './ResearchAndPublicationsSection';

type ResultCategory =
  | 'All'
  | 'Papers'
  | 'Patents'
  | 'Books'
  | 'Grants'
  | 'Testimonials'
  | 'Community'
  | 'Profiles';

interface SearchEntry {
  id: string;
  category: Exclude<ResultCategory, 'All'>;
  title: string;
  subtitle: string;
  meta: string;
  searchText: string;
  externalUrl?: string;
  targetSection?: NavSectionId;
  targetTab?: PortfolioTab;
}

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToDirectory: (tab: PortfolioTab, query?: string) => void;
  onNavigateSection: (sectionId: NavSectionId) => void;
}

const CATEGORIES: ResultCategory[] = [
  'All',
  'Papers',
  'Patents',
  'Books',
  'Grants',
  'Testimonials',
  'Community',
  'Profiles',
];

const CATEGORY_ICONS = {
  Papers: FileText,
  Patents: Lightbulb,
  Books: BookOpen,
  Grants: BriefcaseBusiness,
  Testimonials: MessageSquareQuote,
  Community: HeartHandshake,
  Profiles: UserCheck,
} as const;

export function QuickSearchModal({
  isOpen,
  onClose,
  onJumpToDirectory,
  onNavigateSection,
}: QuickSearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ResultCategory>('All');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allEntries = useMemo<SearchEntry[]>(() => {
    const paperEntries: SearchEntry[] = PUBLICATIONS_LIST.map((pub) => ({
      id: `pub-${pub.id}`,
      category: 'Papers',
      title: pub.title,
      subtitle: pub.venue,
      meta: `${pub.indexing ?? 'Peer Reviewed'} · ${pub.year} · ${pub.topic}`,
      searchText: `${pub.title} ${pub.venue} ${pub.topic} ${pub.indexing ?? ''} ${pub.doi ?? ''} ${pub.issnOrIsbn} ${pub.year}`.toLowerCase(),
      externalUrl: getSafeExternalUrl(pub.primaryUrl),
      targetTab: 'publications',
    }));

    const patentEntries: SearchEntry[] = PATENTS_LIST.map((pat) => ({
      id: `pat-${pat.sn}`,
      category: 'Patents',
      title: pat.title,
      subtitle: `${pat.field} · ${pat.country}`,
      meta: `${pat.status} · ${pat.patentNo} · ${pat.date}`,
      searchText: `${pat.title} ${pat.patentNo} ${pat.country} ${pat.field} ${pat.status} ${pat.date}`.toLowerCase(),
      targetTab: 'patents',
    }));

    const bookEntries: SearchEntry[] = BOOKS_LIST.map((book) => ({
      id: `book-${book.sn}`,
      category: 'Books',
      title: book.title,
      subtitle: `${book.publisher} · ${book.audience}`,
      meta: `${book.year} · ISBN ${book.isbn}`,
      searchText: `${book.title} ${book.publisher} ${book.isbn} ${book.audience} ${book.year}`.toLowerCase(),
      targetSection: 'books' as NavSectionId,
      targetTab: 'books',
    }));

    const grantEntries: SearchEntry[] = CONSULTANCY_PROJECTS.map((proj) => ({
      id: `grant-${proj.sn}`,
      category: 'Grants',
      title: proj.title,
      subtitle: `${proj.body} · ${proj.details}`,
      meta: `${proj.grant} · ${proj.year}`,
      searchText: `${proj.title} ${proj.body} ${proj.details} ${proj.grant} ${proj.year}`.toLowerCase(),
      targetTab: 'grants',
    }));

    const profileEntries: SearchEntry[] = ACADEMIC_PROFILES.map((prof) => ({
      id: `prof-${prof.id}`,
      category: 'Profiles',
      title: prof.platform,
      subtitle: `${prof.identifierLabel}: ${prof.identifierValue}`,
      meta: prof.category,
      searchText: `${prof.platform} ${prof.identifierValue} ${prof.category}`.toLowerCase(),
      externalUrl: getSafeExternalUrl(prof.url),
    }));

    const testimonialEntries: SearchEntry[] = STUDENT_TESTIMONIALS.map((item) => ({
      id: `test-${item.id}`,
      category: 'Testimonials',
      title: `${item.author} — ${item.contextLabel}`,
      subtitle: item.quote,
      meta: `${item.channel} · ${item.role}`,
      searchText: `${item.author} ${item.role} ${item.contextLabel} ${item.quote} ${item.translationNote ?? ''} ${item.channel}`.toLowerCase(),
      targetSection: 'testimonials',
    }));

    const communityEntries: SearchEntry[] = COMMUNITY_MOMENTS.map((item) => ({
      id: `comm-${item.id}`,
      category: 'Community',
      title: item.title,
      subtitle: item.caption,
      meta: `${item.theme} · ${item.location}`,
      searchText: `${item.title} ${item.caption} ${item.theme} ${item.location} ${item.year ?? ''}`.toLowerCase(),
      targetSection: 'student-community',
    }));

    return [
      ...paperEntries,
      ...patentEntries,
      ...bookEntries,
      ...grantEntries,
      ...testimonialEntries,
      ...communityEntries,
      ...profileEntries,
    ];
  }, []);

  const filteredResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries
      .filter((entry) => {
        if (selectedCategory !== 'All' && entry.category !== selectedCategory) {
          return false;
        }
        if (!q) return true;
        return entry.searchText.includes(q);
      })
      .slice(0, 18);
  }, [allEntries, query, selectedCategory]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSelectEntry = (entry: SearchEntry) => {
    onClose();
    if (entry.targetTab) {
      onJumpToDirectory(entry.targetTab, query.trim() || undefined);
      return;
    }
    if (entry.targetSection) {
      onNavigateSection(entry.targetSection);
      return;
    }
    if (entry.externalUrl) {
      window.open(entry.externalUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-search-title"
      className="fixed inset-0 z-50 bg-[#090D26]/80 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 pt-12 sm:pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-[#FAF8F4] border border-[#C69A58]/40 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#0B1D48] px-5 py-3.5 flex items-center justify-between gap-4 border-b border-[#C69A58]/30">
          <div>
            <h2
              id="quick-search-title"
              className="text-sm font-bold text-[#FAF8F4]"
            >
              Quick Academic &amp; Patent Finder
            </h2>
            <p className="text-[11px] text-[#E6DFC1]/85">
              Search 76 papers, 23 patents, 15 books, 12 grants, 21 testimonials, and verified IDs
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick search"
            className="w-8 h-8 rounded-lg bg-white/10 text-[#FAF8F4] hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 bg-[#FFFFFF] border-b border-[#E6DFD3] space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#0B1D48] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="global-academic-search" className="sr-only">
              Search academic records
            </label>
            <input
              ref={inputRef}
              id="global-academic-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try: Scopus, IoT agriculture, UK patent, Python, AICTE, ORCID..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#D8CFC2] bg-[#FAF8F4] text-sm text-[#0F172A] placeholder:text-slate-500 min-h-[44px]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-[#481525]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Filter quick search by record type"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors min-h-[34px] ${
                  selectedCategory === category
                    ? 'bg-[#0B1D48] text-[#FAF8F4]'
                    : 'bg-[#FAF8F4] text-slate-700 border border-[#E6DFD3] hover:border-[#B8794B]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="max-h-[54vh] overflow-y-auto divide-y divide-[#E6DFD3] bg-[#FFFFFF]">
          {filteredResults.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-600">
              No matching records found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredResults.map((entry) => {
              const Icon = CATEGORY_ICONS[entry.category];
              return (
                <div
                  key={entry.id}
                  className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-[#FAF8F4] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => handleSelectEntry(entry)}
                    className="flex items-start gap-3 text-left min-w-0 flex-1"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#FAF8F4] border border-[#E6DFD3] text-[#481525] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-[#B8794B] tabular-nums">
                        {entry.category} · {entry.meta}
                      </p>
                      <p className="text-sm font-semibold text-[#0F172A] leading-snug line-clamp-1">
                        {entry.title}
                      </p>
                      <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                        {entry.subtitle}
                      </p>
                    </div>
                  </button>

                  {entry.externalUrl && (
                    <a
                      href={entry.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open external link for ${entry.title}`}
                      className="p-2 rounded-lg border border-[#E6DFD3] text-[#0B1D48] hover:bg-[#0B1D48] hover:text-white transition-colors shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div className="px-5 py-2.5 bg-[#FAF8F4] border-t border-[#E6DFD3] flex items-center justify-between text-[11px] text-slate-600">
          <span>Click any item to inspect in the full directory</span>
          <span className="font-mono hidden sm:inline">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
