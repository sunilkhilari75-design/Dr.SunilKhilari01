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
  Image as ImageIcon,
  Lightbulb,
  Linkedin,
  Mail,
  Microscope,
  Phone,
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
    tooltip: '₹52 Lakhs core grants (₹68.54 Lakh itemized across 11 projects)',
  },
];

const LINKEDIN_URL =
  ACADEMIC_PROFILES.find((p) => p.id === 'linkedin')?.url ??
  'https://www.linkedin.com/in/dr-sunil-khilari-b2233928/';
const SCHOLAR_URL =
  ACADEMIC_PROFILES.find((p) => p.id === 'google-scholar')?.url ??
  'https://scholar.google.com/citations?user=gpHmKfMAAAAJ&hl=en&oi=ao';
const ORCID_URL =
  ACADEMIC_PROFILES.find((p) => p.id === 'orcid')?.url ??
  'https://orcid.org/0000-0001-9197-0608';

function AnimatedKpiItem({ stat }: { stat: HeroStatConfig }) {
  const { ref, count } = useCountUpOnVisible(stat.target, 1000);

  return (
    <div
      ref={ref}
      title={stat.tooltip}
      className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3.5 px-1.5 sm:px-3 py-1.5 sm:py-1"
    >
      <div className="shrink-0" aria-hidden="true">
        {stat.id === 'patents' && (
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-[#F59E0B]">
            <Trophy className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        )}
        {stat.id === 'papers' && (
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-blue-50 border border-blue-200/70 flex items-center justify-center text-[#2563EB]">
            <FileText className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        )}
        {stat.id === 'books' && (
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-[#0F172A]">
            <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-[#D97706]" />
          </div>
        )}
        {stat.id === 'grants' && (
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-violet-50 border border-violet-200/70 flex items-center justify-center text-[#6D28D9]">
            <Users className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        )}
      </div>

      <div className="min-w-0">
        <p className="font-extrabold text-xl sm:text-2xl lg:text-[1.7rem] text-[#0F172A] leading-none tabular-nums tracking-tight">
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


export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="scroll-mt-20 relative bg-gradient-to-b from-[#F8FAFC] via-[#F4F6FB] to-[#EEF2FF]/65 overflow-hidden border-b border-slate-200"
    >
      {/* Top Hero Stage */}
      <div className="relative md:min-h-[430px] lg:min-h-[510px] flex items-stretch overflow-hidden">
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
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8FAFC] via-[#F8FAFC]/90 via-28% to-transparent" />
          <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#F8FAFC]/70 to-transparent" />
        </div>


        {/* Left Foliage Accent (Top-Left) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 180 180"
          className="hidden lg:block absolute top-3 left-0 w-32 h-32 pointer-events-none opacity-85"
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

        {/* Bottom-Left Realistic 3D Hardcover Book Bunch */}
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
            className="w-full h-auto object-contain drop-shadow-[0_12px_18px_rgba(15,23,42,0.22)]"
          />
        </div>

        {/* Subtle bottom-edge neutral vignette for motto contrast on tablet & desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-x-0 bottom-0 h-36 lg:h-40 bg-gradient-to-t from-black/50 via-black/18 to-transparent pointer-events-none"
        />

        {/* Foreground Content Container: Stacked cleanly on Mobile, Balanced 2-Col Split on Tablet/iPad & Laptop */}
        <div className="relative z-10 max-w-[1380px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 lg:pt-8 pb-0 flex flex-col md:grid md:grid-cols-12 md:gap-4 items-stretch">
          {/* Left Typographic Stack */}
          <div className="md:col-span-6 w-full pb-5 md:pb-16 lg:pb-24 self-center animate-fade-up">
            {/* High-Impact Academic Display Headline */}
            <h1 className="font-editorial font-bold text-[2.05rem] sm:text-4xl md:text-[2.2rem] lg:text-[3.35rem] tracking-tight leading-[1.08] text-[#0F172A]">
              <span className="block">Research. Innovation.</span>
              <span className="inline-flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 text-[#C26D1F]">
                <span>Education.</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 22"
                  className="w-28 sm:w-36 lg:w-44 h-3.5 sm:h-4 translate-y-0.5 sm:translate-y-1 shrink-0"
                >
                  <path
                    d="M4 17 Q88 2 174 11"
                    stroke="#F59E0B"
                    strokeWidth="4.2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            {/* Author Identity & Roles */}
            <div className="mt-3 sm:mt-4">
              <p className="text-[1.75rem] sm:text-3xl md:text-[1.95rem] lg:text-[2.55rem] font-extrabold tracking-tight leading-tight text-[#0F172A]">
                Dr. <span className="text-[#6D28D9]">Sunil</span> Khilari
              </p>
              <p className="mt-1 text-[13px] sm:text-[15px] lg:text-[16px] font-semibold text-[#1E293B] tracking-wide">
                Educator <span className="mx-1 sm:mx-1.5 text-slate-400 font-normal">|</span> Researcher{' '}
                <span className="mx-1 sm:mx-1.5 text-slate-400 font-normal">|</span> Technology Innovator
              </p>
            </div>

            {/* Concise Research & Education Vision */}
            <p className="mt-2.5 sm:mt-3 max-w-[50ch] text-[13.5px] sm:text-[15px] lg:text-[16px] font-medium text-[#334155] leading-relaxed">
              Connecting Computer Science, Emerging Technologies and Real-World
              Applications for a Smarter, Sustainable Future.
            </p>

            {/* 2 Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#6D28D9] to-[#4338CA] text-white text-xs sm:text-sm font-semibold shadow-[0_8px_22px_rgba(109,40,217,0.35)] hover:shadow-[0_10px_28px_rgba(109,40,217,0.45)] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <UserCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Know More</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white border border-slate-700/75 text-[#0F172A] text-xs sm:text-sm font-semibold shadow-xs hover:bg-slate-50 hover:border-[#6D28D9] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <FileCheck2 className="w-4 h-4 text-[#0F172A] shrink-0" aria-hidden="true" />
                <span>View Profile</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('nobel-laureates')}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#481525] border border-[#C69A58]/50 text-[#F8F5F0] text-xs sm:text-sm font-semibold shadow-xs hover:bg-[#641E32] hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <Atom className="w-4 h-4 text-[#C69A58] shrink-0" aria-hidden="true" />
                <span>Interaction with Nobel Laureates</span>
              </button>
            </div>
          </div>

          {/* Right Portrait + Motto Showcase (Dedicated Campus Stage Card on Mobile, Seamless Backdrop on Tablet/Laptop) */}
          <div className="md:col-span-6 w-full self-end relative rounded-2xl md:rounded-none overflow-hidden md:overflow-visible bg-slate-900 md:bg-transparent mb-2 md:mb-0">
            {/* Mobile-only dedicated campus backdrop inside the portrait card */}
            <div aria-hidden="true" className="md:hidden absolute inset-0 pointer-events-none">
              <img
                src={assetUrl('/images/hero/campus-sky-clean.webp')}
                alt=""
                width={1440}
                height={804}
                loading="eager"
                className="w-full h-full object-cover object-center opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090D26]/90 via-[#090D26]/25 to-transparent" />
            </div>

            <div className="relative z-10 flex flex-row items-end justify-between sm:justify-center md:justify-end pt-4 px-3 sm:px-6 md:p-0">
              <div className="relative z-10 shrink-0 w-[195px] sm:w-[245px] md:w-[235px] lg:w-[340px] xl:w-[395px] md:-mb-2 lg:mb-2 leading-none">
                <img
                  src={assetUrl('/images/portraits/portrait-hero-cutout.webp')}
                  alt="Dr. Sunil Khilari — Educator, Researcher, and Technology Innovator"
                  width={600}
                  height={600}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="block w-full h-auto object-contain object-bottom drop-shadow-[0_12px_26px_rgba(15,23,42,0.38)] select-none"
                />
              </div>

              <div className="relative z-20 text-left pb-4 sm:pb-6 md:pb-12 lg:pb-16 -ml-4 sm:-ml-2 lg:-ml-4 pr-1 sm:pr-0 shrink-0">
                <p className="font-script font-bold text-[1.45rem] sm:text-3xl md:text-[1.45rem] lg:text-[2.15rem] leading-[1.06] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  <span className="block">Learn</span>
                  <span className="block ml-1.5 sm:ml-2">Innovate</span>
                  <span className="block ml-3 sm:ml-4 text-[#F8FAFC]">Transform...</span>
                </p>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 165 20"
                  className="w-24 sm:w-32 md:w-24 lg:w-36 h-3 sm:h-4 mt-1 ml-1 sm:ml-2"
                >
                  <path
                    d="M4 15 Q82 3 160 6"
                    stroke="#F59E0B"
                    strokeWidth="3.2"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M22 18 Q92 9 152 10"
                    stroke="#FBBF24"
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

      {/* Floating Frosted White Pill KPI Bar (Clean Spacing on Mobile, Overlapping Bottom Seam on Tablet & Laptop) */}
      <div className="relative z-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 mt-3 md:-mt-6 lg:-mt-10">
        <div className="rounded-2xl sm:rounded-3xl lg:rounded-full bg-white/95 backdrop-blur-md border border-slate-200/85 shadow-[0_14px_42px_rgba(15,23,42,0.11)] px-3 sm:px-6 lg:px-8 py-3 sm:py-3.5 lg:py-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 md:gap-0 md:divide-x md:divide-slate-200">
            {HERO_STATS.map((stat) => (
              <AnimatedKpiItem key={stat.id} stat={stat} />
            ))}
          </div>
        </div>
      </div>

      {/* 4 Feature Showcase Cards matching Reference Image */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {/* Card 1: About Me + Sprouting Soil Illustration */}
          <article className="academic-card relative rounded-2xl bg-white border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)] p-6 overflow-hidden flex flex-col justify-between min-h-[255px]">
            {/* Bottom-right Violet + Golden Soil & Sprout Corner Visual */}
            <svg
              aria-hidden="true"
              viewBox="0 0 220 180"
              className="absolute bottom-0 right-0 w-44 h-36 pointer-events-none"
            >
              <defs>
                <linearGradient id="card1-purple-wave" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#6D28D9" stopOpacity="0.82" />
                </linearGradient>
                <linearGradient id="card1-gold-wave" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.25" />
                </linearGradient>
                <linearGradient id="soil-mound" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#78350F" />
                  <stop offset="100%" stopColor="#291205" />
                </linearGradient>
              </defs>
              <path d="M120 180 Q155 75 220 20 L220 180 Z" fill="url(#card1-purple-wave)" />
              <path d="M55 180 Q145 140 220 95 L220 180 Z" fill="url(#card1-gold-wave)" />
              <path d="M85 180 Q155 112 220 132 L220 180 Z" fill="url(#soil-mound)" />
              {/* Green Sprout */}
              <g className="animate-float-soft">
                <path d="M168 134 Q167 104 168 92" stroke="#65A30D" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                <path d="M168 102 C150 96, 140 82, 146 72 C158 72, 168 85, 168 102 Z" fill="#84CC16" />
                <path d="M168 102 C184 96, 195 82, 190 73 C178 73, 168 86, 168 102 Z" fill="#65A30D" />
                <path d="M168 95 C163 82, 166 72, 171 67 C174 74, 173 86, 168 95 Z" fill="#BEF264" />
              </g>
            </svg>

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0F172A]">
                  <ImageIcon className="w-4 h-4" aria-hidden="true" />
                </span>
                <h2 className="font-bold text-xl text-[#0F172A]">About Me</h2>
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
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#090D16] text-white text-xs font-semibold hover:bg-[#1E1B4B] transition-colors shadow-xs min-h-[38px]"
              >
                <span>Read More</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card 2: Professional Journey */}
          <article className="academic-card relative rounded-2xl bg-white border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)] p-6 overflow-hidden flex flex-col justify-between min-h-[255px]">
            {/* Warm Golden Diagonal Corner Accent */}
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-8 w-44 h-36 rounded-tl-[80px] bg-gradient-to-tl from-[#FDE68A]/70 via-[#FEF3C7]/45 to-transparent pointer-events-none"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0F172A]">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                </span>
                <h2 className="font-bold text-xl text-[#0F172A]">Professional Journey</h2>
              </div>

              <div className="mt-4 relative pl-5 space-y-2.5">
                <span
                  aria-hidden="true"
                  className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-slate-200"
                />

                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[20px] top-1.5 w-3 h-3 rounded-full bg-[#F59E0B] ring-2 ring-white"
                  />
                  <p className="text-xs font-bold text-[#0F172A]">Feb 2024 – Present</p>
                  <p className="text-[11.5px] text-slate-600 leading-snug">
                    <span className="font-semibold text-[#0F172A]">Asso. Professor</span> – Navsahyadri Group of Institutions, Pune
                  </p>
                </div>

                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[20px] top-1.5 w-3 h-3 rounded-full bg-[#F59E0B] ring-2 ring-white"
                  />
                  <p className="text-xs font-bold text-[#0F172A]">
                    Ph.D. in Computer Application
                  </p>
                  <p className="text-[11.5px] text-slate-600 leading-snug">
                    Bharati Vidyapeeth University, Pune
                  </p>
                </div>

                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[20px] top-1.5 w-3 h-3 rounded-full bg-[#6D28D9] ring-2 ring-white"
                  />
                  <p className="text-xs font-bold text-[#0F172A]">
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
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-[#B45309]/55 text-[#0F172A] text-xs font-semibold hover:bg-amber-50 transition-colors min-h-[38px]"
              >
                <span>Explore Journey</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card 3: Key Highlights */}
          <article className="academic-card relative rounded-2xl bg-white border border-slate-200/90 shadow-[0_10px_28px_rgba(15,23,42,0.06)] p-6 overflow-hidden flex flex-col justify-between min-h-[255px]">
            {/* Soft Sky-Indigo Diagonal Corner Accent */}
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-8 w-44 h-36 rounded-tl-[80px] bg-gradient-to-tl from-[#93C5FD]/55 via-[#DBEAFE]/45 to-transparent pointer-events-none"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center text-[#F59E0B]">
                  <Star className="w-4 h-4 fill-[#F59E0B]" aria-hidden="true" />
                </span>
                <h2 className="font-bold text-xl text-[#0F172A]">Key Highlights</h2>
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
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-[#6D28D9]/55 text-[#0F172A] text-xs font-semibold hover:bg-violet-50 transition-colors min-h-[38px]"
              >
                <span>View Achievements</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </article>

          {/* Card 4: Dark Midnight Spotlight — Together for a Knowledge Driven World... */}
          <button
            type="button"
            onClick={() => onNavigate('research')}
            className="academic-card relative rounded-2xl bg-gradient-to-br from-[#070E26] via-[#0F1B44] to-[#1D1B54] text-white border border-indigo-900/60 shadow-[0_14px_34px_rgba(15,23,42,0.2)] p-6 overflow-hidden text-left flex items-center justify-between min-h-[255px] group"
          >
            {/* Subtle Cosmic Radial Glow */}
            <div
              aria-hidden="true"
              className="absolute right-4 top-6 w-36 h-36 rounded-full bg-[#38BDF8]/25 blur-2xl animate-glow-pulse pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute right-8 bottom-4 w-32 h-20 rounded-full bg-[#F59E0B]/25 blur-xl pointer-events-none"
            />

            {/* Calligraphic Typography on Left */}
            <div className="relative z-20 pr-2">
              <p className="font-script font-bold text-[1.45rem] sm:text-[1.75rem] leading-[1.12] text-white">
                <span className="block">Together</span>
                <span className="block text-lg sm:text-xl text-slate-200 ml-2 sm:ml-3">for a</span>
                <span className="block text-[#FBBF24] text-[1.6rem] sm:text-[1.9rem]">Knowledge</span>
                <span className="block text-white text-[1.35rem] sm:text-[1.6rem]">Driven World...</span>
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 group-hover:translate-x-1 transition-transform">
                <span>Explore Research</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </span>
            </div>

            {/* Right Illuminated Neural Lightbulb + Open Book Visual */}
            <div
              aria-hidden="true"
              className="relative z-10 shrink-0 w-24 sm:w-32 lg:w-36 h-40 sm:h-44 flex flex-col items-center justify-end"
            >
              {/* Glowing Neural Bulb */}
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-sky-300/60 shadow-[0_0_28px_rgba(56,189,248,0.55)] bg-[#091534] mb-1">
                <img
                  src={assetUrl('/images/hero/research-ai-iot.webp')}
                  alt=""
                  width={360}
                  height={360}
                  loading="eager"
                  className="w-full h-full object-cover scale-110 mix-blend-screen"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-amber-400/20 to-white/25" />
              </div>

              {/* Bulb Base & Open Illuminated Book SVG */}
              <svg viewBox="0 0 140 66" className="w-28 sm:w-36 h-14 sm:h-16 -mt-3">
                <rect x="60" y="2" width="20" height="8" rx="2" fill="#94A3B8" />
                <rect x="62" y="10" width="16" height="5" rx="2" fill="#64748B" />
                {/* Open Pages */}
                <path
                  d="M12 44 Q42 22 70 40 Q98 22 128 44 L120 58 Q94 42 70 56 Q46 42 20 58 Z"
                  fill="#F8FAFC"
                  stroke="#F59E0B"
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
        <div className="rounded-2xl bg-white/95 border border-slate-200/90 shadow-[0_8px_24px_rgba(15,23,42,0.05)] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 pb-3.5">
            <div className="flex items-center gap-3.5">
              <div className="hidden sm:block rounded-xl bg-white border border-slate-200 px-2.5 py-1 shadow-xs shrink-0">
                <img
                  src={assetUrl(PROFILE.brandLogoUrl)}
                  alt="Dr. Sunil Khilari PhD — Research, Innovation, Excellence"
                  width={760}
                  height={428}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto object-contain block"
                />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#6D28D9]">
                  Verified Academic, IP &amp; Mentorship Metrics
                </p>
                <h2 className="font-editorial font-bold text-lg sm:text-xl text-[#0F172A]">
                  Impact Across Research, Patents, Industry &amp; Student Success
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('nobel-laureates')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#481525] text-[#F8F5F0] text-xs font-semibold hover:bg-[#641E32] transition-colors self-start sm:self-auto shrink-0"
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
                className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5 hover:border-[#6D28D9]/40 transition-colors"
              >
                <dd className="font-extrabold text-base sm:text-lg text-[#0F172A] tabular-nums leading-tight">
                  {stat.value}
                </dd>
                <dt className="mt-0.5 text-[11px] font-medium text-slate-600 leading-snug">
                  {stat.label}
                </dt>
                {stat.sublabel && (
                  <p className="mt-0.5 text-[10px] font-semibold text-[#6D28D9]">
                    {stat.sublabel}
                  </p>
                )}
              </div>
            ))}
          </dl>

          {/* Institutional Emblems & Educator Credentials Bar */}
          <div className="pt-3 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5">
              <img
                src={assetUrl('/images/profile-gallery/innovation-ambassador-seal.webp')}
                alt="Innovation Ambassador MoE Innovation Cell MIC logo"
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="w-11 h-11 rounded-lg object-contain bg-white border border-slate-200 p-0.5 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0F172A] leading-tight">
                  Innovation Ambassador
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  MoE&apos;s Innovation Cell (MIC) · ID {PROFILE.innovationAmbassadorId}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5">
              <img
                src={assetUrl('/images/profile-gallery/award-iitb-frame.webp')}
                alt="IIT Bombay Knowledge Tree Spoken Tutorial Award"
                width={44}
                height={44}
                loading="lazy"
                decoding="async"
                className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0F172A] leading-tight">
                  IIT Bombay Awardee
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Best Spoken Tutorial Promoting Award (FOSSEE)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5">
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-lg bg-[#481525] text-[#C69A58] border border-[#C69A58]/50 flex flex-col items-center justify-center shrink-0 font-bold leading-none"
              >
                <span className="text-[11px] tracking-wider">ISTE</span>
                <span className="text-[8px] text-[#F8F5F0]/85 mt-0.5">LIFE</span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0F172A] leading-tight">
                  ISTE Life Membership
                </p>
                <p className="text-[11px] text-slate-600 leading-snug">
                  Indian Society for Technical Education (LMISTE)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-3 py-2.5">
              <div
                aria-hidden="true"
                className="w-11 h-11 rounded-lg bg-violet-50 border border-violet-200 text-[#6D28D9] flex items-center justify-center shrink-0"
              >
                <Award className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0F172A] leading-tight">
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

      {/* Bottom Contributions & Connect Ribbon matching Reference */}
      <div className="relative z-10 bg-white border-t border-slate-200/80">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Left Purple Pill + Contribution Shortcut Links */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3.5 w-full lg:w-auto">
            <button
              type="button"
              onClick={() => onNavigate('publications')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#4F46E5] text-white text-xs sm:text-[13px] font-semibold shadow-sm hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            >
              <span>My Contributions</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 text-xs sm:text-[13px] font-medium text-[#0F172A]">
              <button
                type="button"
                onClick={() => onNavigate('nobel-laureates')}
                className="inline-flex items-center gap-1.5 text-[#481525] font-semibold hover:text-[#6D28D9] transition-colors py-1"
              >
                <Atom className="w-4 h-4 text-[#B8794B]" aria-hidden="true" />
                <span>Nobel Laureates</span>
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-slate-300">|</span>

              <button
                type="button"
                onClick={() => onNavigate('teaching')}
                className="inline-flex items-center gap-1.5 hover:text-[#6D28D9] transition-colors py-1"
              >
                <GraduationCap className="w-4 h-4 text-[#0F172A]" aria-hidden="true" />
                <span>Teaching Excellence</span>
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-slate-300">|</span>

              <button
                type="button"
                onClick={() => onNavigate('research')}
                className="inline-flex items-center gap-1.5 hover:text-[#6D28D9] transition-colors py-1"
              >
                <Microscope className="w-4 h-4 text-[#0F172A]" aria-hidden="true" />
                <span>Research Impact</span>
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-slate-300">|</span>

              <button
                type="button"
                onClick={() => onNavigate('innovation')}
                className="inline-flex items-center gap-1.5 hover:text-[#6D28D9] transition-colors py-1"
              >
                <Lightbulb className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                <span>Innovation</span>
              </button>

              <span aria-hidden="true" className="hidden sm:inline text-slate-300">|</span>

              <button
                type="button"
                onClick={() => onNavigate('teaching')}
                className="inline-flex items-center gap-1.5 hover:text-[#6D28D9] transition-colors py-1"
              >
                <Users className="w-4 h-4 text-[#0F172A]" aria-hidden="true" />
                <span>Social Contribution</span>
              </button>
            </div>
          </div>

          {/* Right Connect Bar with Dark Navy & Amber Wave Accent */}
          <div className="relative flex items-center justify-center max-w-full shrink-0">
            <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-2xl sm:rounded-full bg-[#090D26] text-white border border-amber-400/50 shadow-sm max-w-full">
              <span className="text-[11.5px] sm:text-xs font-semibold text-slate-200 whitespace-nowrap">
                Connect with me
              </span>
              <span aria-hidden="true" className="hidden sm:inline-block h-4 w-px bg-slate-600" />
              <div className="flex items-center gap-2">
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
                  href={ORCID_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ORCID Registry 0000-0001-9197-0608"
                  title="ORCID: 0000-0001-9197-0608"
                  className="w-7 h-7 rounded-md bg-[#4D7C0F] text-white text-[10px] font-extrabold flex items-center justify-center hover:scale-105 transition-transform"
                >
                  iD
                </a>
                <a
                  href={PROFILE.domainHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Academic Website"
                  title="Academic Website"
                  className="w-7 h-7 rounded-md bg-[#1E293B] text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`tel:${PROFILE.phoneHref}`}
                  aria-label="Call Dr. Sunil Khilari"
                  title={PROFILE.phoneDisplay}
                  className="w-7 h-7 rounded-full bg-white text-[#0F172A] flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Dr. Sunil Khilari"
                  title={PROFILE.email}
                  className="w-7 h-7 rounded-md bg-[#334155] text-white flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  aria-label="Open Contact & Collaboration Form"
                  title="Open Contact & Academic Profiles"
                  className="w-7 h-7 rounded-md bg-[#6D28D9] text-white flex items-center justify-center hover:scale-105 transition-transform"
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
