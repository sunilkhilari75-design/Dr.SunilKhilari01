import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import type { PortfolioTab } from './components/ResearchAndPublicationsSection';
import type { ImpactTabId } from './components/StudentImpactSection';
import type { NavSectionId, ResearchTopic } from './types/portfolio';

const loadAboutSection = () =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection }));
const loadResearchSection = () =>
  import('./components/ResearchAndPublicationsSection').then((m) => ({
    default: m.ResearchAndPublicationsSection,
  }));
const loadTeachingSection = () =>
  import('./components/TeachingAndAchievementsSection').then((m) => ({
    default: m.TeachingAndAchievementsSection,
  }));
const loadStudentImpactSection = () =>
  import('./components/StudentImpactSection').then((m) => ({
    default: m.StudentImpactSection,
  }));
const loadGallerySection = () =>
  import('./components/GallerySection').then((m) => ({
    default: m.GallerySection,
  }));
const loadContactSection = () =>
  import('./components/ContactSection').then((m) => ({
    default: m.ContactSection,
  }));
const loadFooter = () =>
  import('./components/Footer').then((m) => ({ default: m.Footer }));
const loadQuickSearchModal = () =>
  import('./components/QuickSearchModal').then((m) => ({
    default: m.QuickSearchModal,
  }));

const AboutSection = lazy(loadAboutSection);
const ResearchAndPublicationsSection = lazy(loadResearchSection);
const TeachingAndAchievementsSection = lazy(loadTeachingSection);
const StudentImpactSection = lazy(loadStudentImpactSection);
const GallerySection = lazy(loadGallerySection);
const ContactSection = lazy(loadContactSection);
const Footer = lazy(loadFooter);
const QuickSearchModal = lazy(loadQuickSearchModal);

const OBSERVED_ELEMENT_IDS = [
  'home',
  'about',
  'research',
  'publications',
  'innovation',
  'achievements',
  'nobel-laureates',
  'teaching',
  'student-impact',
  'gallery',
  'contact',
] as const;

const HASH_SECTIONS: NavSectionId[] = [
  'home',
  'about',
  'research',
  'publications',
  'innovation',
  'achievements',
  'nobel-laureates',
  'teaching',
  'testimonials',
  'student-community',
  'gallery',
  'contact',
];

