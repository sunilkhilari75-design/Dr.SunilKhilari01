import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Check,
  Copy,
  Copyright,
  ExternalLink,
  Factory,
  FileDown,
  FileText,
  GraduationCap,
  Landmark,
  Laptop,
  Lightbulb,
  Network,
  Search,
  ShieldCheck,
  Sprout,
  X,
} from 'lucide-react';
import {
  BOOKS_LIST,
  CONSULTANCY_PROJECTS,
  COPYRIGHTS_LIST,
  PATENTS_LIST,
  TRADEMARKS_LIST,
} from '../data/patentsAndIp';
import {
  ACADEMIC_PROFILES,
  FEATURED_GRANTED_PATENTS,
  FUNDING_PARTNERS,
  GRANTS_CHART_DATA,
  PAPERS_BY_PERIOD,
  PATENTS_BY_COUNTRY,
  PROFILE,
  RESEARCH_FOCUS_AREAS,
  SELECTED_PUBLICATIONS,
} from '../data/profile';
import {
  PUBLICATIONS_LIST,
  getSafeExternalUrl,
} from '../data/publications';
import type {
  IndexingSource,
  PatentItem,
  PublicationItem,
  PublicationType,
  ResearchTopic,
} from '../types/portfolio';
import { assetUrl } from '../utils/assetUrl';
import { SafeImage } from './SafeImage';
import { Book3DCover, BooksLibrarySection } from './BooksLibrarySection';

export type PortfolioTab =
  | 'publications'
  | 'patents'
  | 'books'
  | 'ip'
  | 'grants';

interface ResearchAndPublicationsSectionProps {
  activeTab: PortfolioTab;
  onTabChange: (tab: PortfolioTab) => void;
  selectedTopic: ResearchTopic;
  onTopicChange: (topic: ResearchTopic) => void;
  onSelectResearchTopic: (topic: ResearchTopic) => void;
}

const TOPICS: ResearchTopic[] = [
  'All',
  'AI & IoT',
  'Smart Agriculture',
  'Data Science & BI',
  'Cyber Security',
  'Knowledge Management',
  'Digital Education',
];

const PUBLICATION_TYPES: PublicationType[] = [
  'All',
  'Research Paper',
  'Book Chapter',
  'Conference Publication',
];

const RESEARCH_DOMAIN_ICONS = {
  'AI & IoT': Brain,
  'Smart Agriculture': Sprout,
  'Data Science & BI': BarChart3,
  'Cyber Security': ShieldCheck,
  'Knowledge Management': Network,
  'Digital Education': Laptop,
} as const;

const PARTNER_ICONS = {
  Government: Landmark,
  Industry: Factory,
  Academia: GraduationCap,
} as const;

