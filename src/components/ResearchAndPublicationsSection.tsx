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
  Download,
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
import {
  buildPatentsCsv,
  buildPublicationsCsv,
  formatApaCitation,
  formatBibtexCitation,
  triggerFileDownload,
} from '../utils/citations';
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
  externalSearchQuery?: string;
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

const PERIOD_RANGES: Record<string, [number, number]> = {
  '2011–14': [2011, 2014],
  '2015–18': [2015, 2018],
  '2019–22': [2019, 2022],
  '2023–26': [2023, 2027],
};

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
          <span className="font-editorial font-bold text-3xl text-[#0B1D48] tabular-nums">
            {total}
          </span>
          <span className="text-[11px] font-medium text-slate-600">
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

      <p className="mt-4 text-center text-xs sm:text-[13px] font-bold text-[#481525]">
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
  externalSearchQuery,
}: ResearchAndPublicationsSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPubType, setSelectedPubType] = useState<PublicationType>('All');
  const [selectedIndexing, setSelectedIndexing] = useState<'All' | IndexingSource>('All');
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('All');
  const [patentCountryFilter, setPatentCountryFilter] = useState<string>('All');
  const [patentStatusFilter, setPatentStatusFilter] = useState<string>('All');
  const [showAllRows, setShowAllRows] = useState(false);

  const [selectedPublication, setSelectedPublication] =
    useState<PublicationItem | null>(null);
  const [citationFormat, setCitationFormat] = useState<'apa' | 'bibtex'>('apa');
  const [selectedPatent, setSelectedPatent] = useState<PatentItem | null>(null);
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [copiedProfileId, setCopiedProfileId] = useState<string | null>(null);

  const modalCloseRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (externalSearchQuery !== undefined) {
      setSearchQuery(externalSearchQuery);
      setShowAllRows(Boolean(externalSearchQuery.trim()));
    }
  }, [externalSearchQuery]);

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
    const periodBounds =
      selectedPeriod !== 'All' ? PERIOD_RANGES[selectedPeriod] : undefined;

    const matched = PUBLICATIONS_LIST.filter((pub) => {
      const matchesTopic = selectedTopic === 'All' || pub.topic === selectedTopic;
      const matchesType =
        selectedPubType === 'All' || pub.pubType === selectedPubType;
      const matchesIndexing =
        selectedIndexing === 'All' || pub.indexing === selectedIndexing;
      const matchesYear =
        selectedYear === 'All' || String(pub.year) === selectedYear;
      const matchesPeriod =
        !periodBounds ||
        (pub.year >= periodBounds[0] && pub.year <= periodBounds[1]);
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
        matchesPeriod &&
        matchesQuery
      );
    });

    return [...matched].sort((a, b) => {
      const rankA = INDEXING_PRIORITY[a.indexing ?? 'Peer Reviewed'] ?? 9;
      const rankB = INDEXING_PRIORITY[b.indexing ?? 'Peer Reviewed'] ?? 9;
      if (rankA !== rankB) return rankA - rankB;
      return a.id - b.id;
    });
  }, [
    selectedTopic,
    selectedPubType,
    selectedIndexing,
    selectedYear,
    selectedPeriod,
    normalizedQuery,
  ]);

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
        proj.details.toLowerCase().includes(normalizedQuery) ||
        (proj.referenceCode && proj.referenceCode.toLowerCase().includes(normalizedQuery)) ||
        (proj.outcome && proj.outcome.toLowerCase().includes(normalizedQuery)) ||
        (proj.technologies &&
          proj.technologies.some((tech) => tech.toLowerCase().includes(normalizedQuery)))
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
    setCitationFormat('apa');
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
    setSelectedPeriod('All');
    setPatentCountryFilter('All');
    setPatentStatusFilter('All');
    onTopicChange('All');
  };

  const handleSelectPeriodBar = (period: string) => {
    const nextPeriod = selectedPeriod === period ? 'All' : period;
    setSelectedPeriod(nextPeriod);
    setSelectedYear('All');
    onTabChange('publications');
    setShowAllRows(true);
    const el = document.getElementById('output-directory');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
    const citation =
      citationFormat === 'bibtex'
        ? formatBibtexCitation(pub)
        : formatApaCitation(pub);
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedCitation(true);
      window.setTimeout(() => setCopiedCitation(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleExportPublicationsBib = () => {
    const bibContent = filteredPublications.map(formatBibtexCitation).join('\n\n');
    triggerFileDownload(
      'Dr-Sunil-Khilari-Publications.bib',
      bibContent,
      'application/x-bibtex;charset=utf-8',
    );
  };

  const handleExportPublicationsCsv = () => {
    const csvContent = buildPublicationsCsv(filteredPublications);
    triggerFileDownload(
      'Dr-Sunil-Khilari-Publications.csv',
      csvContent,
      'text/csv;charset=utf-8',
    );
  };

  const handleExportPatentsCsv = () => {
    const csvContent = buildPatentsCsv(filteredPatents);
    triggerFileDownload(
      'Dr-Sunil-Khilari-Patents.csv',
      csvContent,
      'text/csv;charset=utf-8',
    );
  };

  return (
    <>
      {/* Research Domains (All 6 interactive pillars) */}
      <section
        id="research"
        className="scroll-mt-20 py-14 lg:py-16 bg-[#FAF8F4] border-b border-[#E6DFD3]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8794B]">
              Multidisciplinary Research Program
            </p>
            <h2 className="mt-2 font-editorial font-bold text-3xl sm:text-4xl text-[#0B1D48]">
              Research Focus &amp; Specialised Domains
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Six interconnected computational research domains spanning AI, IoT,
              sustainable agriculture, dark-cloud security, enterprise analytics, and
              knowledge management. Select any domain to filter publications below.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {RESEARCH_FOCUS_AREAS.map((area) => {
              const Icon = RESEARCH_DOMAIN_ICONS[area.id];
              const isNavy = area.accent === 'green';
              const isSelected = selectedTopic === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => onSelectResearchTopic(area.id)}
                  className={`academic-card text-left rounded-xl bg-white border p-6 transition-all duration-200 group ${
                    isSelected
                      ? 'border-[#0B1D48] ring-2 ring-[#0B1D48]/15 shadow-md'
                      : 'border-[#E6DFD3] shadow-xs hover:border-[#B8794B] hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 ${
                        isNavy ? 'bg-[#0B1D48]' : 'bg-[#641E32]'
                      }`}
                    >
                      <Icon className="w-6 h-6 text-[#FAF8F4]" aria-hidden="true" />
                    </div>
                    <h3 className="font-editorial font-bold text-lg sm:text-xl text-[#0B1D48] group-hover:text-[#641E32] transition-colors leading-snug">
                      {area.title}
                    </h3>
                  </div>

                  <p className="mt-3.5 text-sm text-slate-600 leading-relaxed">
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
        className="scroll-mt-20 py-14 lg:py-18 bg-[#F4F0E8]/60 border-b border-[#E6DFD3]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8794B]">
              Verified Scholarly Output · 2011–2026
            </p>
            <h2 className="mt-2 font-editorial font-bold text-3xl sm:text-4xl text-[#0B1D48]">
              {PUBLICATIONS_LIST.length} research papers, with output rising since 2019
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Interactive Bar Chart Card */}
            <div className="lg:col-span-6 rounded-xl bg-white border border-[#E6DFD3] shadow-xs p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-6">
                <p className="text-sm font-semibold text-[#0B1D48]">
                  Papers by period (select a bar to filter)
                </p>
                {selectedPeriod !== 'All' && (
                  <button
                    type="button"
                    onClick={() => setSelectedPeriod('All')}
                    className="text-xs font-semibold text-[#641E32] hover:underline"
                  >
                    Clear ({selectedPeriod})
                  </button>
                )}
              </div>

              <div className="relative h-64 flex flex-col justify-end pt-6">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-6 bottom-8 flex flex-col justify-between pointer-events-none"
                >
                  {[0, 1, 2, 3, 4].map((line) => (
                    <div key={line} className="border-t border-[#E6DFD3]" />
                  ))}
                </div>

                <div className="relative z-10 grid grid-cols-4 gap-4 sm:gap-8 items-end h-48 px-3 sm:px-6 border-b border-[#B8794B]/60">
                  {PAPERS_BY_PERIOD.map((bar) => {
                    const heightPct = Math.round((bar.count / 36) * 100);
                    const isPeriodSelected = selectedPeriod === bar.period;
                    return (
                      <div
                        key={bar.period}
                        className="flex flex-col items-center justify-end h-full"
                      >
                        <span className="mb-1.5 text-sm font-bold text-[#0B1D48] tabular-nums">
                          {bar.count}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleSelectPeriodBar(bar.period)}
                          aria-label={`Filter papers from ${bar.period}: ${bar.count} papers`}
                          aria-pressed={isPeriodSelected}
                          style={{ height: `${heightPct}%` }}
                          className={`w-12 sm:w-16 rounded-t-sm transition-colors cursor-pointer ${
                            isPeriodSelected
                              ? 'bg-[#B8794B]'
                              : 'bg-[#0B1D48] hover:bg-[#641E32]'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="grid grid-cols-4 gap-4 sm:gap-8 px-3 sm:px-6 pt-2.5 text-center text-xs sm:text-sm font-medium text-slate-600 tabular-nums">
                  {PAPERS_BY_PERIOD.map((bar) => (
                    <span key={bar.period}>{bar.period}</span>
                  ))}
                </div>
              </div>

              <p className="mt-5 font-editorial italic text-xs text-slate-600">
                Complete 2011–2026 breakdown across all {PUBLICATIONS_LIST.length} verified papers, conference chapters, and forthcoming manuscripts
              </p>
            </div>

            {/* Right Selected Publications */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="font-editorial font-bold text-xl text-[#0B1D48]">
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
                        className="w-2.5 h-2.5 rounded-full bg-[#B8794B] shrink-0 mt-2"
                      />
                      <div className="min-w-0">
                        {fullRecord ? (
                          <button
                            type="button"
                            onClick={() => openPublicationModal(fullRecord)}
                            className="text-left text-sm sm:text-[15px] font-bold text-[#0F172A] hover:text-[#641E32] hover:underline underline-offset-4 leading-snug"
                          >
                            {item.title}
                          </button>
                        ) : (
                          <p className="text-sm sm:text-[15px] font-bold text-[#0F172A] leading-snug">
                            {item.title}
                          </p>
                        )}
                        <p className="mt-0.5 text-xs sm:text-[13px] text-slate-600">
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
          <div className="mt-12 rounded-2xl bg-white border border-[#E6DFD3] shadow-xs p-5 sm:p-7">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E6DFD3]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8794B]">
                  Verified Academic &amp; Indexing Identifiers
                </p>
                <h3 className="mt-1 font-editorial font-bold text-xl sm:text-2xl text-[#0B1D48]">
                  Researcher Profiles &amp; Documentary Proof Dossiers
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Direct links to Dr. Sunil Khilari&apos;s verified citation registries alongside official PDF documentation.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={assetUrl(PROFILE.researchRegistryPdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1D48] text-[#FAF8F4] text-xs font-semibold hover:bg-[#481525] transition-colors whitespace-nowrap min-h-[42px] shadow-xs"
                >
                  <FileDown className="w-4 h-4 text-[#C69A58] shrink-0" aria-hidden="true" />
                  <span>76-Paper Master Registry PDF</span>
                </a>
                <a
                  href={assetUrl(PROFILE.ugcCareProofPdfUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#B8794B]/45 bg-[#FAF8F4] text-[#0B1D48] text-xs font-semibold hover:bg-[#481525] hover:text-[#FAF8F4] transition-colors whitespace-nowrap min-h-[42px]"
                >
                  <FileDown className="w-4 h-4 text-[#B8794B] shrink-0" aria-hidden="true" />
                  <span>UGC-CARE, Scopus &amp; WoS Proof PDF</span>
                </a>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {ACADEMIC_PROFILES.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4]/70 p-4 flex flex-col justify-between gap-3 hover:border-[#B8794B] hover:bg-white transition-colors"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B8794B]">
                        {item.category}
                      </p>
                      <h4 className="mt-0.5 text-sm font-bold text-[#0B1D48]">
                        {item.platform}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyProfileId(item.id, item.identifierValue)}
                      aria-label={`Copy ${item.platform} ${item.identifierLabel}`}
                      title={`Copy ${item.identifierValue}`}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-[#E6DFD3] bg-white text-[11px] font-medium text-[#0B1D48] hover:border-[#B8794B] shrink-0"
                    >
                      {copiedProfileId === item.id ? (
                        <Check className="w-3 h-3 text-[#16A34A]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3 h-3" aria-hidden="true" />
                      )}
                      <span>{copiedProfileId === item.id ? 'Copied' : 'ID'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E6DFD3]">
                    <span className="font-mono text-xs text-slate-600 truncate">
                      {item.identifierValue}
                    </span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#641E32] hover:text-[#B8794B] whitespace-nowrap shrink-0"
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
          <div id="output-directory" className="scroll-mt-24 mt-14 pt-10 border-t border-[#E6DFD3]">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div>
                <h3 className="font-editorial font-bold text-2xl sm:text-[1.75rem] text-[#0B1D48]">
                  Complete Indexed Archive &amp; Searchable Directory
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Verify and export all {PUBLICATIONS_LIST.length} research works,{' '}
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
                  className="w-4 h-4 text-[#0B1D48] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="portfolio-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title, publisher, DOI, patent..."
                  className="w-full pl-10 pr-9 py-2.5 rounded-lg border border-[#D8CFC2] bg-white text-sm text-[#0F172A] placeholder:text-slate-500 min-h-[44px]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-500 hover:text-[#641E32]"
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
              className="mt-6 flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-[#EAE3D5]/70 border border-[#E6DFD3]"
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
                    ? 'bg-[#0B1D48] text-[#FAF8F4] shadow-xs'
                    : 'text-[#0F172A] hover:bg-white'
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
                    ? 'bg-[#0B1D48] text-[#FAF8F4] shadow-xs'
                    : 'text-[#0F172A] hover:bg-white'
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
                    ? 'bg-[#0B1D48] text-[#FAF8F4] shadow-xs'
                    : 'text-[#0F172A] hover:bg-white'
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
                    ? 'bg-[#0B1D48] text-[#FAF8F4] shadow-xs'
                    : 'text-[#0F172A] hover:bg-white'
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
                    ? 'bg-[#0B1D48] text-[#FAF8F4] shadow-xs'
                    : 'text-[#0F172A] hover:bg-white'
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
                          ? 'bg-[#0B1D48] text-[#FAF8F4] border-[#0B1D48]'
                          : 'bg-white text-slate-700 border-[#E6DFD3] hover:border-[#B8794B] hover:text-[#0B1D48]'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>

                {/* Type Filter + Indexing + Year Select + Export Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {PUBLICATION_TYPES.map((pType) => (
                      <button
                        key={pType}
                        type="button"
                        onClick={() => setSelectedPubType(pType)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap min-h-[36px] ${
                          selectedPubType === pType
                            ? 'bg-[#641E32] text-[#FAF8F4] border-[#641E32]'
                            : 'bg-white text-slate-700 border-[#E6DFD3] hover:text-[#0B1D48]'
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
                      className="px-3 py-1.5 rounded-lg border border-[#E6DFD3] bg-white text-xs font-medium text-[#0F172A] min-h-[36px]"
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
                      onChange={(e) => {
                        setSelectedYear(e.target.value);
                        setSelectedPeriod('All');
                      }}
                      className="px-3 py-1.5 rounded-lg border border-[#E6DFD3] bg-white text-xs font-medium text-[#0F172A] min-h-[36px]"
                    >
                      <option value="All">All Years</option>
                      {availableYears.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs text-slate-600 tabular-nums mr-1">
                      Showing {visiblePublications.length} of {filteredPublications.length}{' '}
                      matching · <span className="font-semibold text-[#481525]">Scopus on top</span>
                    </p>
                    {filteredPublications.length > 0 && (
                      <>
                        <button
                          type="button"
                          onClick={handleExportPublicationsBib}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E6DFD3] bg-white text-[11px] font-semibold text-[#0B1D48] hover:border-[#B8794B] transition-colors min-h-[32px]"
                        >
                          <Download className="w-3 h-3 text-[#B8794B]" aria-hidden="true" />
                          <span>BibTeX</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleExportPublicationsCsv}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E6DFD3] bg-white text-[11px] font-semibold text-[#0B1D48] hover:border-[#B8794B] transition-colors min-h-[32px]"
                        >
                          <Download className="w-3 h-3 text-[#B8794B]" aria-hidden="true" />
                          <span>CSV</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'publications' && (
              <div className="mt-5">
                {filteredPublications.length === 0 ? (
                  <div className="rounded-xl border border-[#E6DFD3] bg-white p-10 text-center">
                    <p className="text-base font-semibold text-[#0B1D48]">
                      No publications match your current filter.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-4 px-4 py-2 rounded-lg bg-[#0B1D48] text-[#FAF8F4] text-sm font-medium hover:bg-[#481525] transition-colors"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="rounded-xl border border-[#E6DFD3] bg-white divide-y divide-[#E6DFD3]">
                    {visiblePublications.map((pub) => {
                      const directUrl = getSafeExternalUrl(pub.primaryUrl);
                      return (
                        <article
                          key={pub.id}
                          className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FAF8F4]/70 transition-colors"
                        >
                          <div className="space-y-1.5 max-w-4xl">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-600">
                              <span className="font-mono font-semibold text-[#0B1D48] tabular-nums">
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
                                  <span className="font-semibold text-[#481525]">
                                    {pub.indexing}
                                  </span>
                                </>
                              )}
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-[#B8794B]">
                                {pub.topic}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono">
                                ISSN/ISBN: {pub.issnOrIsbn}
                              </span>
                              {pub.doi && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono text-[#0B1D48]">
                                    DOI: {pub.doi}
                                  </span>
                                </>
                              )}
                            </div>

                            <h4 className="text-base font-semibold text-[#0F172A] leading-snug">
                              <button
                                type="button"
                                onClick={() => openPublicationModal(pub)}
                                className="text-left hover:text-[#641E32] hover:underline underline-offset-4"
                              >
                                {pub.title}
                              </button>
                            </h4>
                            <p className="text-sm text-slate-600">{pub.venue}</p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => openPublicationModal(pub)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E6DFD3] bg-[#FAF8F4] text-[#0B1D48] text-xs font-semibold hover:border-[#B8794B] transition-colors whitespace-nowrap min-h-[38px]"
                            >
                              <span>Cite &amp; Details</span>
                            </button>

                            {directUrl && (
                              <a
                                href={directUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View paper: ${pub.title}`}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1D48] text-[#FAF8F4] text-xs font-semibold hover:bg-[#481525] transition-colors whitespace-nowrap min-h-[38px]"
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
                      className="px-6 py-2.5 rounded-lg border border-[#B8794B] bg-white text-[#0B1D48] text-sm font-semibold hover:bg-[#0B1D48] hover:text-[#FAF8F4] transition-colors min-h-[44px]"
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
                            ? 'bg-[#0B1D48] text-[#FAF8F4] border-[#0B1D48]'
                            : 'bg-white text-slate-700 border-[#E6DFD3] hover:text-[#0B1D48]'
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
                            ? 'bg-[#641E32] text-[#FAF8F4] border-[#641E32]'
                            : 'bg-white text-slate-700 border-[#E6DFD3] hover:text-[#0B1D48]'
                        }`}
                      >
                        {status === 'All' ? 'All Statuses' : status}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <p className="text-xs text-slate-600 tabular-nums">
                      Showing {visiblePatents.length} of {filteredPatents.length} patents
                    </p>
                    {filteredPatents.length > 0 && (
                      <button
                        type="button"
                        onClick={handleExportPatentsCsv}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#E6DFD3] bg-white text-[11px] font-semibold text-[#0B1D48] hover:border-[#B8794B] transition-colors min-h-[32px]"
                      >
                        <Download className="w-3 h-3 text-[#B8794B]" aria-hidden="true" />
                        <span>CSV</span>
                      </button>
                    )}
                  </div>
                </div>

                {filteredPatents.length === 0 ? (
                  <div className="rounded-xl border border-[#E6DFD3] bg-white p-10 text-center">
                    <p className="text-base font-semibold text-[#0B1D48]">
                      No patents match your filter criteria.
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-4 px-4 py-2 rounded-lg bg-[#0B1D48] text-[#FAF8F4] text-sm font-medium"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-[#E6DFD3] bg-white">
                    <table className="w-full text-left border-collapse min-w-[760px]">
                      <thead>
                        <tr className="border-b border-[#E6DFD3] bg-[#FAF8F4] text-xs font-semibold text-[#0B1D48]">
                          <th className="py-3.5 px-4">No.</th>
                          <th className="py-3.5 px-4">Patent / Reg. ID</th>
                          <th className="py-3.5 px-4">Title of Invention</th>
                          <th className="py-3.5 px-4">Field</th>
                          <th className="py-3.5 px-4">Date</th>
                          <th className="py-3.5 px-4">Jurisdiction</th>
                          <th className="py-3.5 px-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E6DFD3] text-sm">
                        {visiblePatents.map((pat) => (
                          <tr
                            key={pat.sn}
                            className="hover:bg-[#FAF8F4]/70 transition-colors"
                          >
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-600 tabular-nums">
                              {pat.sn}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-[#0B1D48] font-semibold tabular-nums whitespace-nowrap">
                              {pat.patentNo}
                            </td>
                            <td className="py-3.5 px-4 font-medium text-[#0F172A]">
                              <button
                                type="button"
                                onClick={() => openPatentModal(pat)}
                                className="text-left hover:text-[#641E32] hover:underline underline-offset-4"
                              >
                                {pat.title}
                              </button>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600">
                              {pat.field}
                            </td>
                            <td className="py-3.5 px-4 font-mono text-xs text-slate-600 tabular-nums whitespace-nowrap">
                              {pat.date}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[#0F172A]">
                              {pat.country}
                            </td>
                            <td className="py-3.5 px-4 text-xs font-semibold whitespace-nowrap">
                              <span
                                className={
                                  pat.status === 'Granted'
                                    ? 'text-[#0B1D48]'
                                    : 'text-[#B8794B]'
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
                      className="px-6 py-2.5 rounded-lg border border-[#B8794B] bg-white text-[#0B1D48] text-sm font-semibold hover:bg-[#0B1D48] hover:text-[#FAF8F4] transition-colors min-h-[44px]"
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
                    className="rounded-xl border border-[#B8794B]/30 bg-[#FAF8F4] p-5 flex flex-col sm:flex-row items-center sm:items-start gap-4 shadow-xs"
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
                      <h4 className="mt-2 font-editorial font-bold text-base text-[#0F172A] leading-snug">
                        {book.title}
                      </h4>
                      <p className="mt-1 text-xs font-semibold text-[#641E32]">
                        {book.publisher}
                      </p>

                      <div className="mt-3 pt-2.5 border-t border-[#B8794B]/20 text-xs text-slate-600 space-y-1">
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
                  <h4 className="font-editorial font-bold text-xl text-[#0B1D48] mb-4">
                    Registered Software Copyrights (Government of India)
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {COPYRIGHTS_LIST.map((item) => (
                      <article
                        key={item.copyrightNo}
                        className="rounded-xl border border-[#E6DFD3] bg-white p-5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                          <span className="font-mono font-semibold text-[#0B1D48]">
                            {item.copyrightNo}
                          </span>
                          <span className="font-mono tabular-nums">
                            {item.date} · {item.country}
                          </span>
                        </div>
                        <h5 className="mt-2 font-semibold text-base text-[#0F172A]">
                          {item.title}
                        </h5>
                        <p className="mt-1 text-xs font-semibold text-[#B8794B]">
                          {item.field}
                        </p>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {item.details}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-editorial font-bold text-xl text-[#0B1D48] mb-4">
                    Registered Trademarks
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {TRADEMARKS_LIST.map((tm) => (
                      <article
                        key={tm.trademarkNo}
                        className="rounded-xl border border-[#E6DFD3] bg-white p-5"
                      >
                        <div className="flex items-center justify-between text-xs text-slate-600">
                          <span className="font-mono font-semibold text-[#0B1D48]">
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
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredGrants.map((grant) => (
                  <article
                    key={grant.sn}
                    className="rounded-xl border border-[#E6DFD3] bg-white overflow-hidden shadow-xs flex flex-col justify-between hover:border-[#B8794B] transition-colors"
                  >
                    <div>
                      {grant.photoSrc && (
                        <div className="aspect-[16/9] w-full overflow-hidden bg-[#F3EFE6] border-b border-[#E6DFD3]">
                          <SafeImage
                            src={grant.photoSrc}
                            alt={grant.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-center"
                            fallbackTitle={grant.title}
                          />
                        </div>
                      )}

                      <div className="p-5 space-y-2.5">
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-xs text-slate-600 tabular-nums">
                            Project #{String(grant.sn).padStart(2, '0')} · {grant.year}
                          </span>
                          <span className="font-mono text-sm font-bold text-[#0B1D48] tabular-nums">
                            {grant.grant}
                          </span>
                        </div>

                        <h4 className="font-editorial font-bold text-base sm:text-[17px] text-[#0F172A] leading-snug">
                          {grant.title}
                        </h4>

                        <p className="text-xs font-semibold text-[#B8794B]">
                          {grant.body}
                        </p>

                        {grant.referenceCode && (
                          <p className="font-mono text-[11px] font-semibold text-[#481525] bg-[#FAF8F4] border border-[#E6DFD3] rounded-md px-2.5 py-1 inline-block">
                            {grant.referenceCode}
                          </p>
                        )}

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {grant.details}
                        </p>

                        {grant.outcome && (
                          <p className="text-xs text-[#0B1D48] bg-[#FAF8F4] border-l-2 border-[#C69A58] px-3 py-2 rounded-r-md leading-relaxed">
                            <span className="font-bold">Outcome: </span>
                            {grant.outcome}
                          </p>
                        )}
                      </div>
                    </div>

                    {grant.technologies && grant.technologies.length > 0 && (
                      <div className="px-5 pb-4 pt-2 border-t border-[#E6DFD3]/70 flex flex-wrap gap-1.5">
                        {grant.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md bg-[#FAF8F4] border border-[#E6DFD3] text-[11px] font-medium text-[#0B1D48]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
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
        className="scroll-mt-20 py-14 lg:py-18 bg-[#FAF8F4] border-b border-[#E6DFD3]"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8794B]">
              Patents · Copyrights · Trademarks
            </p>
            <h2 className="mt-2 font-editorial font-bold text-3xl sm:text-4xl text-[#0B1D48]">
              Innovation Ecosystem &amp; Global Intellectual Property
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-xl bg-white border border-[#E6DFD3] shadow-xs p-6 sm:p-7">
                <p className="text-center text-sm font-semibold text-[#0B1D48] mb-4">
                  Patents across 4 countries (granted + published)
                </p>
                <PatentsDonutChart />
              </div>

              <article className="rounded-xl bg-white border border-[#E6DFD3] shadow-xs p-5 flex items-center gap-4">
                <div className="w-20 h-20 rounded-lg overflow-hidden border border-[#E6DFD3] shrink-0 bg-[#FAF8F4]">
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
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B8794B]">
                    <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>MoE Innovation Cell · ID {PROFILE.innovationAmbassadorId}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-[#0B1D48]">
                    3-Star IIC Lead &amp; SIH / Toycathon National Evaluator
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 leading-snug">
                    Led Institution Innovation Council to 3-Star MoE rating for 4 consecutive years; appreciated by 6 Union Ministries.
                  </p>
                </div>
              </article>
            </div>

            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3 className="font-editorial font-bold text-xl text-[#0B1D48]">
                  Featured granted patents (click for specification)
                </h3>
                <button
                  type="button"
                  onClick={() => jumpToDirectoryTab('patents')}
                  className="text-xs font-semibold text-[#641E32] hover:text-[#B8794B] underline underline-offset-4"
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
                      className="academic-card text-left rounded-xl bg-white border border-[#E6DFD3] shadow-xs px-5 py-4 hover:border-[#B8794B]"
                    >
                      <h4 className="text-sm sm:text-[15px] font-bold text-[#0F172A] leading-snug">
                        {patent.title}
                      </h4>
                      <p className="mt-1.5 text-xs font-semibold text-[#B8794B]">
                        {patent.meta}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-slate-600 leading-relaxed">
                Copyrighted software: PyD Online Python Interpreter · Police File
                Handler · Animal Rescue System · FINOSTAT · Hypothesis Testing R Suite · KMinCC.Online
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Books Showcase */}
      <BooksLibrarySection
        onOpenDirectoryBooks={() => jumpToDirectoryTab('books')}
      />

      {/* Research & Consultancy Grants */}
      <section className="py-14 lg:py-18 bg-[#FAF8F4] border-b border-[#E6DFD3]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8794B]">
              Sponsored R&amp;D &amp; Training Grants
            </p>
            <h2 className="mt-2 font-editorial font-bold text-3xl sm:text-4xl text-[#0B1D48]">
              Research &amp; consultancy grants of ₹71.14 lakh
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-xl bg-white border border-[#E6DFD3] shadow-xs p-6 sm:p-7">
              <p className="text-center text-sm font-semibold text-[#0B1D48] mb-6">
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
                      <div className="sm:col-span-7 flex items-center gap-2.5 border-l border-[#D8CFC2] pl-2.5 py-1">
                        <div
                          className="h-9 bg-[#0B1D48] rounded-r-sm transition-all"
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

              <p className="mt-5 font-editorial italic text-xs text-slate-600">
                {PROFILE.grantsReconciliationNote}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-editorial font-bold text-xl text-[#0B1D48]">
                  Funding partners
                </h3>
                <button
                  type="button"
                  onClick={() => jumpToDirectoryTab('grants')}
                  className="text-xs font-semibold text-[#641E32] hover:text-[#B8794B] underline underline-offset-4"
                >
                  All {CONSULTANCY_PROJECTS.length} grants ↑
                </button>
              </div>

              {FUNDING_PARTNERS.map((group) => {
                const Icon =
                  PARTNER_ICONS[group.category as keyof typeof PARTNER_ICONS];
                const isGold = group.accent === 'gold';
                return (
                  <article
                    key={group.category}
                    className="rounded-xl bg-white border border-[#E6DFD3] shadow-xs p-5 flex items-center gap-4"
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 ${
                        isGold ? 'bg-[#641E32]' : 'bg-[#0B1D48]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-base font-bold text-[#0B1D48]">
                        {group.category}
                      </h4>
                      <p className="mt-1 text-xs sm:text-[13px] text-slate-600 leading-relaxed">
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

      {/* Publication Detail & Citation Modal */}
      {selectedPublication && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
          className="fixed inset-0 z-50 bg-[#090D26]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeDetailModal}
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#FAF8F4] border border-[#C69A58]/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-white border-b border-[#E6DFD3] flex items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                <span className="font-mono font-bold text-[#0B1D48]">
                  Paper #{String(selectedPublication.id).padStart(2, '0')}
                </span>
                {selectedPublication.pubType && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#B8794B]">
                      {selectedPublication.pubType}
                    </span>
                  </>
                )}
                {selectedPublication.indexing && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#481525]">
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
                className="w-9 h-9 rounded-lg border border-[#E6DFD3] bg-[#FAF8F4] text-[#0B1D48] hover:bg-[#E6DFD3]/50 flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <h3
                id="pub-modal-title"
                className="font-editorial font-bold text-xl sm:text-2xl text-[#0B1D48] leading-snug"
              >
                {selectedPublication.title}
              </h3>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-white border border-[#E6DFD3] p-4 text-xs">
                <div>
                  <dt className="text-slate-600">Venue / Journal / Proceedings</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedPublication.venue}
                  </dd>
                </div>
                {selectedPublication.publisher && (
                  <div>
                    <dt className="text-slate-600">Publisher</dt>
                    <dd className="mt-0.5 font-semibold text-[#0F172A]">
                      {selectedPublication.publisher}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-slate-600">Research Domain &amp; Indexing</dt>
                  <dd className="mt-0.5 font-semibold text-[#B8794B]">
                    {selectedPublication.topic}
                    {selectedPublication.indexing ? ` · ${selectedPublication.indexing}` : ''}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-600">ISSN / ISBN</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#0B1D48]">
                    {selectedPublication.issnOrIsbn}
                  </dd>
                </div>
                {selectedPublication.doi && (
                  <div className="sm:col-span-2">
                    <dt className="text-slate-600">Verified DOI</dt>
                    <dd className="mt-0.5 font-mono font-semibold text-[#0B1D48]">
                      <a
                        href={`https://doi.org/${selectedPublication.doi}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline underline-offset-4 hover:text-[#641E32]"
                      >
                        https://doi.org/{selectedPublication.doi}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              {/* Interactive Citation Formatter (APA / BibTeX) */}
              <div className="rounded-xl bg-white border border-[#E6DFD3] p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#0B1D48]">
                    Ready-to-Use Citation
                  </span>
                  <div className="inline-flex rounded-lg bg-[#FAF8F4] border border-[#E6DFD3] p-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCitationFormat('apa');
                        setCopiedCitation(false);
                      }}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                        citationFormat === 'apa'
                          ? 'bg-[#0B1D48] text-white'
                          : 'text-slate-600 hover:text-[#0B1D48]'
                      }`}
                    >
                      APA
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCitationFormat('bibtex');
                        setCopiedCitation(false);
                      }}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                        citationFormat === 'bibtex'
                          ? 'bg-[#0B1D48] text-white'
                          : 'text-slate-600 hover:text-[#0B1D48]'
                      }`}
                    >
                      BibTeX
                    </button>
                  </div>
                </div>
                <pre className="p-3 rounded-lg bg-[#FAF8F4] border border-[#E6DFD3] text-[11.5px] font-mono text-slate-800 whitespace-pre-wrap break-words leading-relaxed">
                  {citationFormat === 'bibtex'
                    ? formatBibtexCitation(selectedPublication)
                    : formatApaCitation(selectedPublication)}
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                {getSafeExternalUrl(selectedPublication.primaryUrl) && (
                  <a
                    href={getSafeExternalUrl(selectedPublication.primaryUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0B1D48] text-[#FAF8F4] text-xs font-semibold hover:bg-[#481525]"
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
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#E6DFD3] bg-white text-[#0B1D48] text-xs font-semibold hover:border-[#B8794B]"
                  >
                    <span>Journal Index</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => handleCopyCitation(selectedPublication)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#B8794B] bg-white text-[#0B1D48] text-xs font-semibold hover:bg-[#FAF8F4]"
                >
                  {copiedCitation ? (
                    <Check className="w-3.5 h-3.5 text-[#16A34A]" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>
                    {copiedCitation
                      ? 'Copied'
                      : `Copy ${citationFormat === 'bibtex' ? 'BibTeX' : 'APA'}`}
                  </span>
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
          className="fixed inset-0 z-50 bg-[#090D26]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeDetailModal}
        >
          <div
            className="w-full max-w-xl rounded-2xl bg-[#FAF8F4] border border-[#C69A58]/40 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-white border-b border-[#E6DFD3] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <span className="font-mono font-bold text-[#0B1D48]">
                  Patent #{selectedPatent.sn}
                </span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    selectedPatent.status === 'Granted'
                      ? 'font-semibold text-[#0B1D48]'
                      : 'font-semibold text-[#B8794B]'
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
                className="w-9 h-9 rounded-lg border border-[#E6DFD3] bg-[#FAF8F4] text-[#0B1D48] hover:bg-[#E6DFD3]/50 flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <h3
                id="patent-modal-title"
                className="font-editorial font-bold text-xl sm:text-2xl text-[#0B1D48] leading-snug"
              >
                {selectedPatent.title}
              </h3>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 rounded-xl bg-white border border-[#E6DFD3] p-4 text-xs">
                <div>
                  <dt className="text-slate-600">Patent / Registration No.</dt>
                  <dd className="mt-0.5 font-mono font-bold text-[#0B1D48]">
                    {selectedPatent.patentNo}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-600">Jurisdiction / Country</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedPatent.country}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-600">Field / Classification</dt>
                  <dd className="mt-0.5 font-semibold text-[#0F172A]">
                    {selectedPatent.field}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-600">Grant / Publication Date</dt>
                  <dd className="mt-0.5 font-mono font-semibold text-[#0F172A]">
                    {selectedPatent.date}
                  </dd>
                </div>
                {selectedPatent.inventors && (
                  <div className="sm:col-span-2">
                    <dt className="text-slate-600">Inventors / Attribution</dt>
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
