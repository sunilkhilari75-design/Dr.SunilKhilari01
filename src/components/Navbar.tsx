import { useEffect, useState } from 'react';
import { Download, Home, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { NavSectionId } from '../types/portfolio';
import { assetUrl } from '../utils/assetUrl';

interface NavLinkItem {
  id: NavSectionId;
  label: string;
  compactLabel?: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'nobel-laureates', label: 'Nobel Laureates', compactLabel: 'Nobel' },
  { id: 'teaching', label: 'Teaching' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'student-community', label: 'Community' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollableHeight = doc.scrollHeight - window.innerHeight;
      if (scrollableHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollableHeight));
      setScrollProgress(ratio * 100);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: NavSectionId,
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#B8794B]/25 shadow-[0_2px_18px_rgba(11,29,72,0.06)]">
      {/* Top Scroll Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-[#E6DFD3]/70 overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#0B1D48] via-[#481525] to-[#B8794B] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 min-h-[70px] sm:min-h-[78px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: SK Academic Emblem */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="SK — Dr. Sunil Khilari Home"
          className="inline-flex items-center shrink-0 group py-0.5"
        >
          <div className="rounded-xl bg-white border border-[#C69A58]/45 px-1.5 py-1 shadow-xs transition-transform duration-200 group-hover:-translate-y-0.5">
            <img
              src={assetUrl(PROFILE.brandLogoUrl)}
              alt="SK — Academic Emblem Logo"
              width={431}
              height={440}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-10 sm:h-12 lg:h-[48px] w-auto object-contain block"
            />
          </div>
        </a>

        {/* Zone 2: Clean Single-Line Editorial Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1.5 xl:gap-3"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex items-center gap-1 py-2 text-[11px] xl:text-[12.5px] font-semibold whitespace-nowrap shrink-0 border-b-2 transition-colors duration-200 ${
                  isActive
                    ? 'border-[#B8794B] text-[#0B1D48]'
                    : 'border-transparent text-slate-700 hover:text-[#481525] hover:border-[#B8794B]/45'
                }`}
              >
                {item.id === 'home' && (
                  <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                {item.compactLabel ? (
                  <>
                    <span className="xl:hidden">{item.compactLabel}</span>
                    <span className="hidden xl:inline">{item.label}</span>
                  </>
                ) : (
                  <span>{item.label}</span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Download CV Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={assetUrl(PROFILE.cvDownloadUrl)}
            download="Dr-Sunil-Khilari-CV-2026.pdf"
            aria-label="Download CV PDF"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-lg bg-[#0B1D48] text-[#FAF8F4] text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 border border-[#C69A58]/45 hover:bg-[#481525] hover:-translate-y-0.5 transition-all duration-200 shadow-xs min-h-[40px]"
          >
            <Download className="w-4 h-4 shrink-0 text-[#C69A58]" aria-hidden="true" />
            <span className="hidden sm:inline">Download CV</span>
            <span className="sm:hidden">CV</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#B8794B]/35 bg-white text-[#0B1D48] hover:bg-[#FAF8F4] transition-colors"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Tablet / Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#B8794B]/20 bg-[#FAF8F4] px-4 py-4 shadow-lg"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2.5 rounded-lg text-sm font-semibold min-h-[44px] flex items-center justify-center gap-1.5 transition-colors ${
                    isActive
                      ? 'bg-[#0B1D48] text-[#FAF8F4]'
                      : 'bg-white text-slate-800 border border-[#E6DFD3] hover:border-[#B8794B]'
                  }`}
                >
                  {item.id === 'home' && <Home className="w-3.5 h-3.5" aria-hidden="true" />}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