function PatentsDonutChart() {
  const total = PATENTS_BY_COUNTRY.reduce((sum, item) => sum + item.count, 0);
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  let accumulated = 0;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-64 h-64">
        <svg
          viewBox="0 0 240 240"
          className="w-full h-full -rotate-90"
          role="img"
          aria-label="Patents by country: India 17, UK 3, Germany 2, Australia 1"
        >
          {PATENTS_BY_COUNTRY.map((segment) => {
            const fraction = segment.count / total;
            const dash = fraction * circumference;
            const gap = circumference - dash;
            const offset = -accumulated * circumference;
            accumulated += fraction;
            return (
              <circle
                key={segment.country}
                cx="120"
                cy="120"
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth="44"
                strokeDasharray={`${Math.max(0, dash - 2)} ${gap + 2}`}
                strokeDashoffset={offset}
              />
            );
          })}
          <circle cx="120" cy="120" r="56" fill="#FFFFFF" />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="font-display font-bold text-3xl text-[#4C1D95] tabular-nums">
            {total}
          </span>
          <span className="text-[11px] font-medium text-[#475569]">
            4 Countries
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#0F172A]">
        {PATENTS_BY_COUNTRY.map((item) => (
          <div key={item.country} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-xs shrink-0"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            <span className="font-medium">
              {item.country} ({item.count})
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 text-center text-xs sm:text-[13px] font-bold text-[#4C1D95]">
        13 granted · 10 published · 6 copyrights · 1+ trademarks
      </p>
    </div>
  );
}

const INDEXING_PRIORITY: Record<string, number> = {
  Scopus: 0,
  WoS: 1,
  'UGC-CARE': 2,
  'Peer Reviewed': 3,
};

export function ResearchAndPublicationsSection({
  activeTab,
  onTabChange,
  selectedTopic,
  onTopicChange,
  onSelectResearchTopic,
}: ResearchAndPublicationsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPubType, setSelectedPubType] = useState<PublicationType>('All');
  const [selectedIndexing, setSelectedIndexing] = useState<'All' | IndexingSource>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [patentCountryFilter, setPatentCountryFilter] = useState<string>('All');
  const [patentStatusFilter, setPatentStatusFilter] = useState<string>('All');
  const [showAllRows, setShowAllRows] = useState(false);

  const [selectedPublication, setSelectedPublication] =
    useState<PublicationItem | null>(null);
  const [selectedPatent, setSelectedPatent] = useState<PatentItem | null>(null);
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [copiedProfileId, setCopiedProfileId] = useState<string | null>(null);

  const modalCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const availableYears = useMemo(() => {
    const years = Array.from(new Set(PUBLICATIONS_LIST.map((p) => p.year))).sort(
      (a, b) => b - a,
    );
    return years.map(String);
  }, []);

  const patentCountries = useMemo(() => {
    return ['All', ...Array.from(new Set(PATENTS_LIST.map((p) => p.country)))];
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPublications = useMemo(() => {
    const matched = PUBLICATIONS_LIST.filter((pub) => {
      const matchesTopic = selectedTopic === 'All' || pub.topic === selectedTopic;
      const matchesType =
        selectedPubType === 'All' || pub.pubType === selectedPubType;
      const matchesIndexing =
        selectedIndexing === 'All' || pub.indexing === selectedIndexing;
      const matchesYear =
        selectedYear === 'All' || String(pub.year) === selectedYear;
      const matchesQuery =
        !normalizedQuery ||
        pub.title.toLowerCase().includes(normalizedQuery) ||
        pub.venue.toLowerCase().includes(normalizedQuery) ||
        (pub.publisher && pub.publisher.toLowerCase().includes(normalizedQuery)) ||
        (pub.indexing && pub.indexing.toLowerCase().includes(normalizedQuery)) ||
        (pub.doi && pub.doi.toLowerCase().includes(normalizedQuery)) ||
        pub.issnOrIsbn.toLowerCase().includes(normalizedQuery) ||
        String(pub.year).includes(normalizedQuery);
      return (
        matchesTopic &&
        matchesType &&
        matchesIndexing &&
        matchesYear &&
        matchesQuery
      );
    });

    return [...matched].sort((a, b) => {
      const rankA = INDEXING_PRIORITY[a.indexing ?? 'Peer Reviewed'] ?? 9;
      const rankB = INDEXING_PRIORITY[b.indexing ?? 'Peer Reviewed'] ?? 9;
      if (rankA !== rankB) return rankA - rankB;
      return a.id - b.id;
    });
  }, [selectedTopic, selectedPubType, selectedIndexing, selectedYear, normalizedQuery]);

  const filteredPatents = useMemo(() => {
    return PATENTS_LIST.filter((pat) => {
      const matchesCountry =
        patentCountryFilter === 'All' || pat.country === patentCountryFilter;
      const matchesStatus =
        patentStatusFilter === 'All' || pat.status === patentStatusFilter;
      const matchesQuery =
        !normalizedQuery ||
        pat.title.toLowerCase().includes(normalizedQuery) ||
        pat.patentNo.toLowerCase().includes(normalizedQuery) ||
        pat.country.toLowerCase().includes(normalizedQuery) ||
        pat.field.toLowerCase().includes(normalizedQuery) ||
        pat.status.toLowerCase().includes(normalizedQuery);
      return matchesCountry && matchesStatus && matchesQuery;
    });
  }, [patentCountryFilter, patentStatusFilter, normalizedQuery]);

  const filteredBooks = useMemo(() => {
    return BOOKS_LIST.filter((book) => {
      if (!normalizedQuery) return true;
      return (
        book.title.toLowerCase().includes(normalizedQuery) ||
        book.publisher.toLowerCase().includes(normalizedQuery) ||
        book.isbn.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [normalizedQuery]);

  const filteredGrants = useMemo(() => {
    return CONSULTANCY_PROJECTS.filter((proj) => {
      if (!normalizedQuery) return true;
      return (
        proj.title.toLowerCase().includes(normalizedQuery) ||
        proj.body.toLowerCase().includes(normalizedQuery) ||
        proj.details.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [normalizedQuery]);

  const visiblePublications = showAllRows
    ? filteredPublications
    : filteredPublications.slice(0, 10);

  const visiblePatents = showAllRows
    ? filteredPatents
    : filteredPatents.slice(0, 10);

  const openPublicationModal = (pub: PublicationItem) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setCopiedCitation(false);
    setSelectedPublication(pub);
  };

  const openPatentModal = (pat: PatentItem) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setSelectedPatent(pat);
  };

  const closeDetailModal = () => {
    setSelectedPublication(null);
    setSelectedPatent(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (!selectedPublication && !selectedPatent) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modalCloseRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDetailModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedPublication, selectedPatent]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedPubType('All');
    setSelectedIndexing('All');
    setSelectedYear('All');
    setPatentCountryFilter('All');
    setPatentStatusFilter('All');
    onTopicChange('All');
  };

  const handleCopyProfileId = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedProfileId(id);
      window.setTimeout(() => setCopiedProfileId(null), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const jumpToDirectoryTab = (tab: PortfolioTab) => {
    onTabChange(tab);
    setShowAllRows(true);
    const el = document.getElementById('output-directory');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyCitation = async (pub: PublicationItem) => {
    const doiPart = pub.doi ? ` https://doi.org/${pub.doi}` : '';
    const citation = `Khilari, S. (${pub.year}). ${pub.title}. ${pub.venue}.${doiPart}`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedCitation(true);
      window.setTimeout(() => setCopiedCitation(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      {/* Research Domains (All 6 interactive pillars) */}
      <section
        id="research"
        className="scroll-mt-20 py-14 lg:py-16 bg-[#F8FAFC] border-b border-[#E2E8F0]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#4C1D95]">
              Research Focus &amp; Specialised Domains
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
              Six interconnected computational research domains spanning AI, IoT,
              sustainable agriculture, dark-cloud security, enterprise analytics, and
              knowledge management. Select any domain to filter publications below.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESEARCH_FOCUS_AREAS.map((area) => {
              const Icon = RESEARCH_DOMAIN_ICONS[area.id];
              const isGreen = area.accent === 'green';
              const isSelected = selectedTopic === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => onSelectResearchTopic(area.id)}
                  className={`academic-card text-left rounded-xl bg-[#FFFFFF] border p-6 transition-all duration-200 group ${
                    isSelected
                      ? 'border-[#4C1D95] ring-2 ring-[#4C1D95]/15 shadow-md'
                      : 'border-[#E2E8F0] shadow-xs hover:border-[#F59E0B] hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 ${
                        isGreen ? 'bg-[#4C1D95]' : 'bg-[#F59E0B]'
                      }`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#4C1D95] group-hover:text-[#F59E0B] transition-colors leading-snug">
                      {area.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 text-sm text-[#475569] leading-relaxed">
                    {area.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Publications Showcase + Complete Interactive Archive */}
      <section
        id="publications"
        className="scroll-mt-20 py-14 lg:py-18 bg-[#EEF2FF]/45 border-b border-[#E2E8F0]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-center text-[#4C1D95]">
            {PUBLICATIONS_LIST.length} research papers, with output rising since 2019
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Bar Chart Card */}
            <div className="lg:col-span-6 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-6 sm:p-7">
              <p className="text-center text-sm font-medium text-[#0F172A] mb-6">
                Papers by period (from the {PUBLICATIONS_LIST.length}-paper research registry)
              </p>

              <div className="relative h-64 flex flex-col justify-end pt-6">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-6 bottom-8 flex flex-col justify-between pointer-events-none"
                >
                  {[0, 1, 2, 3, 4].map((line) => (
                    <div key={line} className="border-t border-[#E2E8F0]" />
                  ))}
                </div>

                <div className="relative z-10 grid grid-cols-4 gap-4 sm:gap-8 items-end h-48 px-3 sm:px-6 border-b-2 border-[#7E8A84]">
                  {PAPERS_BY_PERIOD.map((bar) => {
                    const heightPct = Math.round((bar.count / 36) * 100);
                    return (
                      <div
                        key={bar.period}
                        className="flex flex-col items-center justify-end h-full"
                      >
                        <span className="mb-1.5 text-sm font-bold text-[#0F172A] tabular-nums">
                          {bar.count}
                        </span>
                        <div
                          className="w-12 sm:w-16 bg-[#4C1D95] rounded-t-xs transition-all"
                          style={{ height: `${heightPct}%` }}
                          aria-label={`${bar.period}: ${bar.count} papers`}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-4 gap-4 sm:gap-8 px-3 sm:px-6 pt-2.5 text-center text-xs sm:text-sm font-medium text-[#475569] tabular-nums">
                  {PAPERS_BY_PERIOD.map((bar) => (
                    <span key={bar.period}>{bar.period}</span>
                  ))}
                </div>
              </div>

              <p className="mt-5 font-display italic text-xs text-[#475569]">
                Complete 2011–2026 breakdown across all {PUBLICATIONS_LIST.length} verified papers, conference chapters, and forthcoming manuscripts
              </p>
            </div>

            {/* Right Selected Publications */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-display font-bold text-xl text-[#4C1D95]">
                Selected publications
              </h3>

              <ul className="space-y-4">
                {SELECTED_PUBLICATIONS.map((item) => {
                  const fullRecord = PUBLICATIONS_LIST.find(
                    (p) => p.id === item.paperId,
                  );
                  return (
                    <li key={item.paperId} className="flex items-start gap-3.5">
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] shrink-0 mt-2"
                      />
                      <div className="min-w-0">
                        {fullRecord ? (
                          <button
                            type="button"
                            onClick={() => openPublicationModal(fullRecord)}
                            className="text-left text-sm sm:text-[15px] font-bold text-[#0F172A] hover:text-[#4C1D95] hover:underline underline-offset-4 leading-snug"
                          >
                            {item.title}
                          </button>
                        ) : (
                          <p className="text-sm sm:text-[15px] font-bold text-[#0F172A] leading-snug">
                            {item.title}
                          </p>
                        )}
                        <p className="mt-0.5 text-xs sm:text-[13px] text-[#475569]">
                          {item.venue}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Verified Researcher Identifiers & Documentary Indexing Proof Dossiers */}
          <div className="mt-12 rounded-2xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-5 sm:p-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                  Verified Academic &amp; Indexing Identifiers
                </p>
                <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#4C1D95]">
                  Researcher Profiles &amp; Documentary Proof Dossiers
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#475569]">
                  Direct links to Dr. Sunil Khilari&apos;s verified citation registries alongside official PDF documentation.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={assetUrl(PROFILE.researchRegistryPdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4C1D95] text-[#F8FAFC] text-xs font-semibold hover:bg-[#0F172A] transition-colors whitespace-nowrap min-h-[42px] shadow-xs"
                >
                  <FileDown className="w-4 h-4 text-[#FBBF24] shrink-0" aria-hidden="true" />
                  <span>76-Paper Master Registry PDF</span>
                </a>
                <a
                  href={assetUrl(PROFILE.ugcCareProofPdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#4C1D95]/30 bg-[#EEF2FF] text-[#4C1D95] text-xs font-semibold hover:bg-[#4C1D95] hover:text-[#F8FAFC] transition-colors whitespace-nowrap min-h-[42px]"
                >
                  <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>UGC-CARE, Scopus &amp; WoS Proof PDF</span>
                </a>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {ACADEMIC_PROFILES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]/80 p-4 flex flex-col justify-between gap-3 hover:border-[#4C1D95]/45 hover:bg-[#FFFFFF] transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309]">
                        {item.category}
                      </p>
                      <h4 className="mt-0.5 text-sm font-bold text-[#0F172A]">
                        {item.platform}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyProfileId(item.id, item.identifierValue)}
                      aria-label={`Copy ${item.platform} ${item.identifierLabel}`}
                      title={`Copy ${item.identifierValue}`}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] text-[11px] font-medium text-[#4C1D95] hover:bg-[#EEF2FF] shrink-0"
                    >
                      {copiedProfileId === item.id ? (
                        <Check className="w-3 h-3" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3 h-3" aria-hidden="true" />
                      )}
                      <span>{copiedProfileId === item.id ? 'Copied' : 'ID'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0]/80">
                    <span className="font-mono text-xs text-[#475569] truncate">
                      {item.identifierValue}
                    </span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#4C1D95] hover:text-[#F59E0B] whitespace-nowrap shrink-0"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Searchable Full Academic Repository */}
          <div id="output-directory" className="scroll-mt-24 mt-14 pt-10 border-t border-[#E2E8F0]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div>
                <h3 className="font-display font-bold text-2xl sm:text-[1.75rem] text-[#4C1D95]">
                  Complete Indexed Archive &amp; Searchable Directory
                </h3>
                <p className="mt-1 text-sm text-[#475569]">
                  Verify all {PUBLICATIONS_LIST.length} itemized research works,{' '}
                  {PATENTS_LIST.length} patents, {BOOKS_LIST.length} books,{' '}
                  {COPYRIGHTS_LIST.length + TRADEMARKS_LIST.length} copyrights/trademarks, and{' '}
                  {CONSULTANCY_PROJECTS.length} funded consultancy projects.
                </p>
              </div>

              <div className="w-full lg:w-84 relative">
                <label htmlFor="portfolio-search" className="sr-only">
                  Search publications, patents, books, or grants
                </label>
                <Search
                  className="w-4 h-4 text-[#475569] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="portfolio-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, publisher, DOI, patent..."
                  className="w-full pl-10 pr-9 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-sm text-[#0F172A] placeholder:text-[#475569]/70 min-h-[44px]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#475569] hover:text-[#4C1D95]"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Category Tabs */}
            <div
              role="tablist"
              aria-label="Academic output categories"
              className="mt-6 flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#E2E8F0]/55 border border-[#E2E8F0]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'publications'}
                onClick={() => {
                  onTabChange('publications');
                  setShowAllRows(false);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap min-h-[42px] ${
                  activeTab === 'publications'
                    ? 'bg-[#4C1D95] text-[#F8FAFC] shadow-xs'
                    : 'text-[#0F172A] hover:bg-[#FFFFFF]'
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Publications ({PUBLICATIONS_LIST.length})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'patents'}
                onClick={() => {
                  onTabChange('patents');
                  setShowAllRows(false);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap min-h-[42px] ${
                  activeTab === 'patents'
                    ? 'bg-[#4C1D95] text-[#F8FAFC] shadow-xs'
                    : 'text-[#0F172A] hover:bg-[#FFFFFF]'
                }`}
              >
                <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Patents ({PATENTS_LIST.length})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'books'}
                onClick={() => onTabChange('books')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap min-h-[42px] ${
                  activeTab === 'books'
                    ? 'bg-[#4C1D95] text-[#F8FAFC] shadow-xs'
                    : 'text-[#0F172A] hover:bg-[#FFFFFF]'
                }`}
              >
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Books ({BOOKS_LIST.length})</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'ip'}
                onClick={() => onTabChange('ip')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap min-h-[42px] ${
                  activeTab === 'ip'
                    ? 'bg-[#4C1D95] text-[#F8FAFC] shadow-xs'
                    : 'text-[#0F172A] hover:bg-[#FFFFFF]'
                }`}
              >
                <Copyright className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Copyrights &amp; Trademarks (
                  {COPYRIGHTS_LIST.length + TRADEMARKS_LIST.length})
                </span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'grants'}
                onClick={() => onTabChange('grants')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap min-h-[42px] ${
                  activeTab === 'grants'
                    ? 'bg-[#4C1D95] text-[#F8FAFC] shadow-xs'
                    : 'text-[#0F172A] hover:bg-[#FFFFFF]'
                }`}
              >
                <BriefcaseBusiness className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Consultancy Grants ({CONSULTANCY_PROJECTS.length})</span>
              </button>
            </div>

            {activeTab === 'publications' && (
              <div className="mt-4 space-y-3">
                {/* Domain Filter Row */}
                <div className="flex flex-wrap items-center gap-2">
                  {TOPICS.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => onTopicChange(topic)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap min-h-[38px] ${
                        selectedTopic === topic
                          ? 'bg-[#4C1D95] text-[#F8FAFC] border-[#4C1D95]'
                          : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:border-[#4C1D95]/50 hover:text-[#4C1D95]'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                {/* Type Filter + Year Select + Count */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {PUBLICATION_TYPES.map((pType) => (
                      <button
                        key={pType}
                        type="button"
                        onClick={() => setSelectedPubType(pType)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap min-h-[36px] ${
                          selectedPubType === pType
                            ? 'bg-[#F59E0B] text-[#FFFFFF] border-[#F59E0B]'
                            : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#4C1D95]'
                        }`}
                      >
                        {pType}
                      </button>
                    ))}

                    <label htmlFor="pub-indexing-filter" className="sr-only">
                      Filter by indexing
                    </label>
                    <select
                      id="pub-indexing-filter"
                      value={selectedIndexing}
                      onChange={(e) =>
                        setSelectedIndexing(e.target.value as 'All' | IndexingSource)
                      }
                      className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-xs font-medium text-[#0F172A] min-h-[36px]"
                    >
                      <option value="All">All Indexing</option>
                      <option value="Scopus">Scopus</option>
                      <option value="WoS">Web of Science</option>
                      <option value="UGC-CARE">UGC-CARE</option>
                      <option value="Peer Reviewed">Peer Reviewed</option>
                    </select>

                    <label htmlFor="pub-year-filter" className="sr-only">
                      Filter by year
                    </label>
                    <select
                      id="pub-year-filter"
                      value={selectedYear}
                      onChange={(e) => setSelectedYear(e.target.value)}
                      className="px-3 py-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-xs font-medium text-[#0F172A] min-h-[36px]"
                    >
                      <option value="All">All Years</option>
                      {availableYears.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <p className="text-xs text-[#475569] tabular-nums">
                    Showing {visiblePublications.length} of {filteredPublications.length}{' '}
                    matching publications · <span className="font-semibold text-[#4C1D95]">Scopus on top</span>
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'publications' && (
              <div className="mt-5">
                {filteredPublications.length === 0 ? (
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-10 text-center">
                    <p className="text-base font-semibold text-[#0F172A]">
                      No publications match your current filter.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-4 px-4 py-2 rounded-lg bg-[#4C1D95] text-[#F8FAFC] text-sm font-medium hover:bg-[#0F172A] transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] divide-y divide-[#E2E8F0]">
                    {visiblePublications.map((pub) => {
                      const directUrl = getSafeExternalUrl(pub.primaryUrl);
                      return (
                        <article
                          key={pub.id}
                          className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#F8FAFC]/70 transition-colors"
                        >
                          <div className="space-y-1.5 max-w-4xl">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#475569]">
                              <span className="font-mono font-semibold text-[#4C1D95] tabular-nums">
                                #{String(pub.id).padStart(2, '0')}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono tabular-nums">
                                {pub.monthYear ?? pub.year}
                              </span>
                              {pub.pubType && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-medium text-[#0F172A]">
                                    {pub.pubType}
                                  </span>
                                </>
                              )}
                              {pub.indexing && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-semibold text-[#4C1D95]">
                                    {pub.indexing}
                                  </span>
                                </>
                              )}
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[#B45309]">
                                {pub.topic}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono">
                                ISSN/ISBN: {pub.issnOrIsbn}
                              </span>
                              {pub.doi && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono text-[#4C1D95]">
                                    DOI: {pub.doi}
                                  </span>
                                </>
                              )}
                            </div>

                            <h4 className="text-base font-semibold text-[#0F172A] leading-snug">
                              <button
                                type="button"
                                onClick={() => openPublicationModal(pub)}
                                className="text-left hover:text-[#4C1D95] hover:underline underline-offset-4"
                              >
                                {pub.title}
                              </button>
                            </h4>
                            <p className="text-sm text-[#475569]">{pub.venue}</p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => openPublicationModal(pub)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#4C1D95] text-xs font-semibold hover:bg-[#E2E8F0]/70 transition-colors whitespace-nowrap min-h-[38px]"
                            >
                              <span>Details &amp; Cite</span>
                            </button>

                            {directUrl && (
                              <a
                                href={directUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View paper: ${pub.title}`}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4C1D95] text-[#F8FAFC] text-xs font-semibold hover:bg-[#0F172A] transition-colors whitespace-nowrap min-h-[38px]"
                              >
                                <span>View Paper</span>
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}

                {filteredPublications.length > 10 && (
                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllRows((prev) => !prev)}
                      className="px-6 py-2.5 rounded-lg border border-[#F59E0B] bg-[#FFFFFF] text-[#4C1D95] text-sm font-semibold hover:bg-[#4C1D95] hover:text-[#F8FAFC] transition-colors min-h-[44px]"
                    >
                      {showAllRows
                        ? 'Show Top 10 Publications'
                        : `Show All ${filteredPublications.length} Publications`}
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'patents' && (
              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {patentCountries.map((country) => (
                      <button
                        key={country}
                        type="button"
                        onClick={() => setPatentCountryFilter(country)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap min-h-[36px] ${
                          patentCountryFilter === country
                            ? 'bg-[#4C1D95] text-[#F8FAFC] border-[#4C1D95]'
                            : 'bg-[#FFFFFF] text-[#475569] border-[#E2E8F0] hover:text-[#4C1D95]'
                        }`}
                      >
                        {country === 'All' ? 'All Jurisdictions' : country}
                      </button>
                    ))}

                    {(['All', 'Granted', 'Published'] as const).map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setPatentStatusFilter(status)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap min-h-[36px] ${
                          patentStatusFilter === status
                            ? 'bg-[#F59E0B] text-[#FFFFFF] border-[#F59E0B]'
                            : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:text-[#4C1D95]'
                        }`}
                      >
                        {status === 'All' ? 'All Statuses' : status}
                      </button>
                    ))}
                  </div>

                  <p className="text-xs text-[#475569] tabular-nums">
                    Showing {visiblePatents.length} of {filteredPatents.length} patents
                  </p>
                </div>

                {filteredPatents.length === 0 ? (
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-10 text-center">
                    <p className="text-base font-semibold text-[#0F172A]">
                      No patents match your filter criteria.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-4 px-4 py-2 rounded-lg bg-[#4C1D95] text-[#F8FAFC] text-sm font-medium"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
                    <table className="w-full text-left border-collapse min-w-[760px]">
                      <thead>
                        <tr className="border-b border-[#E2E8F0] bg-[#EEF2FF] text-xs font-semibold text-[#4C1D95]">
                          <th className="py-3.5 px-4">No.</th>
                          <th className="py-3.5 px-4">Patent / Reg. ID</th>
                          <th className="py-3.5 px-4">Title of Invention</th>
                          <th className="py-3.5 px-4">Field</th>
                          <th className="py-3.5 px-4">Date</th>
                          <th className="py-3.5 px-4">Jurisdiction</th>
                          <th className="py-3.5 px-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2E8F0] text-sm">
                        {visiblePatents.map((pat) => (
                          <tr
                            key={pat.sn}
                            className="hover:bg-[#F8FAFC]/80 transition-colors"
                          >
                            <td className="py-3.5 px-4 font-mono text-xs text-[#475569] tabular-nums">
                              {pat.sn}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-[#4C1D95] font-semibold tabular-nums whitespace-nowrap">
                              {pat.patentNo}
                            </td>
                            <td className="py-3.5 px-4 font-medium text-[#0F172A]">
                              <button
                                type="button"
                                onClick={() => openPatentModal(pat)}
                                className="text-left hover:text-[#4C1D95] hover:underline underline-offset-4"
                              >
                                {pat.title}
                              </button>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[#475569]">
                              {pat.field}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-[#475569] tabular-nums whitespace-nowrap">
                              {pat.date}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[#0F172A]">
                              {pat.country}
                            </td>
                            <td className="py-3.5 px-4 text-xs font-semibold whitespace-nowrap">
                              <span
                                className={
                                  pat.status === 'Granted'
                                    ? 'text-[#4C1D95]'
                                    : 'text-[#B45309]'
                                }
                              >
                                {pat.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {filteredPatents.length > 10 && (
                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowAllRows((prev) => !prev)}
                      className="px-6 py-2.5 rounded-lg border border-[#F59E0B] bg-[#FFFFFF] text-[#4C1D95] text-sm font-semibold hover:bg-[#4C1D95] hover:text-[#F8FAFC] transition-colors min-h-[44px]"
                    >
                      {showAllRows
                        ? 'Show Top 10 Patents'
                        : `Show All ${filteredPatents.length} Patents`}
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'books' && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredBooks.map((book) => (
                  <article
                    key={book.sn}
                    className="rounded-xl border border-[#B8794B]/30 bg-[#F8F5F0] p-5 flex flex-col sm:flex-row items-center sm:items-start gap-4 shadow-xs"
                  >
                    <div className="shrink-0">
                      <Book3DCover
                        book={book}
                        compact
                        onSelect={() => {
                          const el = document.getElementById('books');
                          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }}
                      />
                    </div>

                    <div className="flex-1 min-w-0 text-center sm:text-left">
                      <div className="flex flex-wrap items-center justify-center sm:justify-between gap-2 text-xs text-[#641E32]">
                        <span className="font-mono font-semibold tabular-nums">
                          Book #{String(book.sn).padStart(2, '0')}
                        </span>
                        <span className="font-mono font-semibold text-[#B8794B] tabular-nums">
                          {book.year}
                        </span>
                      </div>
                      <h4 className="mt-2 font-editorial font-bold text-base text-[#252525] leading-snug">
                        {book.title}
                      </h4>
                      <p className="mt-1 text-xs font-semibold text-[#641E32]">
                        {book.publisher}
                      </p>

                      <div className="mt-3 pt-2.5 border-t border-[#B8794B]/20 text-xs text-[#252525]/75 space-y-1">
                        <p>{book.audience}</p>
                        <p className="font-mono text-[#481525]">ISBN: {book.isbn}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {activeTab === 'ip' && (
              <div className="mt-6 space-y-8">
                <div>
                  <h4 className="font-display font-bold text-xl text-[#4C1D95] mb-4">
                    Registered Software Copyrights (Government of India)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {COPYRIGHTS_LIST.map((item) => (
                      <article
                        key={item.copyrightNo}
                        className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
                          <span className="font-mono font-semibold text-[#4C1D95]">
                            {item.copyrightNo}
                          </span>
                          <span className="font-mono tabular-nums">
                            {item.date} · {item.country}
                          </span>
                        </div>
                        <h5 className="mt-2 font-semibold text-base text-[#0F172A]">
                          {item.title}
                        </h5>
                        <p className="mt-1 text-xs font-semibold text-[#B45309]">
                          {item.field}
                        </p>
                        <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                          {item.details}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-display font-bold text-xl text-[#4C1D95] mb-4">
                    Registered Trademarks
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {TRADEMARKS_LIST.map((tm) => (
                      <article
                        key={tm.trademarkNo}
                        className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5"
                      >
                        <div className="flex items-center justify-between text-xs text-[#475569]">
                          <span className="font-mono font-semibold text-[#4C1D95]">
                            TM #{tm.trademarkNo} · {tm.classNo}
                          </span>
                          <span className="font-mono tabular-nums">
                            {tm.date} · {tm.country}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-medium text-[#0F172A]">
                          {tm.field}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'grants' && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredGrants.map((grant) => (
                  <article
                    key={grant.sn}
                    className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs text-[#475569] tabular-nums">
                          Project #{String(grant.sn).padStart(2, '0')} · {grant.year}
                        </span>
                        <span className="font-mono text-sm font-bold text-[#4C1D95] tabular-nums">
                          {grant.grant}
                        </span>
                      </div>
                      <h4 className="mt-2 font-semibold text-base text-[#0F172A]">
                        {grant.title}
                      </h4>
                      <p className="mt-1 text-xs font-semibold text-[#B45309]">
                        {grant.body}
                      </p>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                        {grant.details}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Innovation & Patents Showcase */}
      <section
        id="innovation"
        className="scroll-mt-20 py-14 lg:py-18 bg-[#F8FAFC] border-b border-[#E2E8F0]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-center text-[#4C1D95]">
            Innovation Ecosystem &amp; Global Intellectual Property
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-6 sm:p-7">
                <p className="text-center text-sm font-medium text-[#0F172A] mb-4">
                  Patents across 4 countries (granted + published)
                </p>
                <PatentsDonutChart />
              </div>

              {/* Innovation Activities Card */}
              <article className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-5 flex items-center gap-4">
                <div className="w-20 h-20 rounded-lg overflow-hidden border border-[#E2E8F0] shrink-0 bg-[#F8FAFC]">
                  <SafeImage
                    src="/images/gallery/toycathon-evaluator-award.webp"
                    alt="Toycathon evaluator appreciation from six Government of India ministries"
                    width={240}
                    height={180}
                    className="w-full h-full object-cover"
                    fallbackTitle="Toycathon Evaluator"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B45309]">
                    <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>MoE Innovation Cell · ID {PROFILE.innovationAmbassadorId}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-[#4C1D95]">
                    3-Star IIC Lead &amp; SIH / Toycathon National Evaluator
                  </h3>
                  <p className="mt-1 text-xs text-[#475569] leading-snug">
                    Led Institution Innovation Council to 3-Star MoE rating for 4 consecutive years; appreciated by 6 Union Ministries.
                  </p>
                </div>
              </article>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="font-display font-bold text-xl text-[#4C1D95]">
                  Featured granted patents (click for specification)
                </h3>
                <button
                  type="button"
                  onClick={() => jumpToDirectoryTab('patents')}
                  className="text-xs font-semibold text-[#4C1D95] hover:text-[#F59E0B] underline underline-offset-4"
                >
                  Inspect all {PATENTS_LIST.length} patent records ↑
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {FEATURED_GRANTED_PATENTS.map((patent) => {
                  const matchedPatent = PATENTS_LIST.find((p) =>
                    p.title.toLowerCase().includes(patent.title.slice(0, 14).toLowerCase()),
                  );
                  return (
                    <button
                      key={patent.title}
                      type="button"
                      onClick={() => matchedPatent && openPatentModal(matchedPatent)}
                      className="academic-card text-left rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs px-5 py-4 hover:border-[#F59E0B]"
                    >
                      <h4 className="text-sm sm:text-[15px] font-bold text-[#0F172A] leading-snug">
                        {patent.title}
                      </h4>
                      <p className="mt-1.5 text-xs font-semibold text-[#B45309]">
                        {patent.meta}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-[#475569] leading-relaxed">
                Copyrighted software: PyD Online Python Interpreter · Police File
                Handler · Animal Rescue System · FINOSTAT · Hypothesis Testing R Suite · KMinCC.Online
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Books Showcase (Premium 3D Author's Library) */}
      <BooksLibrarySection
        onOpenDirectoryBooks={() => jumpToDirectoryTab('books')}
      />

      {/* Research & Consultancy Grants (₹68 Lakh Reconciled) */}
      <section className="py-14 lg:py-18 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-center text-[#4C1D95]">
            Research &amp; consultancy grants of ₹68 lakh
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-6 sm:p-7">
              <p className="text-center text-sm font-medium text-[#0F172A] mb-6">
                Grant received (₹ lakh)
              </p>

              <div className="space-y-4">
                {GRANTS_CHART_DATA.map((item) => {
                  const widthPct = Math.max(4, Math.round((item.amount / 40) * 100));
                  return (
                    <div
                      key={item.label}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center"
                    >
                      <p className="sm:col-span-5 text-xs sm:text-[13px] font-medium text-[#0F172A] sm:text-right leading-snug">
                        {item.label}
                      </p>
                      <div className="sm:col-span-7 flex items-center gap-2.5 border-l-2 border-[#7E8A84] pl-2 py-1">
                        <div
                          className="h-9 bg-[#4C1D95] rounded-r-xs transition-all"
                          style={{ width: `${widthPct}%` }}
                          aria-label={`${item.label}: ₹${item.amount} lakh`}
                        />
                        <span className="text-xs sm:text-sm font-bold text-[#0F172A] tabular-nums shrink-0">
                          {item.amount}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 font-display italic text-xs text-[#475569]">
                {PROFILE.grantsReconciliationNote}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display font-bold text-xl text-[#4C1D95]">
                  Funding partners
                </h3>
                <button
                  type="button"
                  onClick={() => jumpToDirectoryTab('grants')}
                  className="text-xs font-semibold text-[#4C1D95] hover:text-[#F59E0B] underline underline-offset-4"
                >
                  All 11 grants ↑
                </button>
              </div>

              {FUNDING_PARTNERS.map((group) => {
                const Icon =
                  PARTNER_ICONS[group.category as keyof typeof PARTNER_ICONS];
                const isGold = group.accent === 'gold';
                return (
                  <article
                    key={group.category}
                    className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-5 flex items-center gap-4"
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 ${
                        isGold ? 'bg-[#F59E0B]' : 'bg-[#4C1D95]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-base font-bold text-[#4C1D95]">
                        {group.category}
                      </h4>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                        {group.partners}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Publication Detail Modal */}
      {selectedPublication && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
          className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeDetailModal}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#FFFFFF] border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span className="font-mono font-bold text-[#4C1D95]">
                  Paper #{String(selectedPublication.id).padStart(2, '0')}
                </span>
                {selectedPublication.pubType && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#B45309]">
                      {selectedPublication.pubType}
                    </span>
                  </>
                )}
                {selectedPublication.indexing && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#4C1D95]">
                      {selectedPublication.indexing}
                    </span>
                  </>
                )}
                <span aria-hidden="true">·</span>
                <span className="font-mono">
                  {selectedPublication.monthYear ?? selectedPublication.year}
                </span>
              </div>
              <button
                ref={modalCloseRef}
                type="button"
                onClick={closeDetailModal}
                aria-label="Close publication details"
                className="w-9 h-9 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#4C1D95] hover:bg-[#E2E8F0]/60 flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <h3
                id="pub-modal-title"
                className="font-display font-bold text-xl sm:text-2xl text-[#4C1D95] leading-snug"
              >
                {selectedPublication.title}
              </h3>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-4 text-xs">
                <div>
                  <dt className="text-[#475569]">Venue / Journal / Proceedings</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedPublication.venue}
                  </dd>
                </div>
                {selectedPublication.publisher && (
                  <div>
                    <dt className="text-[#475569]">Publisher</dt>
                    <dd className="mt-0.5 font-semibold text-[#0F172A]">
                      {selectedPublication.publisher}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-[#475569]">Research Domain &amp; Indexing</dt>
                  <dd className="mt-0.5 font-semibold text-[#B45309]">
                    {selectedPublication.topic}
                    {selectedPublication.indexing ? ` · ${selectedPublication.indexing}` : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#475569]">ISSN / ISBN</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#4C1D95]">
                    {selectedPublication.issnOrIsbn}
                  </dd>
                </div>
                {selectedPublication.doi && (
                  <div className="sm:col-span-2">
                    <dt className="text-[#475569]">Verified DOI</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#4C1D95]">
                      <a
                        href={`https://doi.org/${selectedPublication.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-[#F59E0B]"
                      >
                        https://doi.org/{selectedPublication.doi}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {getSafeExternalUrl(selectedPublication.primaryUrl) && (
                  <a
                    href={getSafeExternalUrl(selectedPublication.primaryUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#4C1D95] text-[#F8FAFC] text-xs font-semibold hover:bg-[#0F172A]"
                  >
                    <span>Open Publisher Page</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                {getSafeExternalUrl(selectedPublication.secondaryUrl) && (
                  <a
                    href={getSafeExternalUrl(selectedPublication.secondaryUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#4C1D95] text-xs font-semibold hover:bg-[#EEF2FF]"
                  >
                    <span>Journal Index</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => handleCopyCitation(selectedPublication)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#F59E0B] bg-[#F8FAFC] text-[#4C1D95] text-xs font-semibold hover:bg-[#E2E8F0]/60"
                >
                  {copiedCitation ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedCitation ? 'Citation Copied' : 'Copy Citation'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Patent Detail Modal */}
      {selectedPatent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="patent-modal-title"
          className="fixed inset-0 z-50 bg-[#0F172A]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeDetailModal}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#FFFFFF] border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-[#475569]">
                <span className="font-mono font-bold text-[#4C1D95]">
                  Patent #{selectedPatent.sn}
                </span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    selectedPatent.status === 'Granted'
                      ? 'font-semibold text-[#4C1D95]'
                      : 'font-semibold text-[#B45309]'
                  }
                >
                  {selectedPatent.status}
                </span>
              </div>
              <button
                ref={modalCloseRef}
                type="button"
                onClick={closeDetailModal}
                aria-label="Close patent details"
                className="w-9 h-9 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#4C1D95] hover:bg-[#E2E8F0]/60 flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <h3
                id="patent-modal-title"
                className="font-display font-bold text-xl sm:text-2xl text-[#4C1D95] leading-snug"
              >
                {selectedPatent.title}
              </h3>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-4 text-xs">
                <div>
                  <dt className="text-[#475569]">Patent / Registration No.</dt>
                  <dd className="mt-0.5 font-mono font-bold text-[#4C1D95]">
                    {selectedPatent.patentNo}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#475569]">Jurisdiction / Country</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedPatent.country}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#475569]">Field / Classification</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedPatent.field}
                  </dd>
                </div>
                <div>
                  <dt className="text-[#475569]">Grant / Publication Date</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#0F172A]">
                    {selectedPatent.date}
                  </dd>
                </div>
                {selectedPatent.inventors && (
                  <div className="sm:col-span-2">
                    <dt className="text-[#475569]">Inventors / Attribution</dt>
                    <dd className="mt-0.5 font-semibold text-[#0F172A]">
                      {selectedPatent.inventors}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
