import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import {
  ResearchAndPublicationsSection,
  type PortfolioTab,
} from './components/ResearchAndPublicationsSection';
import { TeachingAndAchievementsSection } from './components/TeachingAndAchievementsSection';
import type { NavSectionId, ResearchTopic } from './types/portfolio';

const OBSERVED_SECTIONS: NavSectionId[] = [
  'home',
  'about',
  'research',
  'publications',
  'innovation',
  'achievements',
  'teaching',
  'gallery',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [activeTab, setActiveTab] = useState<PortfolioTab>('publications');
  const [selectedTopic, setSelectedTopic] = useState<ResearchTopic>('All');

  const navigateToSection = useCallback((sectionId: NavSectionId) => {
    if (sectionId === 'innovation') {
      setActiveTab('patents');
    } else if (sectionId === 'publications') {
      setActiveTab('publications');
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(sectionId);
      if (window.location.hash !== `#${sectionId}`) {
        window.history.replaceState(null, '', `#${sectionId}`);
      }
    }
  }, []);

  const handleSelectResearchTopic = useCallback((topic: ResearchTopic) => {
    setActiveTab('publications');
    setSelectedTopic(topic);
    const target = document.getElementById('output-directory');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection('publications');
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSectionId);
          }
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0.05,
      },
    );

    for (const id of OBSERVED_SECTIONS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, []);

  // Support deep-link hash navigation on initial load
  useEffect(() => {
    const hash = window.location.hash.replace('#', '') as NavSectionId;
    if (hash && OBSERVED_SECTIONS.includes(hash)) {
      const element = document.getElementById(hash);
      if (element) {
        window.setTimeout(() => {
          element.scrollIntoView({ behavior: 'auto', block: 'start' });
          setActiveSection(hash);
        }, 80);
      }
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#5B21B6] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

      <main id="main-content" className="flex-1">
        <HeroSection onNavigate={navigateToSection} />

        <AboutSection />

        <ResearchAndPublicationsSection
          activeTab={activeTab}
          onTabChange={setActiveTab}
          selectedTopic={selectedTopic}
          onTopicChange={setSelectedTopic}
          onSelectResearchTopic={handleSelectResearchTopic}
        />

        <TeachingAndAchievementsSection />

        <GallerySection />

        <ContactSection />
      </main>

      <Footer onNavigate={navigateToSection} />
    </div>
  );
}
