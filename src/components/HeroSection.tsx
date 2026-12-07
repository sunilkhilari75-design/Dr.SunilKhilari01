import {
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  FileCheck2,
  FileText,
  Globe,
  GraduationCap,
  HeartHandshake,
  Image as ImageIcon,
  Lightbulb,
  Linkedin,
  Mail,
  MessageSquareQuote,
  Microscope,
  Phone,
  Search,
  Share2,
  Star,
  Trophy,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  ACADEMIC_PROFILES,
  FRONT_PAGE_REACH_STATS,
  PROFILE,
} from '../data/profile';
import { useCountUpOnVisible } from '../hooks/useCountUpOnVisible';
import type { NavSectionId } from '../types/portfolio';
import { assetUrl } from '../utils/assetUrl';

interface HeroSectionProps {
  onNavigate: (sectionId: NavSectionId) => void;
  onOpenQuickSearch: () => void;
}

interface HeroStatConfig {
  id: string;
  target: number;
  suffix?: string;
  label: string;
  tooltip?: string;
}

const HERO_STATS: HeroStatConfig[] = [
  {
    id: 'patents',
    target: 13,
    label: 'Patents Granted',
    tooltip: '13 Patents Granted · 10 Patents Published',
  },
  {
    id: 'papers',
    target: 71,
    label: 'Research Papers Published',
    tooltip: '71 Research Papers Published (76 total entries in 2027 registry)',
  },
  { id: 'books', target: 15, label: 'Books Published' },
  {
    id: 'grants',
    target: 52,
    suffix: ' Lakhs',
    label: 'Research Project Grants',
    tooltip: '₹52 Lakhs core grants (₹71.14 Lakh itemized across 12 projects incl. SERB)',
  },
];

const LINKEDIN_URL =
  ACADEMIC_PROFILES.find((p) => p.id === 'linkedin')?.url ??
  'https://www.linkedin.com/in/dr-sunil-khilari-b2233928/';
const SCHOLAR_URL =
  ACADEMIC_PROFILES.find((p) => p.id === 'google-scholar')?.url ??
  'https://scholar.google.com/citations?user=gpHmKfMAAAAJ&hl=en&oi=ao';
const SCOPUS_URL =
  ACADEMIC_PROFILES.find((p) => p.id === 'scopus')?.url ??
  'https://www.scopus.com/authid/detail.uri?authorId=58486516400';
const ORCID_URL =
  ACADEMIC_PROFILES.find((p) => p.id === 'orcid')?.url ??
  'https://orcid.org/0000-0001-9197-0608';
const WOS_URL =
  ACADEMIC_PROFILES.find((p) => p.id === 'wos')?.url ??
  'https://www.webofscience.com/wos/author/record/KGM-4175-2024';
const VIDWAN_URL =
  ACADEMIC_PROFILES.find((p) => p.id === 'vidwan')?.url ??
  'https://vidwan.inflibnet.ac.in/profile/658883';

