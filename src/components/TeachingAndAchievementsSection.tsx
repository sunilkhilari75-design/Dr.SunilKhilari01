import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Atom,
  BookOpenCheck,
  ClipboardCheck,
  Expand,
  FileDown,
  HandHeart,
  Lightbulb,
  Mic,
  Network,
  PenTool,
  ShieldAlert,
  Star,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import {
  AWARDS_LIST,
  BEYOND_CLASSROOM_ITEMS,
  NATIONAL_ROLES,
  NOBEL_LAUREATES_MEET,
  PROFILE,
  SERVICE_PILLARS,
  SUBJECTS_TAUGHT,
  TEACHING_HIGHLIGHTS,
  TEACHING_STATS,
} from '../data/profile';
import { useCountUpOnVisible } from '../hooks/useCountUpOnVisible';
import { assetUrl } from '../utils/assetUrl';
import { SafeImage } from './SafeImage';

const ROLE_ICONS = {
  'phd-guide': UserCheck,
  bos: Network,
  sih: Lightbulb,
  iic: Star,
  sppu: ShieldAlert,
  nobel: Atom,
} as const;

const BEYOND_ICONS = {
  orphanages: BookOpenCheck,
  homeless: HandHeart,
  'cyber-talks': Mic,
} as const;

const SERVICE_ICONS = {
  memberships: Users,
  editorial: PenTool,
  leadership: ClipboardCheck,
} as const;

interface PreviewMedia {
  src: string;
  title: string;
  subtitle: string;
  description?: string;
}

function TeachingStatCard({
  value,
  caption,
  dark,
}: {
  value: string;
  caption: string;
  dark: boolean;
}) {
  const numericValue = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = value.includes('+') ? '+' : '';
  const { ref, count } = useCountUpOnVisible(numericValue);

  return (
    <article
      ref={ref}
      className={`academic-card rounded-xl border p-6 shadow-xs ${
        dark
          ? 'bg-[#481525] text-[#F8F5F0] border-[#C69A58]/40'
          : 'bg-[#FFFFFF] text-[#252525] border-[#B8794B]/25'
      }`}
    >
      <p
        className={`font-editorial font-bold text-4xl tabular-nums ${
          dark ? 'text-[#C69A58]' : 'text-[#641E32]'
        }`}
      >
        {count.toLocaleString('en-IN')}
        {suffix}
      </p>
      <p
        className={`mt-2 text-xs sm:text-[13px] leading-relaxed ${
          dark ? 'text-[#E9DFC1]' : 'text-[#252525]/75'
        }`}
      >
        {caption}
      </p>
    </article>
  );
}

