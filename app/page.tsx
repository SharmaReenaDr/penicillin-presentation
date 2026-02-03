'use client';

import { useState, useEffect, useCallback } from 'react';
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
  const [currentSection, setCurrentSection] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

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
    }
  }, [currentSection, goToSection]);

  const goPrev = useCallback(() => {
    if (currentSection > 0) {
      goToSection(currentSection - 1);
    }
  }, [currentSection, goToSection]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key >= '1' && e.key <= '8') {
        e.preventDefault();
        goToSection(parseInt(e.key) - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goNext, goPrev, goToSection]);

  // Touch/swipe navigation
  useEffect(() => {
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
  }, [goNext, goPrev]);

  const CurrentComponent = sections[currentSection].component;

  return (
    <main className="h-screen w-screen overflow-hidden bg-[#050a05] relative">
      <ParticleBackground />
      
      <Navigation
        currentSection={currentSection}
        onNavigate={goToSection}
      />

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
          disabled={currentSection === sections.length - 1}
          className={`p-3 rounded-full transition-all ${
            currentSection === sections.length - 1
              ? 'bg-gray-800/30 text-gray-600 cursor-not-allowed'
              : 'bg-green-900/30 text-green-400 hover:bg-green-800/50 border border-green-500/30'
          }`}
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </main>
  );
}
