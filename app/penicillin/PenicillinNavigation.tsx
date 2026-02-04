'use client';

import { motion } from 'framer-motion';
import { 
  HomeIcon, 
  BeakerIcon, 
  LightBulbIcon,
  SparklesIcon,
  WrenchScrewdriverIcon,
  RocketLaunchIcon,
  GlobeAltIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

interface Section {
  id: string;
  title: string;
  shortTitle: string;
  icon: React.ElementType;
}

const sections: Section[] = [
  { id: 'title', title: 'Title & Overview', shortTitle: 'Title', icon: HomeIcon },
  { id: 'problem', title: 'The Problem', shortTitle: 'Problem', icon: LightBulbIcon },
  { id: 'discovery', title: 'The Discovery', shortTitle: 'Discovery', icon: SparklesIcon },
  { id: 'development', title: 'Development', shortTitle: 'Development', icon: BeakerIcon },
  { id: 'breakthrough', title: 'Breakthrough', shortTitle: 'Breakthrough', icon: WrenchScrewdriverIcon },
  { id: 'impact', title: 'Global Impact', shortTitle: 'Impact', icon: GlobeAltIcon },
  { id: 'legacy', title: 'Legacy', shortTitle: 'Legacy', icon: AcademicCapIcon },
];

interface PenicillinNavigationProps {
  currentSection: number;
  onNavigate: (index: number) => void;
}

export default function PenicillinNavigation({ currentSection, onNavigate }: PenicillinNavigationProps) {
  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-2">
      {sections.map((section, index) => {
        const Icon = section.icon;
        const isActive = currentSection === index;
        
        return (
          <motion.button
            key={section.id}
            onClick={() => onNavigate(index)}
            className={`relative group flex items-center justify-center`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Tooltip */}
            <div className="absolute right-full mr-3 px-3 py-1.5 bg-slate-800/90 backdrop-blur-sm rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none border border-amber-500/20">
              <span className={isActive ? 'text-amber-300' : 'text-slate-200'}>
                {section.title}
              </span>
            </div>
            
            {/* Icon Button */}
            <motion.div
              className={`
                w-10 h-10 rounded-xl flex items-center justify-center
                transition-all duration-300
                ${isActive 
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-500 shadow-lg shadow-amber-500/30' 
                  : 'bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 border border-slate-700/50'
                }
              `}
              animate={isActive ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-slate-900' : 'text-slate-300'}`} />
            </motion.div>
            
            {/* Active Indicator */}
            {isActive && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute -left-2 w-1 h-6 bg-amber-400 rounded-full"
                initial={false}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
      
      {/* Progress indicator */}
      <div className="mt-4 text-xs text-slate-500 text-center">
        <span className="text-amber-400">{currentSection + 1}</span>
        <span className="mx-1">/</span>
        <span>{sections.length}</span>
      </div>
    </nav>
  );
}
