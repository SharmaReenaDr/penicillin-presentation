'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion, Variants } from 'framer-motion';
import ParticleBackground from './components/ParticleBackground';
import Navigation from './components/Navigation';
import TitleSection from './components/sections/TitleSection';
import ProblemSection from './components/sections/ProblemSection';
import ApproachSection from './components/sections/ApproachSection';
import DiscoverySection from './components/sections/DiscoverySection';
import ResultsSection from './components/sections/ResultsSection';
import ImpactSection from './components/sections/ImpactSection';
import DiscussionSection from './components/sections/DiscussionSection';
import AuthorsSection from './components/sections/AuthorsSection';
import AISection from './components/AISection';
import AudienceEngagement from './components/AudienceEngagement';
import PlatformDashboard from './components/platform/PlatformDashboard';
import LoadingScreen from './components/LoadingScreen';
import HomePage from './components/HomePage';
import CallToActionScreen from './components/CallToActionScreen';

type AppView = 'loading' | 'home' | 'presentation' | 'cta';

const sections = [
  { id: 'title', name: 'Title', component: TitleSection },
  { id: 'problem', name: 'The Problem', component: ProblemSection },
  { id: 'approach', name: 'Approach', component: ApproachSection },
  { id: 'discovery', name: 'Discovery', component: DiscoverySection },
  { id: 'results', name: 'Results', component: ResultsSection },
  { id: 'impact', name: 'Impact', component: ImpactSection },
  { id: 'discussion', name: 'Discussion', component: DiscussionSection },
  { id: 'authors', name: 'Authors', component: AuthorsSection },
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

export default function Home() {
  const [appView, setAppView] = useState<AppView>('loading');
  const [currentSection, setCurrentSection] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showAI, setShowAI] = useState(false);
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
      // At the end of presentation, show CTA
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
      // Only handle navigation in presentation mode
      if (appView !== 'presentation') {
        // Allow Enter or Space to start from home
        if (appView === 'home' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleStartPresentation();
        }
        // Allow Escape to go back from CTA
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
      } else if (e.key >= '1' && e.key <= '8') {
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

  // Touch/swipe navigation (only in presentation mode)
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

      // Only trigger if horizontal swipe is greater than vertical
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
  }, [goNext, goPrev, appView]);

  const CurrentComponent = sections[currentSection].component;

  // Loading Screen
  if (appView === 'loading') {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  // Home Page
  if (appView === 'home') {
    return <HomePage onStartPresentation={handleStartPresentation} />;
  }

  // Call to Action Screen
  if (appView === 'cta') {
    return (
      <CallToActionScreen 
        onBackToPresentation={isVideoExport ? undefined : () => {
          setAppView('presentation');
          setCurrentSection(sections.length - 1);
        }}
        onBackToHome={isVideoExport ? undefined : handleBackToHome}
      />
    );
  }

  // Presentation View
  return (
    <main ref={mainRef} className="h-screen w-screen overflow-hidden bg-[#050a05] relative">
      <ParticleBackground />
      
      {/* Hide navigation in video export mode */}
      {!isVideoExport && (
        <Navigation
          currentSection={currentSection}
          onNavigate={goToSection}
        />
      )}

      {/* Back to Home Button - hidden in video export mode */}
      {!isVideoExport && (
        <motion.button
          onClick={handleBackToHome}
          className="fixed top-4 left-4 z-40 px-3 py-2 bg-gray-800/80 hover:bg-gray-700/80 text-gray-300 rounded-lg border border-gray-700 text-sm flex items-center gap-2 backdrop-blur-sm"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Home
        </motion.button>
      )}

      {/* Main content area */}
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSection}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="absolute inset-0 pt-4 pb-16"
          >
            <CurrentComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation arrows */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-8 z-20">
        <button
          onClick={goPrev}
          disabled={currentSection === 0}
          className={`p-3 rounded-full transition-all ${
            currentSection === 0
              ? 'bg-gray-800/30 text-gray-600 cursor-not-allowed'
              : 'bg-green-900/30 text-green-400 hover:bg-green-800/50 border border-green-500/30'
          }`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <div className="text-center">
          <span className="text-green-400 text-sm font-medium">
            {currentSection + 1} / {sections.length}
          </span>
          <p className="text-gray-500 text-xs mt-1">{sections[currentSection].name}</p>
        </div>

        <button
          onClick={goNext}
          className={`p-3 rounded-full transition-all ${
            currentSection === sections.length - 1
              ? 'bg-gradient-to-r from-purple-500/30 to-pink-500/30 text-purple-300 hover:from-purple-500/50 hover:to-pink-500/50 border border-purple-500/30'
              : 'bg-green-900/30 text-green-400 hover:bg-green-800/50 border border-green-500/30'
          }`}
          title={currentSection === sections.length - 1 ? 'Finish Presentation' : 'Next Section'}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* AI Assistant Toggle Button - hidden in video export mode */}
      {!isVideoExport && (
        <motion.button
          onClick={() => setShowAI(!showAI)}
          className={`fixed bottom-4 right-4 z-40 p-3 rounded-full shadow-lg transition-colors ${
            showAI 
              ? 'bg-green-500/30 text-green-400 border border-green-500/50' 
              : 'bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700'
          }`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="AI Research Assistant"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </motion.button>
      )}

      {/* AI Section Panel */}
      <AnimatePresence>
        {showAI && (
          <AISection 
            paperTitle="The dual benefit of a dominant mutation in Arabidopsis IRON DEFICIENCY TOLERANT1"
            onClose={() => setShowAI(false)}
          />
        )}
      </AnimatePresence>

      {/* Audience Engagement Questions - hidden in video export mode */}
      {!isVideoExport && (
        <AudienceEngagement currentSection={sections[currentSection].id} />
      )}

      {/* Platform Dashboard - Paper Management - hidden in video export mode */}
      {!isVideoExport && (
        <PlatformDashboard 
          paperTitle="The dual benefit of a dominant mutation in Arabidopsis IRON DEFICIENCY TOLERANT1"
          paperStatus="draft"
        />
      )}
    </main>
  );
}