function AnimatedKpiItem({ stat }: { stat: HeroStatConfig }) {
  const { ref, count } = useCountUpOnVisible(stat.target, 1000);

  return (
    <div
      ref={ref}
      title={stat.tooltip}
      className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3.5 px-2 sm:px-3 py-1.5 sm:py-1"
    >
      <div className="shrink-0" aria-hidden="true">
        {stat.id === 'patents' && (
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FAF8F4] border border-[#C69A58]/40 flex items-center justify-center text-[#B8794B]">
            <Trophy className="w-5 h-5" />
          </div>
        )}
        {stat.id === 'papers' && (
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FAF8F4] border border-[#0B1D48]/20 flex items-center justify-center text-[#0B1D48]">
            <FileText className="w-5 h-5" />
          </div>
        )}
        {stat.id === 'books' && (
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FAF8F4] border border-[#481525]/25 flex items-center justify-center text-[#481525]">
            <BookOpen className="w-5 h-5" />
          </div>
        )}
        {stat.id === 'grants' && (
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FAF8F4] border border-[#C69A58]/40 flex items-center justify-center text-[#9E610E]">
            <Users className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="min-w-0">
        <p className="font-extrabold text-xl sm:text-2xl lg:text-[1.7rem] text-[#0B1D48] leading-none tabular-nums tracking-tight">
          {count}
          {stat.suffix && (
            <span className="text-base sm:text-xl lg:text-[1.4rem] font-extrabold">{stat.suffix}</span>
          )}
        </p>
        <p className="mt-1 text-[11px] sm:text-xs lg:text-[13px] font-medium text-slate-600 leading-tight">
          {stat.label}
        </p>
      </div>
    </div>
  );
}

export function HeroSection({ onNavigate, onOpenQuickSearch }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="scroll-mt-20 relative bg-gradient-to-b from-[#FAF8F4] via-[#F7F4ED] to-[#EFEAE0]/70 overflow-hidden border-b border-[#E6DFD3]"
    >
      {/* Top Hero Stage */}
      <div className="relative md:min-h-[430px] lg:min-h-[505px] flex items-stretch overflow-hidden">
        {/* Bright Daytime Campus Building & Sky Backdrop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 md:left-[16%] lg:left-[21%] right-0 pointer-events-none select-none overflow-hidden"
        >
          <img
            src={assetUrl('/images/hero/campus-sky-clean.webp')}
            alt=""
            width={1440}
            height={804}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[42%_42%] opacity-85 lg:opacity-95"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAF8F4] via-[#FAF8F4]/92 via-28% to-transparent" />
          <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#FAF8F4]/75 to-transparent" />
        </div>

        {/* Left Foliage Accent */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 180"
          className="hidden lg:block absolute top-3 left-0 w-32 h-32 pointer-events-none opacity-80"
        >
          <g fill="#4D7C0F" fillOpacity="0.8">
            <ellipse cx="14" cy="48" rx="18" ry="8" transform="rotate(-24 14 48)" />
            <ellipse cx="32" cy="36" rx="15" ry="7" transform="rotate(18 32 36)" />
            <ellipse cx="18" cy="70" rx="16" ry="7" transform="rotate(14 18 70)" />
            <ellipse cx="44" cy="56" rx="13" ry="6" transform="rotate(-12 44 56)" />
            <ellipse cx="10" cy="92" rx="14" ry="6" transform="rotate(-18 10 92)" />
          </g>
          <g fill="#84CC16" fillOpacity="0.65">
            <ellipse cx="26" cy="46" rx="10" ry="5" transform="rotate(-15 26 46)" />
            <ellipse cx="36" cy="72" rx="11" ry="5" transform="rotate(20 36 72)" />
          </g>
        </svg>

        {/* Bottom-Left Hardcover Book Bunch */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute bottom-7 left-2 w-32 lg:w-36 pointer-events-none select-none z-10"
        >
          <img
            src={assetUrl('/images/hero/hero-book-stack.webp')}
            alt=""
            width={440}
            height={422}
            loading="eager"
            decoding="async"
            className="w-full h-auto object-contain drop-shadow-[0_12px_18px_rgba(11,29,72,0.22)]"
          />
        </div>

        {/* Curved Bottom-Right Royal Navy Wave Behind Motto (Desktop) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="hidden md:block absolute inset-x-0 bottom-0 w-full h-36 lg:h-44 pointer-events-none select-none z-[5]"
        >
          <defs>
            <linearGradient id="hero-bottom-navy-wave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0B1D48" stopOpacity="0" />
              <stop offset="55%" stopColor="#0B1D48" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#090D26" stopOpacity="0.96" />
            </linearGradient>
          </defs>
          <path
            d="M420 220 C760 212, 1120 148, 1440 48 L1440 220 Z"
            fill="url(#hero-bottom-navy-wave)"
          />
          <path
            d="M680 220 C980 205, 1240 145, 1440 62"
            stroke="#C69A58"
            strokeOpacity="0.55"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>

        {/* Foreground Content Container */}
        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 lg:pt-8 pb-0 flex flex-col md:grid md:grid-cols-12 md:gap-4 items-stretch">
          {/* Left Typographic Stack */}
          <div className="md:col-span-6 w-full pb-6 md:pb-16 lg:pb-24 self-center animate-fade-up">
            {/* Unboxed Editorial Credentials Lead */}
            <p className="mb-2.5 text-xs sm:text-[13px] font-semibold text-[#641E32] tracking-wide">
              Associate Professor <span aria-hidden="true" className="mx-1.5 text-[#B8794B]">·</span> PhD Research Guide (SPPU){' '}
              <span aria-hidden="true" className="mx-1.5 text-[#B8794B]">·</span> 30 Years Experience{' '}
              <span aria-hidden="true" className="mx-1.5 text-[#B8794B]">·</span>{' '}
              <span className="text-slate-600 font-medium">{PROFILE.lastUpdated}</span>
            </p>

            {/* Primary Display Headline */}
            <h1 className="font-editorial font-bold text-[2.05rem] sm:text-4xl md:text-[2.2rem] lg:text-[3.3rem] tracking-tight leading-[1.08] text-[#0B1D48]">
              <span className="block">Research. Innovation.</span>
              <span className="inline-flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 text-[#9E610E]">
                <span>Education.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 22"
                  className="w-28 sm:w-36 lg:w-44 h-3.5 sm:h-4 translate-y-0.5 sm:translate-y-1 shrink-0"
                >
                  <path
                    d="M4 17 Q88 2 174 11"
                    stroke="#C69A58"
                    strokeWidth="4.2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Author Identity & Roles */}
            <div className="mt-3 sm:mt-4">
              <p className="text-[1.75rem] sm:text-3xl md:text-[1.95rem] lg:text-[2.55rem] font-extrabold tracking-tight leading-tight text-[#0B1D48]">
                Dr. <span className="text-[#641E32]">Sunil</span> Khilari
              </p>
              <p className="mt-1 text-[13px] sm:text-[15px] lg:text-[16px] font-semibold text-slate-800 tracking-wide">
                Educator <span className="mx-1 sm:mx-1.5 text-[#B8794B] font-normal">·</span> Researcher{' '}
                <span className="mx-1 sm:mx-1.5 text-[#B8794B] font-normal">·</span> Technology Innovator
              </p>
            </div>

            {/* Concise One-Line Value Statement */}
            <p className="mt-2.5 sm:mt-3 max-w-[50ch] text-[13.5px] sm:text-[15px] lg:text-[16px] font-medium text-slate-700 leading-relaxed">
              Connecting Computer Science, Emerging Technologies and Real-World
              Applications for a Smarter, Sustainable Future.
            </p>

            {/* Primary CTAs */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('publications')}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#0B1D48] text-[#FAF8F4] text-xs sm:text-sm font-semibold border border-[#C69A58]/50 shadow-[0_8px_22px_rgba(11,29,72,0.28)] hover:bg-[#481525] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <FileText className="w-4 h-4 text-[#C69A58] shrink-0" aria-hidden="true" />
                <span>Research &amp; Publications</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-white border border-[#B8794B]/55 text-[#0B1D48] text-xs sm:text-sm font-semibold shadow-xs hover:border-[#0B1D48] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Mail className="w-4 h-4 text-[#641E32] shrink-0" aria-hidden="true" />
                <span>Contact</span>
              </button>
            </div>
          </div>

          {/* Right Bottom-Anchored Cutout Portrait + Motto Showcase */}
          <div className="md:col-span-6 w-full self-end relative rounded-2xl md:rounded-none overflow-hidden md:overflow-visible bg-[#090D26] md:bg-transparent mb-0">
            <div aria-hidden="true" className="md:hidden absolute inset-0 pointer-events-none">
              <img
                src={assetUrl('/images/hero/campus-sky-clean.webp')}
                alt=""
                width={1440}
                height={804}
                loading="eager"
                className="w-full h-full object-cover object-center opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090D26]/95 via-[#090D26]/35 to-transparent" />
            </div>

            <div className="relative z-10 flex flex-row items-end justify-center md:justify-end gap-3 sm:gap-5 pt-4 px-4 sm:px-6 md:p-0">
              {/* Portrait Cutout Anchored Flush to KPI Bar */}
              <div className="relative z-10 shrink-0 self-end">
                <img
                  src={assetUrl('/images/portraits/portrait-hero-cutout.webp')}
                  alt="Dr. Sunil Khilari — Associate Professor, Educator, and Technology Innovator"
                  width={600}
                  height={600}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="relative z-10 block w-[220px] sm:w-[265px] md:w-[320px] lg:w-[410px] xl:w-[445px] h-auto object-contain object-bottom md:translate-y-3 drop-shadow-[0_14px_30px_rgba(9,13,38,0.38)] select-none"
                />
              </div>

              <div className="relative z-20 text-left shrink-0 pb-5 md:pb-12 lg:pb-16">
                <p className="font-script font-bold text-[1.35rem] sm:text-3xl md:text-[1.45rem] lg:text-[2.15rem] leading-[1.06] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  <span className="block">Learn</span>
                  <span className="block ml-1.5 sm:ml-2">Innovate</span>
                  <span className="block ml-3 sm:ml-4 text-[#FAF8F4]">Transform...</span>
                </p>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 165 20"
                  className="w-24 sm:w-32 md:w-24 lg:w-36 h-3 sm:h-4 mt-1 ml-1 sm:ml-2"
                >
                  <path
                    d="M4 15 Q82 3 160 6"
                    stroke="#C69A58"
                    strokeWidth="3.2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M22 18 Q92 9 152 10"
                    stroke="#E9DFC1"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Frosted White KPI Bar */}
      <div className="relative z-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 mt-3 md:-mt-8 lg:-mt-10">
        <div className="rounded-2xl bg-white/96 backdrop-blur-md border border-[#C69A58]/40 shadow-[0_14px_42px_rgba(11,29,72,0.1)] px-3 sm:px-6 lg:px-8 py-3.5 sm:py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-0 md:divide-x md:divide-[#E6DFD3]">
            {HERO_STATS.map((stat) => (
              <AnimatedKpiItem key={stat.id} stat={stat} />
            ))}
          </div>
        </div>
      </div>

      {/* 4 Feature Showcase Cards */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {/* Card 1: About Me + Sprouting Soil Illustration */}
          <article className="academic-card relative rounded-2xl bg-white border border-[#E6DFD3] shadow-[0_10px_28px_rgba(11,29,72,0.05)] p-6 overflow-hidden flex flex-col justify-between min-h-[255px]">
            <svg
              aria-hidden="true"
              viewBox="0 0 220 180"
              className="absolute bottom-0 right-0 w-44 h-36 pointer-events-none"
            >
              <defs>
                <linearGradient id="card1-navy-wave" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#0B1D48" stopOpacity="0.14" />
                  <stop offset="100%" stopColor="#481525" stopOpacity="0.72" />
                </linearGradient>
                <linearGradient id="card1-gold-wave" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#C69A58" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#F3E5C8" stopOpacity="0.3" />
                </linearGradient>
                <linearGradient id="soil-mound" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#78350F" />
                  <stop offset="100%" stopColor="#291205" />
                </linearGradient>
              </defs>
              <path d="M120 180 Q155 75 220 20 L220 180 Z" fill="url(#card1-navy-wave)" />
              <path d="M55 180 Q145 140 220 95 L220 180 Z" fill="url(#card1-gold-wave)" />
              <path d="M85 180 Q155 112 220 132 L220 180 Z" fill="url(#soil-mound)" />
              <g className="animate-float-soft">
                <path d="M168 134 Q167 104 168 92" stroke="#65A30D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                <path d="M168 102 C150 96, 140 82, 146 72 C158 72, 168 85, 168 102 Z" fill="#84CC16" />
                <path d="M168 102 C184 96, 195 82, 190 73 C178 73, 168 86, 168 102 Z" fill="#65A30D" />
                <path d="M168 95 C163 82, 166 72, 171 67 C174 74, 173 86, 168 95 Z" fill="#BEF264" />
              </g>
            </svg>

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#FAF8F4] border border-[#E6DFD3] flex items-center justify-center text-[#0B1D48]">
                  <ImageIcon className="w-4 h-4" aria-hidden="true" />
                </span>
                <h2 className="font-bold text-xl text-[#0B1D48]">About Me</h2>
              </div>

              <p className="mt-3 text-[13px] text-slate-600 leading-relaxed pr-10">
                A dedicated teacher, researcher and technology innovator with a passion
                for education, innovation and lifelong learning. Committed to creating
                knowledge-driven solutions for a better tomorrow.
              </p>
            </div>

            <div className="relative z-10 mt-5">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#0B1D48] text-[#FAF8F4] text-xs font-semibold hover:bg-[#481525] transition-colors shadow-xs min-h-[38px]"
              >
                <span>Read More</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card 2: Professional Journey */}
          <article className="academic-card relative rounded-2xl bg-white border border-[#E6DFD3] shadow-[0_10px_28px_rgba(11,29,72,0.05)] p-6 overflow-hidden flex flex-col justify-between min-h-[255px]">
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-8 w-44 h-36 rounded-tl-[80px] bg-gradient-to-tl from-[#E9DFC1]/70 via-[#FAF8F4]/50 to-transparent pointer-events-none"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#FAF8F4] border border-[#E6DFD3] flex items-center justify-center text-[#481525]">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                </span>
                <h2 className="font-bold text-xl text-[#0B1D48]">Professional Journey</h2>
              </div>

              <div className="mt-4 relative pl-5 space-y-2.5">
                <span
                  aria-hidden="true"
                  className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-[#E6DFD3]"
                />

                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[20px] top-1.5 w-3 h-3 rounded-full bg-[#B8794B] ring-2 ring-white"
                  />
                  <p className="text-xs font-bold text-[#0B1D48]">Feb 2024 – Present</p>
                  <p className="text-[11.5px] text-slate-600 leading-snug">
                    <span className="font-semibold text-[#0F172A]">Asso. Professor</span> – Navsahyadri Group of Institutions, Pune
                  </p>
                </div>

                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[20px] top-1.5 w-3 h-3 rounded-full bg-[#641E32] ring-2 ring-white"
                  />
                  <p className="text-xs font-bold text-[#0B1D48]">
                    Ph.D. in Computer Application
                  </p>
                  <p className="text-[11.5px] text-slate-600 leading-snug">
                    Bharati Vidyapeeth University, Pune
                  </p>
                </div>

                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[20px] top-1.5 w-3 h-3 rounded-full bg-[#0B1D48] ring-2 ring-white"
                  />
                  <p className="text-xs font-bold text-[#0B1D48]">
                    MCA (Govt. College of Engineering)
                  </p>
                  <p className="text-[11.5px] text-slate-600 leading-snug">
                    MBA (Mkt.) SPPU · B.Sc.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-white border border-[#B8794B]/55 text-[#0B1D48] text-xs font-semibold hover:bg-[#FAF8F4] transition-colors min-h-[38px]"
              >
                <span>Explore Journey</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card 3: Key Highlights */}
          <article className="academic-card relative rounded-2xl bg-white border border-[#E6DFD3] shadow-[0_10px_28px_rgba(11,29,72,0.05)] p-6 overflow-hidden flex flex-col justify-between min-h-[255px]">
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-8 w-44 h-36 rounded-tl-[80px] bg-gradient-to-tl from-[#0B1D48]/10 via-[#E6DFD3]/35 to-transparent pointer-events-none"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-[#FAF8F4] border border-[#C69A58]/40 flex items-center justify-center text-[#B8794B]">
                  <Star className="w-4 h-4 fill-[#C69A58]" aria-hidden="true" />
                </span>
                <h2 className="font-bold text-xl text-[#0B1D48]">Key Highlights</h2>
              </div>

              <ul className="mt-4 space-y-2">
                {[
                  'Certified Microsoft Innovative Educator',
                  'Google Certified Educator & Digital Teaching',
                  "Innovation Ambassador: MoE's MIC (SIA2022163045)",
                  'IIT Mumbai Awardee & ISTE Life Member',
                  'Dilip Vengsarkar Cricket Academy Web App Lead',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-700 leading-snug">
                    <CheckCircle2
                      className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate('achievements')}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-white border border-[#481525]/45 text-[#481525] text-xs font-semibold hover:bg-[#FAF8F4] transition-colors min-h-[38px]"
              >
                <span>View Achievements</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card 4: Dark Spotlight — Together for a Knowledge Driven World... */}
          <button
            type="button"
            onClick={() => onNavigate('research')}
            className="academic-card relative rounded-2xl bg-gradient-to-br from-[#090D26] via-[#0B1D48] to-[#2B1230] text-white border border-[#C69A58]/35 shadow-[0_14px_34px_rgba(11,29,72,0.22)] p-6 overflow-hidden text-left flex items-center justify-between min-h-[255px] group"
          >
            <div
              aria-hidden="true"
              className="absolute right-4 top-6 w-36 h-36 rounded-full bg-[#38BDF8]/20 blur-2xl animate-glow-pulse pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute right-8 bottom-4 w-32 h-20 rounded-full bg-[#C69A58]/25 blur-xl pointer-events-none"
            />

            <div className="relative z-20 pr-2">
              <p className="font-script font-bold text-[1.45rem] sm:text-[1.75rem] leading-[1.12] text-white">
                <span className="block">Together</span>
                <span className="block text-lg sm:text-xl text-slate-200 ml-2 sm:ml-3">for a</span>
                <span className="block text-[#E9DFC1] text-[1.6rem] sm:text-[1.9rem]">Knowledge</span>
                <span className="block text-white text-[1.35rem] sm:text-[1.6rem]">Driven World...</span>
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#C69A58] group-hover:translate-x-1 transition-transform">
                <span>Explore Research</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </div>

            <div
              aria-hidden="true"
              className="relative z-10 shrink-0 w-24 sm:w-32 lg:w-36 h-40 sm:h-44 flex flex-col items-center justify-end"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#C69A58]/65 shadow-[0_0_24px_rgba(198,154,88,0.45)] bg-[#091534] mb-1">
                <img
                  src={assetUrl('/images/hero/research-ai-iot.webp')}
                  alt=""
                  width={360}
                  height={360}
                  loading="eager"
                  className="w-full h-full object-cover scale-110 mix-blend-screen"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#C69A58]/20 to-white/25" />
              </div>

              <svg viewBox="0 0 140 66" className="w-28 sm:w-36 h-14 sm:h-16 -mt-3">
                <rect x="60" y="2" width="20" height="8" rx="2" fill="#94A3B8" />
                <rect x="62" y="10" width="16" height="5" rx="2" fill="#64748B" />
                <path
                  d="M12 44 Q42 22 70 40 Q98 22 128 44 L120 58 Q94 42 70 56 Q46 42 20 58 Z"
                  fill="#FAF8F4"
                  stroke="#C69A58"
                  strokeWidth="1.5"
                />
                <path
                  d="M22 39 Q46 24 70 40 M118 39 Q94 24 70 40"
                  stroke="#CBD5E1"
                  strokeWidth="1.2"
                  fill="none"
                />
                <path d="M70 40 L70 56" stroke="#94A3B8" strokeWidth="1.5" />
                <path
                  d="M8 48 L20 60 L70 57 L120 60 L132 48"
                  stroke="#1E293B"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </button>
        </div>
      </div>

      {/* Complete 18-Metric Academic Reach & Institutional Recognition Strip */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pb-7">
        <div className="rounded-2xl bg-white border border-[#E6DFD3] shadow-[0_8px_24px_rgba(11,29,72,0.05)] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6DFD3] pb-3.5">
            <div className="flex items-center gap-3.5">
              <div className="hidden sm:block rounded-xl bg-white border border-[#C69A58]/40 p-1.5 shadow-xs shrink-0">
                <img
                  src={assetUrl(PROFILE.brandLogoUrl)}
                  alt="SK — Academic Emblem Logo"
                  width={431}
                  height={440}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto object-contain block"
                />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B8794B]">
                  Verified Academic, IP &amp; Mentorship Metrics
                </p>
                <h2 className="font-editorial font-bold text-lg sm:text-xl text-[#0B1D48]">
                  Impact Across Research, Patents, Industry &amp; Student Success
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('nobel-laureates')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#481525] text-[#FAF8F4] text-xs font-semibold hover:bg-[#641E32] transition-colors self-start sm:self-auto shrink-0 min-h-[38px]"
            >
              <Atom className="w-3.5 h-3.5 text-[#C69A58]" aria-hidden="true" />
              <span>Interaction with Nobel Laureates</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          <dl className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
            {FRONT_PAGE_REACH_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#E6DFD3] bg-[#FAF8F4]/75 px-3 py-2.5 hover:border-[#B8794B]/60 transition-colors"
              >
                <dd className="font-extrabold text-base sm:text-lg text-[#0B1D48] tabular-nums leading-tight">
                  {stat.value}
                </dd>
                <dt className="mt-0.5 text-[11px] font-medium text-slate-600 leading-snug">
                  {stat.label}
                </dt>
                {stat.sublabel && (
                  <p className="mt-0.5 text-[10px] font-semibold text-[#641E32]">
                    {stat.sublabel}
                  </p>
                )}
              </div>
            ))}
          </dl>

          {/* Institutional Emblems & Educator Credentials Bar */}
          <div className="pt-3 border-t border-[#E6DFD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="flex items-center gap-3 rounded-xl border border-[#E6DFD3] bg-[#FAF8F4]/75 px-3 py-2.5">
              <img
                src={assetUrl('/images/profile-gallery/innovation-ambassador-seal.webp')}
                alt="Innovation Ambassador MoE Innovation Cell MIC logo"
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="w-11 h-11 rounded-lg object-contain bg-white border border-[#E6DFD3] p-0.5 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0B1D48] leading-tight">
                  Innovation Ambassador
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  MoE&apos;s Innovation Cell (MIC) · ID {PROFILE.innovationAmbassadorId}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#E6DFD3] bg-[#FAF8F4]/75 px-3 py-2.5">
              <img
                src={assetUrl('/images/profile-gallery/award-iitb-frame.webp')}
                alt="IIT Bombay Knowledge Tree Spoken Tutorial Award"
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="w-11 h-11 rounded-lg object-cover border border-[#E6DFD3] shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0B1D48] leading-tight">
                  IIT Bombay Awardee
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Best Spoken Tutorial Promoting Award (FOSSEE)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#E6DFD3] bg-[#FAF8F4]/75 px-3 py-2.5">
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-lg bg-[#481525] text-[#C69A58] border border-[#C69A58]/50 flex flex-col items-center justify-center shrink-0 font-bold leading-none"
              >
                <span className="text-[11px] tracking-wider">ISTE</span>
                <span className="text-[8px] text-[#FAF8F4]/85 mt-0.5">LIFE</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0B1D48] leading-tight">
                  ISTE Life Membership
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Indian Society for Technical Education (LMISTE)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-[#E6DFD3] bg-[#FAF8F4]/75 px-3 py-2.5">
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-lg bg-[#0B1D48] border border-[#C69A58]/40 text-[#C69A58] flex items-center justify-center shrink-0"
              >
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0B1D48] leading-tight">
                  Global Digital Educator
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Certified Microsoft Innovative &amp; Google Educator
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Contributions, Quick Search & Connect Ribbon */}
      <div className="relative z-10 bg-white border-t border-[#E6DFD3]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3.5 w-full lg:w-auto">
            <button
              type="button"
              onClick={onOpenQuickSearch}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1D48] text-[#FAF8F4] text-xs sm:text-[13px] font-semibold border border-[#C69A58]/45 shadow-xs hover:bg-[#481525] transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
            >
              <Search className="w-3.5 h-3.5 text-[#C69A58]" aria-hidden="true" />
              <span>Quick Finder</span>
              <kbd className="hidden sm:inline-block ml-1 px-1.5 py-0.5 text-[10px] font-mono rounded bg-white/10 text-[#E9DFC1]">
                Ctrl+K
              </kbd>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-xs sm:text-[13px] font-medium text-[#0B1D48]">
              <button
                type="button"
                onClick={() => onNavigate('publications')}
                className="inline-flex items-center gap-1.5 font-semibold hover:text-[#641E32] transition-colors py-1"
              >
                <FileText className="w-4 h-4 text-[#B8794B]" aria-hidden="true" />
                <span>76 Publications</span>
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-[#D8CFC2]">|</span>

              <button
                type="button"
                onClick={() => onNavigate('nobel-laureates')}
                className="inline-flex items-center gap-1.5 text-[#481525] font-semibold hover:text-[#B8794B] transition-colors py-1"
              >
                <Atom className="w-4 h-4 text-[#B8794B]" aria-hidden="true" />
                <span>Nobel Laureates</span>
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-[#D8CFC2]">|</span>

              <button
                type="button"
                onClick={() => onNavigate('innovation')}
                className="inline-flex items-center gap-1.5 hover:text-[#641E32] transition-colors py-1"
              >
                <Lightbulb className="w-4 h-4 text-[#B8794B]" aria-hidden="true" />
                <span>23 Patents</span>
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-[#D8CFC2]">|</span>

              <button
                type="button"
                onClick={() => onNavigate('testimonials')}
                className="inline-flex items-center gap-1.5 hover:text-[#641E32] transition-colors py-1"
              >
                <MessageSquareQuote className="w-4 h-4 text-[#B8794B]" aria-hidden="true" />
                <span>Student Testimonials</span>
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-[#D8CFC2]">|</span>

              <button
                type="button"
                onClick={() => onNavigate('student-community')}
                className="inline-flex items-center gap-1.5 hover:text-[#641E32] transition-colors py-1"
              >
                <HeartHandshake className="w-4 h-4 text-[#B8794B]" aria-hidden="true" />
                <span>Student Community</span>
              </button>
            </div>
          </div>

          {/* Right Connect Bar */}
          <div className="relative flex items-center justify-center max-w-full shrink-0">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-2 rounded-xl bg-[#090D26] text-white border border-[#C69A58]/50 shadow-xs max-w-full">
              <span className="text-[11px] sm:text-xs font-semibold text-[#E9DFC1] whitespace-nowrap">
                Connect
              </span>
              <span aria-hidden="true" className="hidden sm:inline-block h-4 w-px bg-white/20" />
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                  className="w-7 h-7 rounded-md bg-[#0A66C2] text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Linkedin className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SCHOLAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Scholar Profile"
                  title="Google Scholar Profile"
                  className="w-7 h-7 rounded-md bg-[#2563EB] text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={SCOPUS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Scopus Author ID 58486516400"
                  title="Scopus ID: 58486516400"
                  className="px-2 h-7 rounded-md bg-[#B8794B] text-white text-[10px] font-bold flex items-center justify-center hover:scale-105 transition-transform"
                >
                  Scopus
                </a>
                <a
                  href={ORCID_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ORCID Profile 0000-0001-9197-0608"
                  title="ORCID: 0000-0001-9197-0608"
                  className="px-2 h-7 rounded-md bg-[#4D7C0F] text-white text-[10px] font-bold flex items-center justify-center hover:scale-105 transition-transform"
                >
                  ORCID
                </a>
                <a
                  href={WOS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Web of Science ResearcherID KGM-4175-2024"
                  title="Web of Science ID: KGM-4175-2024"
                  className="px-2 h-7 rounded-md bg-[#481525] text-[#FAF8F4] text-[10px] font-bold flex items-center justify-center hover:scale-105 transition-transform"
                >
                  WoS
                </a>
                <a
                  href={VIDWAN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="INFLIBNET Vidwan ID 658883"
                  title="INFLIBNET Vidwan ID: 658883"
                  className="px-2 h-7 rounded-md bg-[#1E3A8A] text-white text-[10px] font-bold flex items-center justify-center hover:scale-105 transition-transform"
                >
                  Vidwan
                </a>
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  aria-label="Call Dr. Sunil Khilari"
                  title={PROFILE.phoneDisplay}
                  className="w-7 h-7 rounded-full bg-white text-[#0B1D48] flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Dr. Sunil Khilari"
                  title={PROFILE.email}
                  className="w-7 h-7 rounded-md bg-[#1E293B] text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  aria-label="Open Contact & Collaboration Form"
                  title="Open Contact & Academic Profiles"
                  className="w-7 h-7 rounded-md bg-[#C69A58] text-[#090D26] flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
