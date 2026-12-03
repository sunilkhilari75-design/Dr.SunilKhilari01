import { useEffect, useState } from 'react';
import { Download, Home, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import type { NavSectionId } from '../types/portfolio';
import { assetUrl } from '../utils/assetUrl';

interface NavLinkItem {
  id: NavSectionId;
  label: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'research', label: 'Research' },
  { id: 'publications', label: 'Publications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'nobel-laureates', label: 'Nobel Laureates' },
  { id: 'teaching', label: 'Teaching' },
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
    <header className="sticky top-0 z-40 bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#B8794B]/25 shadow-[0_2px_18px_rgba(72,21,37,0.06)]">
      {/* Top Scroll Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-[#E9DFC1]/50 overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#481525] via-[#641E32] to-[#B8794B] transition-[width] duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-1.5 min-h-[76px] sm:min-h-[84px] flex items-center justify-between gap-3">
        {/* Left: Official Dr. Sunil Khilari Academic Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="Dr. Sunil Khilari PhD — Home"
          className="inline-flex items-center gap-2.5 shrink-0 group py-0.5"
        >
          <div className="rounded-xl bg-white border border-[#C69A58]/45 px-2.5 py-1 shadow-xs transition-transform duration-200 group-hover:-translate-y-0.5">
            <img
              src={assetUrl(PROFILE.brandLogoUrl)}
              alt="Dr. Sunil Khilari PhD — Research, Innovation, Excellence"
              width={760}
              height={428}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-11 sm:h-13 lg:h-[52px] w-auto object-contain block"
            />
          </div>
          <span className="hidden 2xl:block text-[10px] font-semibold tracking-[0.04em] text-[#481525]/85 border-l border-[#B8794B]/30 pl-2.5 whitespace-nowrap">
            Educator · Researcher · Innovator
          </span>
        </a>

        {/* Center: Clean Horizontal Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex items-center gap-1 px-2 xl:px-2.5 py-1.5 text-[11.5px] xl:text-[12.5px] font-semibold rounded-full whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'bg-[#641E32] text-[#F8F5F0] shadow-[0_4px_14px_rgba(100,30,50,0.28)]'
                    : 'text-[#252525] hover:text-[#641E32] hover:bg-[#641E32]/8'
                }`}
              >
                {item.id === 'home' && (
                  <Home className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Dark Burgundy Download CV Button + Mobile Drawer Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={assetUrl(PROFILE.cvDownloadUrl)}
            download="Dr-Sunil-Khilari-CV-2026.pdf"
            aria-label="Download CV PDF"
            className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#481525] text-[#F8F5F0] text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 border border-[#C69A58]/40 hover:bg-[#641E32] hover:-translate-y-0.5 transition-all duration-200 shadow-sm min-h-[40px]"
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
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#B8794B]/35 bg-white text-[#481525] hover:bg-[#F8F5F0] transition-colors"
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
          className="lg:hidden border-t border-[#B8794B]/20 bg-[#F8F5F0] px-4 py-4 shadow-lg"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-2.5 rounded-full text-sm font-semibold min-h-[44px] flex items-center justify-center gap-1.5 transition-colors ${
                    isActive
                      ? 'bg-[#641E32] text-[#F8F5F0]'
                      : 'bg-white text-[#252525] border border-[#B8794B]/25 hover:bg-[#641E32]/8'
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
