import { useEffect, useState } from 'react';
import {
  Award,
  Building2,
  Code2,
  Expand,
  GraduationCap,
  Landmark,
  Presentation,
  X,
} from 'lucide-react';
import {
  CAREER_TIMELINE,
  CERTIFICATIONS_DETAIL,
  DEGREES_LIST,
  PROFILE,
} from '../data/profile';
import { SafeImage } from './SafeImage';

const TIMELINE_ICONS = [Code2, Building2, Presentation, Landmark] as const;

interface AboutLightboxMedia {
  src: string;
  title: string;
  subtitle: string;
}

export function AboutSection() {
  const [lightboxMedia, setLightboxMedia] = useState<AboutLightboxMedia | null>(
    null,
  );

  useEffect(() => {
    if (!lightboxMedia) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxMedia(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxMedia]);

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#FFFFFF] border-b border-[#B8794B]/20"
    >
      {/* Profile & Academic Qualifications */}
      <div className="py-14 lg:py-20 border-b border-[#B8794B]/20">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B8794B]">
              Academic Biography &amp; Credentials
            </p>
            <h2 className="mt-2 font-editorial font-bold text-3xl sm:text-4xl text-[#481525]">
              Profile &amp; Academic Qualifications
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#252525]/75">
              {PROFILE.credentialsLine}
            </p>
          </div>

          {/* Balanced 2-Column Editorial Layout (5 + 7) */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Square Office Portrait + Executive Quote/Roles + PhD Convocation Feature Photo */}
            <div className="lg:col-span-5 space-y-5">
              {/* Primary Framed Office Portrait */}
              <div className="rounded-2xl overflow-hidden border border-[#B8794B]/30 bg-[#F8F5F0] shadow-[0_12px_30px_rgba(72,21,37,0.08)]">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxMedia({
                      src: '/images/portraits/portrait-office.webp',
                      title: 'Dr. Sunil Khilari — Associate Professor & PhD Research Guide',
                      subtitle: PROFILE.credentialsLine,
                    })
                  }
                  aria-label="View full office studio portrait of Dr. Sunil Khilari"
                  className="group relative block w-full aspect-square overflow-hidden bg-[#260A13] cursor-pointer"
                >
                  <SafeImage
                    src="/images/portraits/portrait-office.webp"
                    alt="Dr. Sunil Khilari seated in office studio portrait"
                    width={600}
                    height={600}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle="Dr. Sunil Khilari — Academic Profile"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#481525]/90 text-[#F8F5F0] text-[11px] font-semibold border border-[#C69A58]/40"
                  >
                    <Expand className="w-3 h-3 text-[#C69A58]" />
                    <span>View Photo</span>
                  </span>
                </button>

                <div className="p-5 space-y-3.5">
                  <blockquote className="font-editorial italic text-[15px] text-[#252525] leading-relaxed">
                    &ldquo;{PROFILE.quote}&rdquo;
                  </blockquote>

                  <div className="pt-3 border-t border-[#B8794B]/20 space-y-1.5 text-xs">
                    <p className="font-bold text-[#641E32] flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-[#B8794B] shrink-0" aria-hidden="true" />
                      <span>{PROFILE.phdGuideRole}</span>
                    </p>
                    <p className="text-[#252525]/80 pl-5">{PROFILE.bosRole}</p>
                  </div>
                </div>
              </div>

              {/* Prominent PhD Convocation Ceremony Feature Card */}
              <figure className="rounded-2xl overflow-hidden border border-[#B8794B]/30 bg-[#F8F5F0] shadow-xs">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxMedia({
                      src: '/images/gallery/phd-convocation-bvp.webp',
                      title: '19th Convocation Ceremony — PhD in Computer Application',
                      subtitle: 'Bharati Vidyapeeth Deemed University, Pune',
                    })
                  }
                  aria-label="Inspect PhD Convocation photograph"
                  className="group relative block w-full aspect-[16/10] overflow-hidden bg-[#260A13] cursor-pointer"
                >
                  <SafeImage
                    src="/images/gallery/phd-convocation-bvp.webp"
                    alt="PhD convocation ceremony at Bharati Vidyapeeth Deemed University, Pune"
                    width={640}
                    height={400}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    fallbackTitle="PhD Convocation — Bharati Vidyapeeth University"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#481525]/90 text-[#F8F5F0] text-[10.5px] font-semibold border border-[#C69A58]/40"
                  >
                    <Expand className="w-3 h-3 text-[#C69A58]" />
                    <span>Convocation Photo</span>
                  </span>
                </button>
                <figcaption className="px-4 py-3 text-xs font-medium text-[#481525] leading-snug">
                  19th Convocation Ceremony — Ph.D. in Computer Application, Bharati Vidyapeeth Deemed University
                </figcaption>
              </figure>
            </div>

            {/* Right Column: Structured Academic Degrees (2x2) + Global Certifications Grid (2x5) */}
            <div className="lg:col-span-7 space-y-7">
              {/* Academic Degrees Section */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <h3 className="font-editorial font-bold text-xl text-[#481525]">
                    Academic Degrees
                  </h3>
                  <span className="text-xs font-semibold text-[#B8794B]">
                    Doctorate · Dual Master&apos;s · Bachelor&apos;s
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {DEGREES_LIST.map((deg) => (
                    <article
                      key={deg.badge}
                      className="academic-card rounded-xl bg-[#F8F5F0] border border-[#B8794B]/25 shadow-xs px-4 py-4 flex items-start gap-3.5"
                    >
                      <div className="w-12 h-12 rounded-lg bg-[#641E32] text-[#F8F5F0] font-bold text-xs tracking-wide flex items-center justify-center shrink-0 border border-[#C69A58]/40">
                        {deg.badge}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-[15px] font-bold text-[#252525] leading-snug">
                          {deg.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-[#252525]/75 leading-snug">
                          {deg.institution}
                        </p>
                        {deg.meritNote && (
                          <p className="mt-1.5 text-[11px] font-semibold text-[#B8794B] leading-snug">
                            {deg.meritNote}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                <p className="mt-3 rounded-lg bg-[#F8F5F0]/70 border border-[#B8794B]/20 px-4 py-2.5 text-xs text-[#481525]">
                  <span className="font-semibold">Additional credentials:</span>{' '}
                  MS-CIT · ISO 14001 / OHSAS 18001 Certified Internal Auditor
                </p>
              </div>

              {/* Structured Global Certifications & Credentials */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <h3 className="font-editorial font-bold text-xl text-[#481525]">
                    Global Certifications &amp; Credentials
                  </h3>
                  <span className="font-mono text-xs font-semibold text-[#641E32]">
                    {CERTIFICATIONS_DETAIL.length} Verified Credentials
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CERTIFICATIONS_DETAIL.map((cert) => (
                    <article
                      key={cert.title}
                      className="rounded-xl bg-[#FFFFFF] border border-[#B8794B]/25 px-4 py-3 flex items-start gap-3 shadow-xs hover:border-[#641E32]/50 transition-colors"
                    >
                      <Award
                        className="w-4 h-4 text-[#B8794B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs sm:text-[13px] font-bold text-[#252525] leading-snug">
                          {cert.title}
                        </h4>
                        <p className="mt-0.5 text-[11.5px] text-[#252525]/75 leading-snug">
                          {cert.issuer} <span aria-hidden="true">·</span>{' '}
                          <span className="font-semibold text-[#641E32]">
                            {cert.domain}
                          </span>
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Career Journey: 14 Years Industry + 16 Years Academia */}
      <div className="py-14 lg:py-18 bg-[#F8F5F0]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-editorial font-bold text-3xl sm:text-4xl text-[#481525]">
              Career journey: from code to classroom
            </h2>
            <p className="mt-2 font-editorial italic text-base sm:text-lg text-[#252525]">
              14 years in software industry <span className="mx-2 text-[#B8794B]">+</span> 16 years in academia
            </p>
          </div>

          <div className="relative mt-10">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-8 left-10 right-10 h-1 bg-[#B8794B]/70 rounded-full"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CAREER_TIMELINE.map((item, idx) => {
                const Icon = TIMELINE_ICONS[idx % TIMELINE_ICONS.length];
                const isGold = item.accent === 'gold';
                return (
                  <div key={item.employer} className="relative flex flex-col">
                    <div
                      className={`relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-[#F8F5F0] shadow-sm border-2 border-[#C69A58]/40 ${
                        isGold ? 'bg-[#B8794B]' : 'bg-[#641E32]'
                      }`}
                    >
                      <Icon className="w-7 h-7" aria-hidden="true" />
                    </div>

                    <p className="mt-4 font-editorial font-bold text-lg text-[#B8794B] tabular-nums">
                      {item.yearLabel}
                    </p>

                    <article className="academic-card mt-3 flex-1 rounded-xl bg-[#FFFFFF] border border-[#B8794B]/25 shadow-xs p-5">
                      <h3 className="text-base font-bold text-[#481525] leading-snug">
                        {item.employer}
                      </h3>
                      <p className="mt-2 text-sm font-bold text-[#252525]">
                        {item.role}
                      </p>
                      <p className="mt-2 text-xs sm:text-[13px] text-[#252525]/75 leading-relaxed">
                        {item.highlights}
                      </p>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* About Section Lightbox Preview Modal */}
      {lightboxMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-lightbox-title"
          className="fixed inset-0 z-50 bg-[#252525]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxMedia(null)}
        >
          <div
            className="w-full max-w-3xl rounded-2xl bg-[#F8F5F0] border border-[#B8794B]/40 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 bg-[#481525] text-[#F8F5F0] flex items-center justify-between gap-4">
              <div>
                <h3 id="about-lightbox-title" className="font-editorial font-bold text-base sm:text-lg">
                  {lightboxMedia.title}
                </h3>
                <p className="text-xs text-[#C69A58]">{lightboxMedia.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxMedia(null)}
                aria-label="Close photograph preview"
                className="w-9 h-9 rounded-full bg-white/10 text-[#F8F5F0] hover:bg-white/20 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="bg-[#1A080F] flex items-center justify-center max-h-[75vh]">
              <SafeImage
                src={lightboxMedia.src}
                alt={lightboxMedia.title}
                loading="eager"
                className="max-h-[75vh] w-auto max-w-full object-contain"
                fallbackTitle={lightboxMedia.title}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
