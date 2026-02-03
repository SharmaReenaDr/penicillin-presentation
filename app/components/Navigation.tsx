'use client';

import { motion } from 'framer-motion';
import { 
  HomeIcon, 
  BeakerIcon, 
  LightBulbIcon,
  ChartBarIcon,
  ChatBubbleBottomCenterTextIcon,
  AcademicCapIcon,
  SparklesIcon,
  GlobeAltIcon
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
  { id: 'approach', title: 'Scientific Approach', shortTitle: 'Approach', icon: BeakerIcon },
  { id: 'discovery', title: 'Key Discovery', shortTitle: 'Discovery', icon: SparklesIcon },
  { id: 'results', title: 'Results & Evidence', shortTitle: 'Results', icon: ChartBarIcon },
  { id: 'impact', title: 'Global Impact', shortTitle: 'Impact', icon: GlobeAltIcon },
  { id: 'discussion', title: 'Discussion', shortTitle: 'Discussion', icon: ChatBubbleBottomCenterTextIcon },
  { id: 'authors', title: 'Authors & Credits', shortTitle: 'Credits', icon: AcademicCapIcon },
];

interface NavigationProps {
  currentSection: number;
  onNavigate: (index: number) => void;
}

export default function Navigation({ currentSection, onNavigate }: NavigationProps) {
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
            {/* Navigation dot */}
            <div
              className={`nav-dot w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                isActive
                  ? 'bg-green-500 border-green-400'
                  : 'bg-transparent border-green-500/40 hover:border-green-400'
              }`}
            />

            {/* Tooltip */}
            <motion.div
              className="absolute right-full mr-4 px-3 py-2 rounded-lg bg-[#1a261a] border border-green-500/30 opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap"
              initial={false}
              animate={{ x: isActive ? 0 : 10 }}
            >
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4 text-green-400" />
                <span className="text-sm text-green-100">{section.title}</span>
              </div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1 w-0 h-0 border-t-4 border-b-4 border-l-4 border-t-transparent border-b-transparent border-l-green-500/30" />
            </motion.div>

            {/* Active indicator pulse */}
            {isActive && (
              <motion.div
                className="absolute inset-0 rounded-full"
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity }}
                style={{ background: 'rgba(34, 197, 94, 0.3)' }}
              />
            )}
          </motion.button>
        );
      })}

      {/* Progress indicator */}
      <div className="absolute left-1/2 -translate-x-1/2 h-full w-px bg-green-500/20 -z-10">
        <motion.div
          className="w-full bg-gradient-to-b from-green-500 to-green-400"
          initial={{ height: 0 }}
          animate={{ height: `${(currentSection / (sections.length - 1)) * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </nav>
  );
}

export { sections };
export type { Section };
