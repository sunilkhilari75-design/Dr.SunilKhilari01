import { ArrowUp, ExternalLink, Mail, Phone } from 'lucide-react';
import { ACADEMIC_PROFILES, PROFILE } from '../data/profile';
import type { NavSectionId } from '../types/portfolio';
import { assetUrl } from '../utils/assetUrl';

interface FooterProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId,
  ) => {
    event.preventDefault();
    onNavigate(sectionId);
  };

  return (
    <footer className="bg-[#090D26] text-[#FAF8F4] border-t-2 border-[#C69A58]/70">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/15">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="rounded-xl bg-white p-1.5 shadow-sm border border-[#C69A58]/40 w-fit shrink-0">
              <img
                src={assetUrl(PROFILE.brandLogoUrl)}
                alt="SK — Academic Emblem Logo"
                width={431}
                height={440}
                loading="lazy"
                decoding="async"
                className="h-12 sm:h-14 w-auto object-contain block"
              />
            </div>
            <div>
              <p className="font-editorial font-bold text-xl text-[#FAF8F4]">
                {PROFILE.name}
              </p>
              <p className="mt-1 font-editorial italic text-sm text-[#C69A58]">
                Associate Professor &amp; PhD Research Guide (SPPU) — {PROFILE.institutionShort}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-[#FAF8F4]/90 hover:text-[#C69A58] transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={`tel:${PROFILE.phoneHref}`}
              className="inline-flex items-center gap-1.5 font-mono text-[#FAF8F4]/90 hover:text-[#C69A58] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{PROFILE.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="py-4 border-b border-white/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <span className="font-semibold text-[#C69A58]">Researcher Profiles:</span>
          {ACADEMIC_PROFILES.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#FAF8F4]/85 hover:text-[#C69A58] transition-colors"
            >
              <span>{item.shortName}</span>
              <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F4]/80">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href="#home" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-[#C69A58] transition-colors">Home</a>
            <a href="#about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-[#C69A58] transition-colors">About</a>
            <a href="#research" onClick={(e) => handleLinkClick(e, 'research')} className="hover:text-[#C69A58] transition-colors">Research</a>
            <a href="#innovation" onClick={(e) => handleLinkClick(e, 'innovation')} className="hover:text-[#C69A58] transition-colors">Innovation</a>
            <a href="#publications" onClick={(e) => handleLinkClick(e, 'publications')} className="hover:text-[#C69A58] transition-colors">Publications</a>
            <a href="#teaching" onClick={(e) => handleLinkClick(e, 'teaching')} className="hover:text-[#C69A58] transition-colors">Teaching</a>
            <a href="#testimonials" onClick={(e) => handleLinkClick(e, 'testimonials')} className="hover:text-[#C69A58] transition-colors">Student Testimonials</a>
            <a href="#student-community" onClick={(e) => handleLinkClick(e, 'student-community')} className="hover:text-[#C69A58] transition-colors">Student Community</a>
            <a href="#achievements" onClick={(e) => handleLinkClick(e, 'achievements')} className="hover:text-[#C69A58] transition-colors">Achievements</a>
            <a href="#nobel-laureates" onClick={(e) => handleLinkClick(e, 'nobel-laureates')} className="hover:text-[#C69A58] transition-colors">Nobel Laureates</a>
            <a href="#gallery" onClick={(e) => handleLinkClick(e, 'gallery')} className="hover:text-[#C69A58] transition-colors">Gallery</a>
            <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-[#C69A58] transition-colors">Contact</a>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[#C69A58] font-medium">{PROFILE.lastUpdated}</span>
            <span>© {new Date().getFullYear()} Dr. Sunil Khilari. All rights reserved.</span>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1 text-[#C69A58] hover:text-white transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
