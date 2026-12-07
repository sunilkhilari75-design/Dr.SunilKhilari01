import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  HeartHandshake,
  MessageSquareQuote,
  Quote,
  Users,
  X,
} from 'lucide-react';
import {
  COMMUNITY_MOMENTS,
  STUDENT_TESTIMONIALS,
} from '../data/communityAndTestimonials';
import type {
  CommunityMomentItem,
  CommunityTheme,
  StudentTestimonialItem,
  TestimonialCategory,
} from '../types/portfolio';
import { SafeImage } from './SafeImage';

export type ImpactTabId = 'testimonials' | 'community';

interface StudentImpactSectionProps {
  activeTab: ImpactTabId;
  onTabChange: (tab: ImpactTabId) => void;
}

const TESTIMONIAL_FILTERS: Array<'All' | TestimonialCategory> = [
  'All',
  'MCA & PhD Students',
  'Faculty & Co-Authors',
  'Research & Alumni',
];

const COMMUNITY_FILTERS: Array<'All' | CommunityTheme> = [
  'All',
  'Classroom & Lab Mentorship',
  'School & Rural Outreach',
  'Seminars, FDPs & IIT Bombay',
  'Field Tours & Celebrations',
];

export function StudentImpactSection({
  activeTab,
  onTabChange,
}: StudentImpactSectionProps) {
  const [testimonialFilter, setTestimonialFilter] = useState<'All' | TestimonialCategory>('All');
  const [communityFilter, setCommunityFilter] = useState<'All' | CommunityTheme>('All');
  const [showAllTestimonials, setShowAllTestimonials] = useState(false);
  const [showAllCommunity, setShowAllCommunity] = useState(false);

  const [testimonialLightboxIdx, setTestimonialLightboxIdx] = useState<number | null>(null);
  const [communityLightboxIdx, setCommunityLightboxIdx] = useState<number | null>(null);

  const closeModalRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const filteredTestimonials = useMemo(() => {
    if (testimonialFilter === 'All') return STUDENT_TESTIMONIALS;
    return STUDENT_TESTIMONIALS.filter((t) => t.category === testimonialFilter);
  }, [testimonialFilter]);

  const visibleTestimonials = showAllTestimonials
    ? filteredTestimonials
    : filteredTestimonials.slice(0, 6);

  const filteredCommunity = useMemo(() => {
    if (communityFilter === 'All') return COMMUNITY_MOMENTS;
    return COMMUNITY_MOMENTS.filter((m) => m.theme === communityFilter);
  }, [communityFilter]);

  const visibleCommunity = showAllCommunity
    ? filteredCommunity
    : filteredCommunity.slice(0, 8);

  const activeTestimonial: StudentTestimonialItem | null =
    testimonialLightboxIdx !== null && filteredTestimonials[testimonialLightboxIdx]
      ? filteredTestimonials[testimonialLightboxIdx]
      : null;

  const activeCommunity: CommunityMomentItem | null =
    communityLightboxIdx !== null && filteredCommunity[communityLightboxIdx]
      ? filteredCommunity[communityLightboxIdx]
      : null;

  const openTestimonialModal = useCallback((idx: number) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setTestimonialLightboxIdx(idx);
  }, []);

  const openCommunityModal = useCallback((idx: number) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setCommunityLightboxIdx(idx);
  }, []);

  const closeLightbox = useCallback(() => {
    setTestimonialLightboxIdx(null);
    setCommunityLightboxIdx(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  }, []);

  const showPrev = useCallback(() => {
    if (testimonialLightboxIdx !== null && filteredTestimonials.length > 0) {
      setTestimonialLightboxIdx(
        (prev) =>
          ((prev ?? 0) - 1 + filteredTestimonials.length) %
          filteredTestimonials.length,
      );
    } else if (communityLightboxIdx !== null && filteredCommunity.length > 0) {
      setCommunityLightboxIdx(
        (prev) =>
          ((prev ?? 0) - 1 + filteredCommunity.length) %
          filteredCommunity.length,
      );
    }
  }, [
    testimonialLightboxIdx,
    communityLightboxIdx,
    filteredTestimonials.length,
    filteredCommunity.length,
  ]);

  const showNext = useCallback(() => {
    if (testimonialLightboxIdx !== null && filteredTestimonials.length > 0) {
      setTestimonialLightboxIdx(
        (prev) => ((prev ?? 0) + 1) % filteredTestimonials.length,
      );
    } else if (communityLightboxIdx !== null && filteredCommunity.length > 0) {
      setCommunityLightboxIdx(
        (prev) => ((prev ?? 0) + 1) % filteredCommunity.length,
      );
    }
  }, [
    testimonialLightboxIdx,
    communityLightboxIdx,
    filteredTestimonials.length,
    filteredCommunity.length,
  ]);

  useEffect(() => {
    if (testimonialLightboxIdx === null && communityLightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeModalRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      else if (event.key === 'ArrowLeft') showPrev();
      else if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [testimonialLightboxIdx, communityLightboxIdx, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="student-impact"
      className="scroll-mt-20 py-14 lg:py-18 bg-[#FAF8F4] border-b border-[#E6DFD3] relative"
    >
      {/* Semantic Anchor Targets for Direct Navigation */}
      <span id="testimonials" className="scroll-mt-24 block h-0" aria-hidden="true" />
      <span id="student-community" className="scroll-mt-24 block h-0" aria-hidden="true" />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8794B]">
            Mentorship &amp; Academic Community · 1,740+ Students Mentored
          </p>
          <h2 className="mt-2 font-editorial font-bold text-3xl sm:text-4xl text-[#0B1D48]">
            Student Testimonials &amp; Dedication to Student Community
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Verified gratitude messages from MCA students, doctoral scholars, and
            faculty co-authors alongside documentary photographs from classrooms,
            computer laboratories, IIT Bombay collaborations, and rural outreach.
          </p>
        </div>

        {/* Dual Homepage Tabs */}
        <div
          role="tablist"
          aria-label="Student testimonials and community sections"
          className="mt-8 flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-xl bg-[#EAE3D5]/75 border border-[#E6DFD3] max-w-2xl mx-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'testimonials'}
            onClick={() => onTabChange('testimonials')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px] ${
              activeTab === 'testimonials'
                ? 'bg-[#0B1D48] text-[#FAF8F4] shadow-xs'
                : 'text-[#0F172A] hover:bg-white'
            }`}
          >
            <MessageSquareQuote className="w-4 h-4 text-[#C69A58] shrink-0" aria-hidden="true" />
            <span>Student Testimonials ({STUDENT_TESTIMONIALS.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'community'}
            onClick={() => onTabChange('community')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap min-h-[44px] ${
              activeTab === 'community'
                ? 'bg-[#0B1D48] text-[#FAF8F4] shadow-xs'
                : 'text-[#0F172A] hover:bg-white'
            }`}
          >
            <HeartHandshake className="w-4 h-4 text-[#C69A58] shrink-0" aria-hidden="true" />
            <span>Dedication to Student Community ({COMMUNITY_MOMENTS.length})</span>
          </button>
        </div>

        {/* Tab 1: Student Testimonials */}
        {activeTab === 'testimonials' && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {TESTIMONIAL_FILTERS.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setTestimonialFilter(category);
                      setShowAllTestimonials(false);
                      setTestimonialLightboxIdx(null);
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap min-h-[38px] ${
                      testimonialFilter === category
                        ? 'bg-[#641E32] text-[#FAF8F4] border-[#641E32]'
                        : 'bg-white text-slate-700 border-[#E6DFD3] hover:border-[#B8794B] hover:text-[#0B1D48]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-600 tabular-nums">
                Showing {visibleTestimonials.length} of {filteredTestimonials.length}{' '}
                verified messages · Click any card to view original screenshot
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {visibleTestimonials.map((item, idx) => (
                <article
                  key={item.id}
                  className="academic-card rounded-xl bg-white border border-[#E6DFD3] shadow-xs p-5 flex flex-col justify-between gap-4 hover:border-[#B8794B] transition-colors"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B8794B]">
                          {item.channel} · {item.category}
                        </p>
                        <h3 className="mt-0.5 font-editorial font-bold text-lg text-[#0B1D48] leading-snug">
                          {item.author}
                        </h3>
                        <p className="text-xs font-medium text-slate-600 mt-0.5">
                          {item.role}
                          {item.dateLabel ? ` · ${item.dateLabel}` : ''}
                        </p>
                      </div>
                      <Quote
                        className="w-6 h-6 text-[#C69A58]/70 shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-3 text-xs font-semibold text-[#641E32]">
                      {item.contextLabel}
                    </p>

                    <blockquote className="mt-2 text-sm text-[#0F172A] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>

                    {item.translationNote && (
                      <p className="mt-2 font-editorial italic text-xs text-slate-600">
                        {item.translationNote}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => openTestimonialModal(idx)}
                    className="group flex items-center justify-between gap-3 pt-3 border-t border-[#E6DFD3] text-left w-full hover:text-[#641E32] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#E6DFD3] bg-[#FAF8F4] shrink-0">
                        <SafeImage
                          src={item.screenshotSrc}
                          alt={`Original ${item.channel} message from ${item.author}`}
                          width={80}
                          height={80}
                          className="w-full h-full object-cover object-top"
                          fallbackTitle={item.author}
                        />
                      </div>
                      <span className="text-xs font-semibold text-[#0B1D48] group-hover:text-[#641E32] truncate">
                        View Original Message
                      </span>
                    </div>
                    <Expand
                      className="w-4 h-4 text-[#B8794B] shrink-0 group-hover:scale-110 transition-transform"
                      aria-hidden="true"
                    />
                  </button>
                </article>
              ))}
            </div>

            {filteredTestimonials.length > 6 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllTestimonials((prev) => !prev)}
                  className="px-6 py-2.5 rounded-lg border border-[#B8794B] bg-white text-[#0B1D48] text-sm font-semibold hover:bg-[#0B1D48] hover:text-[#FAF8F4] transition-colors shadow-xs min-h-[44px]"
                >
                  {showAllTestimonials
                    ? 'Show 6 Featured Testimonials'
                    : `Show All ${filteredTestimonials.length} Testimonials`}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Dedication to Student Community */}
        {activeTab === 'community' && (
          <div className="mt-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {COMMUNITY_FILTERS.map((theme) => (
                  <button
                    key={theme}
                    type="button"
                    onClick={() => {
                      setCommunityFilter(theme);
                      setShowAllCommunity(false);
                      setCommunityLightboxIdx(null);
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap min-h-[38px] ${
                      communityFilter === theme
                        ? 'bg-[#641E32] text-[#FAF8F4] border-[#641E32]'
                        : 'bg-white text-slate-700 border-[#E6DFD3] hover:border-[#B8794B] hover:text-[#0B1D48]'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-600 tabular-nums">
                Showing {visibleCommunity.length} of {filteredCommunity.length}{' '}
                community photographs · Select any photo to inspect fullscreen
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleCommunity.map((moment, idx) => (
                <button
                  key={moment.id}
                  type="button"
                  onClick={() => openCommunityModal(idx)}
                  aria-label={`Inspect community photo: ${moment.title}`}
                  className="academic-card group text-left rounded-xl overflow-hidden border border-[#E6DFD3] bg-white shadow-xs hover:border-[#B8794B] hover:shadow-md flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EFE6]">
                    <SafeImage
                      src={moment.src}
                      alt={moment.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center transition-transform duration-200 group-hover:scale-[1.04]"
                      fallbackTitle={moment.title}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-[#0B1D48]/85 text-[#FAF8F4] border border-[#C69A58]/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-[11px] font-semibold text-[#B8794B] line-clamp-1">
                        {moment.theme}
                        {moment.year ? ` · ${moment.year}` : ''}
                      </p>
                      <h3 className="mt-1 font-semibold text-sm text-[#0B1D48] leading-snug line-clamp-2">
                        {moment.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {moment.caption}
                      </p>
                    </div>
                    <p className="mt-2.5 pt-2 border-t border-[#E6DFD3]/70 text-[11px] font-medium text-slate-500 flex items-center gap-1.5">
                      <Users className="w-3 h-3 text-[#641E32] shrink-0" aria-hidden="true" />
                      <span className="truncate">{moment.location}</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {filteredCommunity.length > 8 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllCommunity((prev) => !prev)}
                  className="px-6 py-2.5 rounded-lg border border-[#B8794B] bg-white text-[#0B1D48] text-sm font-semibold hover:bg-[#0B1D48] hover:text-[#FAF8F4] transition-colors shadow-xs min-h-[44px]"
                >
                  {showAllCommunity
                    ? 'Show 8 Featured Moments'
                    : `Show All ${filteredCommunity.length} Community Moments`}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Lightbox for Testimonials OR Community Moments */}
      {(activeTestimonial || activeCommunity) && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-impact-lightbox-title"
          className="fixed inset-0 z-50 bg-[#090D26]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#FAF8F4] border border-[#C69A58]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-white border-b border-[#E6DFD3]">
              <p className="text-xs font-mono text-slate-600 tabular-nums">
                {activeTestimonial && testimonialLightboxIdx !== null
                  ? `${testimonialLightboxIdx + 1} / ${filteredTestimonials.length} · ${activeTestimonial.channel} Message`
                  : activeCommunity && communityLightboxIdx !== null
                    ? `${communityLightboxIdx + 1} / ${filteredCommunity.length} · ${activeCommunity.theme}`
                    : ''}
              </p>
              <button
                ref={closeModalRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close detail preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E6DFD3] bg-[#FAF8F4] text-[#0B1D48] hover:bg-[#E6DFD3]/50"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#090D26] flex items-center justify-center max-h-[64vh] min-h-[260px]">
              <SafeImage
                src={
                  activeTestimonial
                    ? activeTestimonial.screenshotSrc
                    : (activeCommunity?.src ?? '')
                }
                alt={
                  activeTestimonial
                    ? `Original message from ${activeTestimonial.author}`
                    : (activeCommunity?.title ?? '')
                }
                loading="eager"
                className="max-h-[64vh] w-auto max-w-full object-contain"
                fallbackTitle={
                  activeTestimonial?.author ?? activeCommunity?.title ?? ''
                }
              />

              {((activeTestimonial && filteredTestimonials.length > 1) ||
                (activeCommunity && filteredCommunity.length > 1)) && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous item"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAF8F4]/95 text-[#0B1D48] hover:bg-white flex items-center justify-center shadow-md"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FAF8F4]/95 text-[#0B1D48] hover:bg-white flex items-center justify-center shadow-md"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white border-t border-[#E6DFD3]">
              {activeTestimonial && (
                <>
                  <p className="text-xs font-semibold text-[#B8794B]">
                    {activeTestimonial.contextLabel} · {activeTestimonial.role}
                  </p>
                  <h3
                    id="student-impact-lightbox-title"
                    className="mt-1 font-editorial font-bold text-xl text-[#0B1D48]"
                  >
                    {activeTestimonial.author}
                  </h3>
                  <p className="mt-2 text-sm text-[#0F172A] leading-relaxed">
                    &ldquo;{activeTestimonial.quote}&rdquo;
                  </p>
                  {activeTestimonial.translationNote && (
                    <p className="mt-1.5 font-editorial italic text-xs text-slate-600">
                      {activeTestimonial.translationNote}
                    </p>
                  )}
                </>
              )}

              {activeCommunity && (
                <>
                  <p className="text-xs font-semibold text-[#B8794B]">
                    {activeCommunity.location}
                    {activeCommunity.year ? ` · ${activeCommunity.year}` : ''}
                  </p>
                  <h3
                    id="student-impact-lightbox-title"
                    className="mt-1 font-editorial font-bold text-xl text-[#0B1D48]"
                  >
                    {activeCommunity.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    {activeCommunity.caption}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