export function TeachingAndAchievementsSection() {
  const [selectedAwardYear, setSelectedAwardYear] = useState<string>('All');
  const [previewMedia, setPreviewMedia] = useState<PreviewMedia | null>(null);
  const closePreviewRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const awardYears = useMemo(() => {
    return ['All', ...Array.from(new Set(AWARDS_LIST.map((a) => a.year)))];
  }, []);

  const filteredAwards = useMemo(() => {
    if (selectedAwardYear === 'All') return AWARDS_LIST;
    return AWARDS_LIST.filter((a) => a.year === selectedAwardYear);
  }, [selectedAwardYear]);

  const openPreview = (media: PreviewMedia) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setPreviewMedia(media);
  };

  const closePreview = () => {
    setPreviewMedia(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (!previewMedia) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closePreviewRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePreview();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [previewMedia]);

  return (
    <>
      {/* Awards & Honours Timeline with Prominent Documentary Photographs & Year Filter */}
      <section
        id="achievements"
        className="scroll-mt-20 relative py-14 lg:py-20 bg-[#481525] text-[#F8F5F0] border-b border-[#C69A58]/30 overflow-hidden"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C69A58]">
                Honours &amp; Citations · 2017–2025
              </p>
              <h2 className="mt-1.5 font-editorial font-bold text-3xl sm:text-4xl text-[#F8F5F0]">
                Awards &amp; Honours Timeline
              </h2>
              <p className="mt-2 text-sm text-[#E9DFC1]/85 max-w-2xl">
                International, national, institutional, and cyber-safety honours spanning 2017–2025. Select any honour card to view full documentary evidence.
              </p>
            </div>

            <a
              href={assetUrl(PROFILE.achievementsPdfUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#C69A58]/55 bg-[#641E32] text-[#F8F5F0] text-xs sm:text-sm font-semibold hover:bg-[#350D1A] transition-colors whitespace-nowrap self-start sm:self-auto min-h-[42px] shadow-xs"
            >
              <FileDown className="w-4 h-4 text-[#C69A58]" aria-hidden="true" />
              <span>14-Year Achievements Summary PDF</span>
            </a>
          </div>

          {/* Award Year Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter awards by year"
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {awardYears.map((yr) => (
              <button
                key={yr}
                type="button"
                role="tab"
                aria-selected={selectedAwardYear === yr}
                onClick={() => setSelectedAwardYear(yr)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors min-h-[36px] tabular-nums ${
                  selectedAwardYear === yr
                    ? 'bg-[#B8794B] text-[#FFFFFF] border-[#C69A58] shadow-xs'
                    : 'bg-[#350D1A]/75 text-[#E9DFC1] border-[#C69A58]/25 hover:border-[#C69A58]'
                }`}
              >
                {yr === 'All' ? `All Years (${AWARDS_LIST.length})` : yr}
              </button>
            ))}
          </div>

          {/* Balanced Visual Documentary Cards Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {filteredAwards.map((award) => {
              const isPortraitOrStage =
                award.imageSrc?.includes('portrait-award') ||
                award.imageSrc?.includes('felicitation') ||
                award.imageSrc?.includes('dronacharya') ||
                award.imageSrc?.includes('nashik');

              return (
                <article
                  key={`${award.title}-${award.year}`}
                  className="academic-card group rounded-2xl bg-[#F8F5F0] text-[#252525] border border-[#C69A58]/35 overflow-hidden shadow-[0_12px_28px_rgba(20,5,10,0.32)] flex flex-col justify-between"
                >
                  <div>
                    {/* Prominent Documentary Photo Header */}
                    {award.imageSrc && (
                      <button
                        type="button"
                        onClick={() =>
                          openPreview({
                            src: award.imageSrc!,
                            title: award.title,
                            subtitle: `${award.year} · ${award.issuer}`,
                            description: award.description,
                          })
                        }
                        aria-label={`View full documentary photo for ${award.title}`}
                        className="relative block w-full aspect-[16/10] overflow-hidden bg-[#260A13] border-b border-[#B8794B]/25 text-left cursor-pointer"
                      >
                        <SafeImage
                          src={award.imageSrc}
                          alt={award.imageAlt ?? award.title}
                          width={480}
                          height={300}
                          className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                            isPortraitOrStage ? 'object-top' : 'object-center'
                          }`}
                          fallbackTitle={award.title}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#260A13]/65 via-transparent to-transparent"
                        />
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                          <span className="px-2.5 py-0.5 rounded-md bg-[#481525]/92 text-[#C69A58] font-mono text-xs font-bold tabular-nums border border-[#C69A58]/40">
                            {award.year}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-[#F8F5F0]/92 text-[#481525] text-[10px] font-bold uppercase tracking-wider">
                            {award.category}
                          </span>
                        </div>
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#260A13]/85 text-[#F8F5F0] text-[10px] font-semibold opacity-90 group-hover:opacity-100 transition-opacity"
                        >
                          <Expand className="w-3 h-3 text-[#C69A58]" />
                          <span>View Photo</span>
                        </span>
                      </button>
                    )}

                    {/* Award Details */}
                    <div className="p-4 sm:p-5">
                      <h3 className="font-editorial font-bold text-base sm:text-[17px] text-[#481525] leading-snug">
                        {award.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#B8794B] leading-snug">
                        {award.issuer}
                      </p>
                      <p className="mt-2 text-xs text-[#252525]/80 leading-relaxed">
                        {award.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* National Roles and Recognition */}
      <section className="py-14 lg:py-18 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-center text-[#4C1D95]">
            National roles and recognition
          </h2>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-5 flex flex-col items-center">
                <SafeImage
                  src="/images/profile-gallery/innovation-ambassador-seal.webp"
                  alt="Official MoE Innovation Ambassador Seal ID SIA2022163045"
                  width={460}
                  height={442}
                  className="w-60 h-auto object-contain"
                  fallbackTitle="MoE Innovation Ambassador"
                />
              </div>

              <p className="font-display italic text-sm text-[#4C1D95] leading-relaxed">
                Innovation Ambassador, MoE&apos;s Innovation Cell (MIC) &amp; AICTE — ID{' '}
                {PROFILE.innovationAmbassadorId}
              </p>

              <button
                type="button"
                onClick={() =>
                  openPreview({
                    src: '/images/gallery/toycathon-evaluator-award.webp',
                    title: 'Toycathon National Evaluator Appreciation',
                    subtitle: '2021 · Six Ministries of the Government of India',
                    description:
                      'Official national evaluator citation jointly signed by 6 Union Ministries.',
                  })
                }
                className="w-full text-left flex items-center gap-4 rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-3 hover:border-[#F59E0B] transition-colors"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden border border-[#E2E8F0] bg-white shrink-0">
                  <SafeImage
                    src="/images/gallery/toycathon-evaluator-award.webp"
                    alt="Appreciation received from six Ministries of the Government of India as Toycathon Evaluator"
                    width={184}
                    height={184}
                    className="w-full h-full object-cover"
                    fallbackTitle="Toycathon Citation"
                  />
                </div>
                <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                  Appreciated by six ministries of the Government of India as Toycathon national evaluator (click to view)
                </p>
              </button>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {NATIONAL_ROLES.map((role) => {
                const Icon = ROLE_ICONS[role.id as keyof typeof ROLE_ICONS];
                const isGold = role.accent === 'gold';
                return (
                  <article
                    key={role.id}
                    className="academic-card rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-5 flex items-start gap-4"
                  >
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 ${
                        isGold ? 'bg-[#F59E0B]' : 'bg-[#4C1D95]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[#4C1D95]">
                        {role.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-[13px] text-[#475569] leading-relaxed">
                        {role.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interaction with Nobel Laureates */}
      <section
        id="nobel-laureates"
        className="scroll-mt-20 py-14 lg:py-20 bg-[#240B14] text-[#F8F5F0] border-b border-[#C69A58]/30"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C69A58]">
              IIIT Allahabad · 6th Nobel Laureate Science Conclave
            </p>
            <h2 className="mt-2 font-editorial font-bold text-3xl sm:text-4xl text-[#F8F5F0]">
              Interaction with Nobel Laureates
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Left Column: Plenary Stage Photo + Narrative + Walter Kohn & Conclave Session */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl overflow-hidden border border-[#C69A58]/40 bg-[#35101D] shadow-lg">
                <button
                  type="button"
                  onClick={() =>
                    openPreview({
                      src: '/images/profile-gallery/nobel-conclave-plenary.webp',
                      title: '6th Nobel Laureate Science Conclave Plenary — IIIT Allahabad',
                      subtitle: '2014 · Selected Doctoral Research Participant',
                      description:
                        'Plenary stage assembly of Nobel Laureates, Turing Awardees, and eminent scientists at IIIT Allahabad.',
                    })
                  }
                  aria-label="Inspect 6th Nobel Laureate Science Conclave plenary photo"
                  className="group relative block w-full aspect-[16/9] overflow-hidden bg-[#18070D] cursor-pointer"
                >
                  <SafeImage
                    src="/images/profile-gallery/nobel-conclave-plenary.webp"
                    alt="6th Nobel Laureate Science Conclave at IIIT Allahabad"
                    width={988}
                    height={554}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle="IIIT Allahabad Science Conclave"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#240B14]/90 text-[#F8F5F0] text-[10.5px] font-semibold border border-[#C69A58]/40"
                  >
                    <Expand className="w-3 h-3 text-[#C69A58]" />
                    <span>Plenary Photo</span>
                  </span>
                </button>

                <div className="p-5">
                  <p className="text-sm text-[#E9DFC1] leading-relaxed">
                    Selected for the 6th Nobel Laureate Science Conclave at IIIT
                    Allahabad, where he discussed his doctoral research directly with
                    Nobel laureates in physics and chemistry and a Turing Award winner.
                  </p>
                </div>
              </div>

              {/* Additional Conclave Encounters filling left column cleanly */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <figure className="rounded-xl overflow-hidden border border-[#C69A58]/35 bg-[#F8F5F0] text-[#252525]">
                  <button
                    type="button"
                    onClick={() =>
                      openPreview({
                        src: '/images/gallery/nobel-walter-kohn.webp',
                        title: 'Prof. Walter Kohn, Nobel Chemistry 1998',
                        subtitle: '2014 · 6th Nobel Laureate Science Conclave, IIIT Allahabad',
                        description:
                          'Research conversation with Nobel Laureate in Chemistry Prof. Walter Kohn.',
                      })
                    }
                    className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#18070D] cursor-pointer"
                  >
                    <SafeImage
                      src="/images/gallery/nobel-walter-kohn.webp"
                      alt="Dr. Sunil Khilari with Nobel Laureate Prof. Walter Kohn"
                      width={420}
                      height={315}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      fallbackTitle="Prof. Walter Kohn"
                    />
                  </button>
                  <figcaption className="p-3">
                    <p className="font-editorial font-bold text-xs text-[#481525] leading-snug">
                      Prof. Walter Kohn
                    </p>
                    <p className="text-[11px] font-medium text-[#B8794B] mt-0.5">
                      Nobel Chemistry 1998
                    </p>
                  </figcaption>
                </figure>

                <figure className="rounded-xl overflow-hidden border border-[#C69A58]/35 bg-[#F8F5F0] text-[#252525]">
                  <button
                    type="button"
                    onClick={() =>
                      openPreview({
                        src: '/images/gallery/nobel-conclave-iiit.webp',
                        title: 'IIIT Allahabad Science Conclave Session',
                        subtitle: '2014 · 6th Science Conclave of Nobel Laureates',
                      })
                    }
                    className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#18070D] cursor-pointer"
                  >
                    <SafeImage
                      src="/images/gallery/nobel-conclave-iiit.webp"
                      alt="Session at 6th Nobel Laureate Science Conclave, IIIT Allahabad"
                      width={420}
                      height={315}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      fallbackTitle="Conclave Session"
                    />
                  </button>
                  <figcaption className="p-3">
                    <p className="font-editorial font-bold text-xs text-[#481525] leading-snug">
                      IIIT Allahabad Conclave
                    </p>
                    <p className="text-[11px] font-medium text-[#B8794B] mt-0.5">
                      Plenary Dialogue
                    </p>
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* Right Column: 2x2 Square Museum Portrait Grid Matching Native Proportions */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {NOBEL_LAUREATES_MEET.map((item) => {
                const [namePart, awardPart] = item.caption.split(',');
                return (
                  <figure
                    key={item.caption}
                    className="academic-card group rounded-2xl overflow-hidden border border-[#C69A58]/40 bg-[#F8F5F0] text-[#252525] shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        openPreview({
                          src: item.src,
                          title: item.caption,
                          subtitle: '2014 · 6th Nobel Laureate Science Conclave, IIIT Allahabad',
                        })
                      }
                      aria-label={`View full photograph with ${item.caption}`}
                      className="relative block w-full aspect-square overflow-hidden bg-[#18070D] cursor-pointer"
                    >
                      <SafeImage
                        src={item.src}
                        alt={item.caption}
                        width={360}
                        height={340}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                        fallbackTitle={item.caption}
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#240B14]/90 text-[#F8F5F0] text-[10px] font-semibold border border-[#C69A58]/40"
                      >
                        <Expand className="w-3 h-3 text-[#C69A58]" />
                        <span>View Photo</span>
                      </span>
                    </button>
                    <figcaption className="p-3.5 sm:p-4">
                      <p className="font-editorial font-bold text-sm text-[#481525] leading-snug">
                        {namePart?.trim()}
                      </p>
                      {awardPart && (
                        <p className="mt-0.5 text-xs font-semibold text-[#B8794B]">
                          {awardPart.trim()}
                        </p>
                      )}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Section (Zero-pill structured Subject Grid + Balanced Photographic Showcase) */}
      <section
        id="teaching"
        className="scroll-mt-20 py-14 lg:py-20 bg-[#F8F5F0] border-b border-[#B8794B]/20"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8794B]">
                Pedagogy &amp; Student Mentorship
              </p>
              <h2 className="mt-1.5 font-editorial font-bold text-3xl sm:text-4xl text-[#481525]">
                Teaching that turns students into creators
              </h2>
            </div>

            <a
              href={assetUrl(PROFILE.teachingPdfUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#B8794B]/45 bg-[#FFFFFF] text-[#481525] text-xs sm:text-sm font-semibold hover:bg-[#641E32] hover:text-[#F8F5F0] transition-colors whitespace-nowrap self-start sm:self-auto min-h-[42px] shadow-xs"
            >
              <FileDown className="w-4 h-4 text-[#B8794B]" aria-hidden="true" />
              <span>Teaching Portfolio PDF</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEACHING_STATS.map((stat) => (
              <TeachingStatCard
                key={stat.value}
                value={stat.value}
                caption={stat.caption}
                dark={stat.dark}
              />
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Courses & Subjects Taught + Key Teaching Highlights */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <h3 className="font-editorial font-bold text-xl text-[#481525] mb-4">
                  Postgraduate Courses &amp; Subjects Taught
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SUBJECTS_TAUGHT.map((subject, idx) => (
                    <div
                      key={subject}
                      className="rounded-xl bg-[#FFFFFF] border border-[#B8794B]/25 px-4 py-3 flex items-center gap-3 shadow-xs hover:border-[#641E32]/45 transition-colors"
                    >
                      <span className="font-mono text-xs font-bold text-[#B8794B] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#252525]">
                        {subject}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#FFFFFF] border border-[#B8794B]/25 p-5 shadow-xs">
                <h3 className="font-editorial font-bold text-base text-[#481525] mb-3">
                  Key Pedagogical Outcomes
                </h3>
                <ul className="space-y-2.5 text-sm text-[#252525]/85 leading-relaxed">
                  {TEACHING_HIGHLIGHTS.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-1.5 h-1.5 rounded-full bg-[#641E32] mt-2 shrink-0"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Balanced 2-Tier Visual Classroom, Lab & Project Mentorship Showcase */}
            <div className="lg:col-span-6 space-y-4">
              {/* Primary Infosys Mysore Photo */}
              <figure className="rounded-2xl overflow-hidden border border-[#B8794B]/30 bg-[#FFFFFF] shadow-xs">
                <button
                  type="button"
                  onClick={() =>
                    openPreview({
                      src: '/images/profile-gallery/teaching-infosys-mysore.webp',
                      title: 'Students at the Infosys Training Centre, Mysore',
                      subtitle: 'Industry Immersion Program · 182 MCA Students Coordinated',
                      description:
                        'Coordinated industry immersion visits connecting postgraduate students directly with enterprise software engineering teams at Infosys.',
                    })
                  }
                  aria-label="Inspect Infosys training centre photograph"
                  className="group relative block w-full aspect-[16/10] overflow-hidden bg-[#1D1216] cursor-pointer"
                >
                  <SafeImage
                    src="/images/profile-gallery/teaching-infosys-mysore.webp"
                    alt="Students at the Infosys training centre, Mysore"
                    width={700}
                    height={440}
                    className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle="Infosys Training Centre, Mysore"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#481525]/90 text-[#F8F5F0] text-[11px] font-semibold border border-[#C69A58]/40"
                  >
                    <Expand className="w-3 h-3 text-[#C69A58]" />
                    <span>View Photo</span>
                  </span>
                </button>
                <figcaption className="px-4 py-3 text-xs sm:text-[13px] font-semibold text-[#481525]">
                  Students at the Infosys Training Centre, Mysore
                </figcaption>
              </figure>

              {/* Secondary 2-Photo Lab & Student Creators Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <figure className="rounded-xl overflow-hidden border border-[#B8794B]/30 bg-[#FFFFFF] shadow-xs">
                  <button
                    type="button"
                    onClick={() =>
                      openPreview({
                        src: '/images/profile-gallery/workshop-c-cpp-lab.webp',
                        title: 'Computer Lab Mentoring & Spoken Tutorial Sessions',
                        subtitle: 'Hands-on C, C++, Python & R Programming Practicals',
                      })
                    }
                    className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#1D1216] cursor-pointer"
                  >
                    <SafeImage
                      src="/images/profile-gallery/workshop-c-cpp-lab.webp"
                      alt="Students participating in hands-on programming laboratory session"
                      width={480}
                      height={360}
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                      fallbackTitle="Computer Lab Mentoring"
                    />
                  </button>
                  <figcaption className="p-3 text-xs font-medium text-[#481525] leading-snug">
                    Hands-on Programming &amp; Spoken Tutorial Lab Sessions
                  </figcaption>
                </figure>

                <figure className="rounded-xl overflow-hidden border border-[#B8794B]/30 bg-[#FFFFFF] shadow-xs">
                  <button
                    type="button"
                    onClick={() =>
                      openPreview({
                        src: '/images/profile-gallery/student-project-comp.webp',
                        title: 'Student Project Mentorship & Innovation Competitions',
                        subtitle: '1,500+ MCA Software Development Projects Guided',
                      })
                    }
                    className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#1D1216] cursor-pointer"
                  >
                    <SafeImage
                      src="/images/profile-gallery/student-project-comp.webp"
                      alt="Dr. Sunil Khilari with student project competition winners"
                      width={480}
                      height={360}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                      fallbackTitle="Student Project Winners"
                    />
                  </button>
                  <figcaption className="p-3 text-xs font-medium text-[#481525] leading-snug">
                    Mentoring Student Innovators &amp; Project Awardees
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beyond the Classroom */}
      <section className="py-14 lg:py-18 bg-[#EEF2FF]/45 border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-center text-[#4C1D95]">
            Beyond the classroom
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            <figure className="md:col-span-4 flex flex-col">
              <div className="h-60 rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9]">
                <SafeImage
                  src="/images/profile-gallery/beyond-mysore-tour.webp"
                  alt="Student tour, Mysore"
                  width={594}
                  height={440}
                  className="w-full h-full object-cover"
                  fallbackTitle="Student tour, Mysore"
                />
              </div>
              <figcaption className="mt-2.5 font-display italic text-xs sm:text-[13px] text-[#475569]">
                Student tour, Mysore
              </figcaption>
            </figure>

            <figure className="md:col-span-5 flex flex-col">
              <div className="h-60 rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9]">
                <SafeImage
                  src="/images/profile-gallery/beyond-cybercrime-stage.webp"
                  alt="Cyber Crime Helpline Awards, 2017"
                  width={796}
                  height={440}
                  className="w-full h-full object-cover"
                  fallbackTitle="Cyber Crime Helpline Awards, 2017"
                />
              </div>
              <figcaption className="mt-2.5 font-display italic text-xs sm:text-[13px] text-[#475569]">
                Cyber Crime Helpline Awards, 2017
              </figcaption>
            </figure>

            <figure className="md:col-span-3 flex flex-col">
              <div className="h-60 rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9]">
                <SafeImage
                  src="/images/profile-gallery/beyond-tree-plantation.webp"
                  alt="Tree plantation drive"
                  width={362}
                  height={440}
                  className="w-full h-full object-cover"
                  fallbackTitle="Tree plantation drive"
                />
              </div>
              <figcaption className="mt-2.5 font-display italic text-xs sm:text-[13px] text-[#475569]">
                Tree plantation drive
              </figcaption>
            </figure>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {BEYOND_CLASSROOM_ITEMS.map((item) => {
              const Icon = BEYOND_ICONS[item.id];
              const isGold = item.accent === 'gold';
              return (
                <article
                  key={item.id}
                  className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-5 flex items-center gap-4"
                >
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 ${
                      isGold ? 'bg-[#F59E0B]' : 'bg-[#4C1D95]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs sm:text-[13.5px] font-medium text-[#0F172A] leading-relaxed">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Bodies & Academic Service */}
      <section className="py-14 lg:py-18 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-center text-[#4C1D95]">
            Professional bodies and academic service
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = SERVICE_ICONS[pillar.id];
              const isGold = pillar.accent === 'gold';
              return (
                <article
                  key={pillar.id}
                  className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] shadow-xs p-6"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0 ${
                        isGold ? 'bg-[#F59E0B]' : 'bg-[#4C1D95]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#4C1D95]">
                      {pillar.title}
                    </h3>
                  </div>

                  <ul className="space-y-2.5 text-sm text-[#0F172A] leading-relaxed">
                    {pillar.items.map((entry) => (
                      <li key={entry} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#4C1D95] mt-2 shrink-0"
                        />
                        <span>{entry}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Institutional Emblems, Educator Credentials & Featured Software Application Showcase */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <button
              type="button"
              onClick={() =>
                openPreview({
                  src: '/images/profile-gallery/innovation-ambassador-seal.webp',
                  title: "Innovation Ambassador — MoE's Innovation Cell (MIC)",
                  subtitle: `Official Credential · ID ${PROFILE.innovationAmbassadorId}`,
                  description:
                    "Recognized by the Ministry of Education's Innovation Cell (MIC) & AICTE to mentor institutional startups, IPR filings, and 3-star IIC initiatives.",
                })
              }
              className="academic-card text-left rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-4 flex items-center gap-3.5 hover:border-[#F59E0B]"
            >
              <SafeImage
                src="/images/profile-gallery/innovation-ambassador-seal.webp"
                alt="MoE Innovation Cell Innovation Ambassador Logo"
                width={64}
                height={64}
                className="w-16 h-16 rounded-lg object-contain bg-[#F8FAFC] border border-[#E2E8F0] p-1 shrink-0"
                fallbackTitle="MIC Seal"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                  MoE MIC Seal
                </p>
                <h4 className="text-sm font-bold text-[#4C1D95] leading-snug">
                  Innovation Ambassador
                </h4>
                <p className="text-xs text-[#475569] mt-0.5">
                  ID {PROFILE.innovationAmbassadorId}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                openPreview({
                  src: '/images/profile-gallery/award-iitb-frame.webp',
                  title: 'IIT Bombay Best Spoken Tutorial Promoting Award',
                  subtitle: '2024 · IIT Bombay Open Source GIS Day & FOSSEE',
                  description:
                    'Conferred by IIT Bombay for championing open-source R, Python, and Spoken Tutorial certifications.',
                })
              }
              className="academic-card text-left rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-4 flex items-center gap-3.5 hover:border-[#F59E0B]"
            >
              <SafeImage
                src="/images/profile-gallery/award-iitb-frame.webp"
                alt="IIT Bombay Knowledge Tree Spoken Tutorial Award Photo"
                width={64}
                height={64}
                className="w-16 h-16 rounded-lg object-cover border border-[#E2E8F0] shrink-0"
                fallbackTitle="IIT Bombay Award"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                  IIT Mumbai Award
                </p>
                <h4 className="text-sm font-bold text-[#4C1D95] leading-snug">
                  IIT Bombay FOSSEE &amp; ST
                </h4>
                <p className="text-xs text-[#475569] mt-0.5">
                  Knowledge Tree Citation
                </p>
              </div>
            </button>

            <article className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-4 flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="w-16 h-16 rounded-lg bg-[#481525] text-[#C69A58] border border-[#C69A58]/40 flex flex-col items-center justify-center shrink-0 font-bold"
              >
                <span className="text-sm tracking-wider">LMISTE</span>
                <span className="text-[9px] text-[#F8F5F0]/80 mt-0.5">INDIA</span>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                  15 Professional Bodies
                </p>
                <h4 className="text-sm font-bold text-[#4C1D95] leading-snug">
                  ISTE Life Member
                </h4>
                <p className="text-xs text-[#475569] mt-0.5">
                  Indian Society for Technical Education
                </p>
              </div>
            </article>

            <article className="rounded-xl bg-[#FFFFFF] border border-[#E2E8F0] p-4 flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="w-16 h-16 rounded-lg bg-[#EEF2FF] text-[#4C1D95] border border-[#4C1D95]/20 flex flex-col items-center justify-center shrink-0 font-bold"
              >
                <span className="text-lg font-extrabold leading-none">11</span>
                <span className="text-[9px] uppercase tracking-wide mt-0.5">Apps Led</span>
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B45309]">
                  Software Engineering
                </p>
                <h4 className="text-sm font-bold text-[#4C1D95] leading-snug">
                  Dilip Vengsarkar Cricket Academy
                </h4>
                <p className="text-xs text-[#475569] mt-0.5">
                  Completed Web Application Delivery
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Accessible Certificate / Award Lightbox Modal */}
      {previewMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="award-preview-title"
          className="fixed inset-0 z-50 bg-[#0F172A]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closePreview}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#FFFFFF] border-b border-[#E2E8F0] flex items-center justify-between gap-4">
              <p className="text-xs font-semibold text-[#B45309]">
                {previewMedia.subtitle}
              </p>
              <button
                ref={closePreviewRef}
                type="button"
                onClick={closePreview}
                aria-label="Close certificate preview"
                className="w-9 h-9 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#4C1D95] hover:bg-[#E2E8F0]/60 flex items-center justify-center"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="bg-[#0F172A] flex items-center justify-center max-h-[65vh] min-h-[260px]">
              <SafeImage
                src={previewMedia.src}
                alt={previewMedia.title}
                loading="eager"
                className="max-h-[65vh] w-auto max-w-full object-contain"
                fallbackTitle={previewMedia.title}
              />
            </div>

            <div className="p-5 bg-[#FFFFFF] border-t border-[#E2E8F0]">
              <h3
                id="award-preview-title"
                className="font-display font-bold text-xl text-[#4C1D95]"
              >
                {previewMedia.title}
              </h3>
              {previewMedia.description && (
                <p className="mt-1 text-sm text-[#475569]">
                  {previewMedia.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