function SectionFallback({ label }: { label: string }) {
  return (
    <div
      aria-label={`Loading ${label}`}
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-14"
    >
      <div className="h-36 rounded-2xl bg-slate-100/80 border border-slate-200/70 animate-pulse" />
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [activeTab, setActiveTab] = useState<PortfolioTab>('publications');
  const [activeImpactTab, setActiveImpactTab] = useState<ImpactTabId>('testimonials');
  const activeImpactTabRef = useRef<ImpactTabId>('testimonials');
  const [selectedTopic, setSelectedTopic] = useState<ResearchTopic>('All');
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [externalSearchQuery, setExternalSearchQuery] = useState<string>('');
  const pendingScrollTargetRef = useRef<string | null>(null);

  const handleImpactTabChange = useCallback((tab: ImpactTabId) => {
    activeImpactTabRef.current = tab;
    setActiveImpactTab(tab);
  }, []);

  const scrollToElementId = useCallback((elementId: string, behavior: ScrollBehavior = 'smooth') => {
    const target = document.getElementById(elementId);
    if (target) {
      pendingScrollTargetRef.current = null;
      target.scrollIntoView({ behavior, block: 'start' });
      return true;
    }
    return false;
  }, []);

  const navigateToSection = useCallback(
    (sectionId: NavSectionId) => {
      if (sectionId === 'innovation') {
        setActiveTab('patents');
      } else if (sectionId === 'publications') {
        setActiveTab('publications');
      } else if (sectionId === 'testimonials') {
        handleImpactTabChange('testimonials');
      } else if (sectionId === 'student-community') {
        handleImpactTabChange('community');
      }

      setActiveSection(sectionId);
      if (window.location.hash !== `#${sectionId}`) {
        window.history.replaceState(null, '', `#${sectionId}`);
      }

      if (!scrollToElementId(sectionId, 'smooth')) {
        pendingScrollTargetRef.current = sectionId;
        let attempts = 0;
        const retryScroll = () => {
          attempts += 1;
          if (pendingScrollTargetRef.current !== sectionId) return;
          if (scrollToElementId(sectionId, 'smooth') || attempts >= 30) {
            return;
          }
          window.setTimeout(retryScroll, 50);
        };
        window.setTimeout(retryScroll, 50);
      }
    },
    [scrollToElementId, handleImpactTabChange],
  );

  const handleSelectResearchTopic = useCallback(
    (topic: ResearchTopic) => {
      setActiveTab('publications');
      setSelectedTopic(topic);
      setActiveSection('publications');
      if (!scrollToElementId('output-directory', 'smooth')) {
        pendingScrollTargetRef.current = 'output-directory';
        window.setTimeout(() => scrollToElementId('output-directory', 'smooth'), 100);
      }
    },
    [scrollToElementId],
  );

  const handleJumpFromQuickSearch = useCallback(
    (tab: PortfolioTab, query?: string) => {
      setActiveTab(tab);
      setSelectedTopic('All');
      setExternalSearchQuery(query ?? '');
      setActiveSection(tab === 'patents' || tab === 'ip' ? 'innovation' : 'publications');
      if (!scrollToElementId('output-directory', 'smooth')) {
        pendingScrollTargetRef.current = 'output-directory';
        window.setTimeout(() => scrollToElementId('output-directory', 'smooth'), 120);
      }
    },
    [scrollToElementId],
  );

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setQuickSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // Idle background prefetch so above-the-fold paints immediately while lower sections warm cleanly
  useEffect(() => {
    const prefetchSections = () => {
      void Promise.all([
        loadAboutSection(),
        loadResearchSection(),
        loadTeachingSection(),
        loadStudentImpactSection(),
        loadGallerySection(),
        loadContactSection(),
        loadFooter(),
      ]);
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(prefetchSections, { timeout: 1200 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timer = window.setTimeout(prefetchSections, 180);
    return () => window.clearTimeout(timer);
  }, []);

  // Re-attach scroll-spy observer dynamically as lazy sections mount
  useEffect(() => {
    const observedSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (entry.target.id === 'student-impact') {
              setActiveSection(
                activeImpactTabRef.current === 'community'
                  ? 'student-community'
                  : 'testimonials',
              );
            } else {
              setActiveSection(entry.target.id as NavSectionId);
            }
          }
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0.05,
      },
    );

    const observeAvailableSections = () => {
      for (const id of OBSERVED_ELEMENT_IDS) {
        const element = document.getElementById(id);
        if (element && !observedSet.has(element)) {
          observedSet.add(element);
          observer.observe(element);
        }
      }
    };

    observeAvailableSections();
    const mutationObserver = new MutationObserver(() => {
      observeAvailableSections();
    });
    const mainEl = document.getElementById('main-content');
    if (mainEl) {
      mutationObserver.observe(mainEl, { childList: true, subtree: true });
    }

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  // Support deep-link hash navigation on initial load
  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as NavSectionId;
    if (hash && HASH_SECTIONS.includes(hash)) {
      if (hash === 'testimonials') {
        handleImpactTabChange('testimonials');
      } else if (hash === 'student-community') {
        handleImpactTabChange('community');
      }
      pendingScrollTargetRef.current = hash;
      let attempts = 0;
      const tryInitialScroll = () => {
        attempts += 1;
        if (scrollToElementId(hash, 'auto')) {
          setActiveSection(hash);
          return;
        }
        if (attempts < 30) {
          window.setTimeout(tryInitialScroll, 80);
        }
      };
      window.setTimeout(tryInitialScroll, 80);
    }
  }, [scrollToElementId, handleImpactTabChange]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1E293B] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#0B1D48] focus:text-[#FAF8F4] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

      <main id="main-content" className="flex-1">
        <HeroSection
          onNavigate={navigateToSection}
          onOpenQuickSearch={() => setQuickSearchOpen(true)}
        />

        <div className="section-deferred">
          <Suspense fallback={<SectionFallback label="profile & career timeline" />}>
            <AboutSection />
          </Suspense>
        </div>

        <div className="section-deferred">
          <Suspense fallback={<SectionFallback label="research & publications" />}>
            <ResearchAndPublicationsSection
              activeTab={activeTab}
              onTabChange={setActiveTab}
              selectedTopic={selectedTopic}
              onTopicChange={setSelectedTopic}
              onSelectResearchTopic={handleSelectResearchTopic}
              externalSearchQuery={externalSearchQuery}
            />
          </Suspense>
        </div>

        <div className="section-deferred">
          <Suspense fallback={<SectionFallback label="achievements & Nobel laureates" />}>
            <TeachingAndAchievementsSection />
          </Suspense>
        </div>

        <div className="section-deferred">
          <Suspense fallback={<SectionFallback label="student testimonials & community" />}>
            <StudentImpactSection
              activeTab={activeImpactTab}
              onTabChange={handleImpactTabChange}
            />
          </Suspense>
        </div>

        <div className="section-deferred">
          <Suspense fallback={<SectionFallback label="photo gallery" />}>
            <GallerySection />
          </Suspense>
        </div>

        <div className="section-deferred">
          <Suspense fallback={<SectionFallback label="contact section" />}>
            <ContactSection />
          </Suspense>
        </div>
      </main>

      <Suspense fallback={null}>
        <Footer onNavigate={navigateToSection} />
      </Suspense>

      {quickSearchOpen && (
        <Suspense fallback={null}>
          <QuickSearchModal
            isOpen={quickSearchOpen}
            onClose={() => setQuickSearchOpen(false)}
            onJumpToDirectory={handleJumpFromQuickSearch}
            onNavigateSection={navigateToSection}
          />
        </Suspense>
      )}
    </div>
  );
}
