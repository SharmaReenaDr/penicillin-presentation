'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion, Variants } from 'framer-motion';
import ParticleBackground from '../components/ParticleBackground';
import TitleSection from '../components/sections/penicillin/TitleSection';
import ProblemSection from '../components/sections/penicillin/ProblemSection';
import DiscoverySection from '../components/sections/penicillin/DiscoverySection';
import DevelopmentSection from '../components/sections/penicillin/DevelopmentSection';
import BreakthroughSection from '../components/sections/penicillin/BreakthroughSection';
import ImpactSection from '../components/sections/penicillin/ImpactSection';
import LegacySection from '../components/sections/penicillin/LegacySection';
import AudienceEngagement from '../components/AudienceEngagement';
import LoadingScreen from '../components/LoadingScreen';
import CallToActionScreen from '../components/CallToActionScreen';
import PenicillinHomePage from './PenicillinHomePage';
import PenicillinNavigation from './PenicillinNavigation';

type AppView = 'loading' | 'home' | 'presentation' | 'cta';

const sections = [
  { id: 'title', name: 'Title', component: TitleSection },
  { id: 'problem', name: 'The Problem', component: ProblemSection },
  { id: 'discovery', name: 'Discovery', component: DiscoverySection },
  { id: 'development', name: 'Development', component: DevelopmentSection },
  { id: 'breakthrough', name: 'Breakthrough', component: BreakthroughSection },
  { id: 'impact', name: 'Impact', component: ImpactSection },
  { id: 'legacy', name: 'Legacy', component: LegacySection },
];

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: {
      x: { type: 'spring' as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 },
    },
  },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
    transition: {
      x: { type: 'spring' as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.2 },
    },
  }),
};

export default function PenicillinPresentation() {
  const [appView, setAppView] = useState<AppView>('loading');
  const [currentSection, setCurrentSection] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isVideoExport, setIsVideoExport] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // Check for video export mode on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('videoExport') === 'true') {
        setIsVideoExport(true);
        setAppView('presentation');
      }
    }
  }, []);

  // Handle loading screen completion
  const handleLoadingComplete = useCallback(() => {
    setAppView('home');
  }, []);

  // Handle starting the presentation from home
  const handleStartPresentation = useCallback(() => {
    setAppView('presentation');
    setCurrentSection(0);
  }, []);

  // Handle going back to home
  const handleBackToHome = useCallback(() => {
    setAppView('home');
  }, []);

  // Handle showing CTA at end
  const handleShowCTA = useCallback(() => {
    setAppView('cta');
  }, []);

  const goToSection = useCallback((index: number) => {
    if (index === currentSection || isTransitioning) return;
    setIsTransitioning(true);
    setDirection(index > currentSection ? 1 : -1);
    setCurrentSection(index);
    setTimeout(() => setIsTransitioning(false), 500);
  }, [currentSection, isTransitioning]);

  const goNext = useCallback(() => {
    if (currentSection < sections.length - 1) {
      goToSection(currentSection + 1);
    } else {
      handleShowCTA();
    }
  }, [currentSection, goToSection, handleShowCTA]);

  const goPrev = useCallback(() => {
    if (currentSection > 0) {
      goToSection(currentSection - 1);
    }
  }, [currentSection, goToSection]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (appView !== 'presentation') {
        if (appView === 'home' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleStartPresentation();
        }
        if (appView === 'cta' && e.key === 'Escape') {
          e.preventDefault();
          setAppView('presentation');
          setCurrentSection(sections.length - 1);
        }
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key >= '1' && e.key <= '7') {
        e.preventDefault();
        goToSection(parseInt(e.key) - 1);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleBackToHome();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSection(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSection(sections.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, goToSection, appView, handleStartPresentation, handleBackToHome]);

  // Touch/swipe navigation
  useEffect(() => {
    if (appView !== 'presentation') return;

    let touchStartX = 0;
    let touchStartY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const diffX = touchStartX - touchEndX;
      const diffY = touchStartY - touchEndY;

      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
        if (diffX > 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [appView, goNext, goPrev]);

  // Scroll wheel navigation
  useEffect(() => {
    if (appView !== 'presentation') return;

    let lastScrollTime = 0;
    const scrollCooldown = 800;

    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastScrollTime < scrollCooldown) return;

      if (Math.abs(e.deltaY) > 30) {
        lastScrollTime = now;
        if (e.deltaY > 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [appView, goNext, goPrev]);

  const CurrentSectionComponent = sections[currentSection]?.component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-amber-950/30 to-slate-900 text-white overflow-hidden">
      <ParticleBackground />
      
      {/* Loading Screen */}
      <AnimatePresence>
        {appView === 'loading' && (
          <LoadingScreen onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {/* Home Page */}
      <AnimatePresence>
        {appView === 'home' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <PenicillinHomePage onStartPresentation={handleStartPresentation} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Presentation */}
      {appView === 'presentation' && (
        <>
          {/* Navigation - hidden in video export mode */}
          {!isVideoExport && (
            <PenicillinNavigation 
              currentSection={currentSection}
              onNavigate={goToSection}
            />
          )}
          
          <main ref={mainRef} className="relative min-h-screen">
            <AnimatePresence mode="wait" custom={direction}>
              {CurrentSectionComponent && (
                <motion.div
                  key={sections[currentSection].id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0"
                >
                  <CurrentSectionComponent />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          {/* Audience Engagement - hidden in video export mode */}
          {!isVideoExport && <AudienceEngagement />}
        </>
      )}

      {/* Call to Action Screen */}
      <AnimatePresence>
        {appView === 'cta' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50"
          >
            <CallToActionScreen 
              onBackToPresentation={() => {
                setAppView('presentation');
                setCurrentSection(sections.length - 1);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
