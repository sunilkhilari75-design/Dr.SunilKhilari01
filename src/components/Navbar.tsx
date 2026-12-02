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
    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollableHeight = doc.scrollHeight - window.innerHeight;
      if (scrollableHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, window.scrollY / scrollableHeight));
      setScrollProgress(ratio * 100);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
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
        {/* Left: Bespoke Academic Emblem Centered Above DR. SUNIL KHILARI */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="Dr. Sunil Khilari — Home"
          className="flex flex-col items-center text-center shrink-0 group py-0.5 px-1"
        >
          {/* Custom SVG Academic Insignia: Open Book, Subtle Graduation Cap & Ornamental Flourish */}
          <svg
            viewBox="0 0 124 38"
            className="h-7 sm:h-8 w-auto transition-transform duration-300 group-hover:-translate-y-0.5"
            aria-hidden="true"
            fill="none"
          >
            {/* Subtle Graduation Cap Centered Above */}
            <path
              d="M62 2L47 7.8L62 13.4L77 7.8L62 2Z"
              fill="#641E32"
              stroke="#B8794B"
              strokeWidth="0.9"
              strokeLinejoin="round"
            />
            <path
              d="M53.5 10.6V14.4C53.5 15.8 57.3 17.1 62 17.1C66.7 17.1 70.5 15.8 70.5 14.4V10.6"
              fill="#481525"
              stroke="#C69A58"
              strokeWidth="0.8"
            />
            {/* Cap Tassel */}
            <path
              d="M74.5 8.8V14.5"
              stroke="#C69A58"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <circle cx="74.5" cy="15.3" r="1.2" fill="#B8794B" />

            {/* Open Book Pages */}
            <path
              d="M62 21.5C56.2 18.2 46.8 18.4 39.5 21V31.5C46.8 29.1 56 29.2 62 32.2C68 29.2 77.2 29.1 84.5 31.5V21C77.2 18.4 67.8 18.2 62 21.5Z"
              fill="#FFFFFF"
              stroke="#641E32"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            {/* Book Inner Spine & Subtle Page Lines */}
            <path
              d="M62 21.5V32.2"
              stroke="#B8794B"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M44 23.6C48.8 22.4 54.2 22.7 58.3 24.4M44 26.8C48.8 25.6 54.2 25.9 58.3 27.6M80 23.6C75.2 22.4 69.8 22.7 65.7 24.4M80 26.8C75.2 25.6 69.8 25.9 65.7 27.6"
              stroke="#C69A58"
              strokeWidth="0.95"
              strokeLinecap="round"
            />

            {/* Fine Artistic Ornamental Wing Flourishes */}
            <path
              d="M8 31.5C18.5 31.5 28.5 34.2 38.5 33.4M116 31.5C105.5 31.5 95.5 34.2 85.5 33.4"
              stroke="#B8794B"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M21 34.8H54.5M69.5 34.8H103"
              stroke="#641E32"
              strokeOpacity="0.45"
              strokeWidth="0.85"
              strokeLinecap="round"
            />
            <path
              d="M62 33.5L64 35.4L62 37.2L60 35.4L62 33.5Z"
              fill="#C69A58"
            />
          </svg>

          {/* Stacked Authoritative Name & Subtitle */}
          <span className="font-editorial font-bold text-[14px] sm:text-[17px] tracking-[0.05em] uppercase text-[#481525] leading-none mt-1 whitespace-nowrap">
            {PROFILE.name}
          </span>
          <span className="hidden sm:block text-[9px] xl:text-[10px] font-medium tracking-[0.04em] text-[#641E32]/85 mt-0.5 whitespace-nowrap">
            Educator <span className="text-[#B8794B]">|</span> Researcher{' '}
            <span className="text-[#B8794B]">|</span> Technology Innovator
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
                className={`relative inline-flex items-center gap-1.5 px-2 xl:px-3.5 py-1.5 text-[12px] xl:text-[13px] font-semibold rounded-full whitespace-nowrap shrink-0 transition-all duration-200 ${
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
