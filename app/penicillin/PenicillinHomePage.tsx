'use client';

import { motion } from 'framer-motion';

interface PenicillinHomePageProps {
  onStartPresentation: () => void;
}

export default function PenicillinHomePage({ onStartPresentation }: PenicillinHomePageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 py-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-5xl mx-auto"
      >
        {/* Category Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-300 text-sm mb-8"
        >
          <span className="text-lg">🔬</span>
          Medical History
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-200 text-transparent bg-clip-text leading-tight"
        >
          The Story of Penicillin
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-2xl md:text-3xl text-amber-100/80 mb-8"
        >
          The World&apos;s First Antibiotic
        </motion.h2>

        {/* Source Attribution */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-lg text-slate-300 mb-12"
        >
          Based on <span className="text-amber-300">PBS NewsHour</span> Report
        </motion.p>

        {/* Abstract */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 mb-12 border border-slate-700/50"
        >
          <p className="text-lg text-slate-200 leading-relaxed">
            The remarkable story of how Alexander Fleming&apos;s accidental discovery in 1928, 
            combined with the dedicated work of Howard Florey, Ernst Chain, and Norman Heatley 
            at Oxford, led to the development of penicillin — the world&apos;s first antibiotic 
            that saved millions of lives during World War II and revolutionized modern medicine.
          </p>
        </motion.div>

        {/* Key Figures */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {[
            { name: 'Alexander Fleming', role: 'Discovery', year: '1928' },
            { name: 'Howard Florey', role: 'Development', year: '1939-1945' },
            { name: 'Ernst Chain', role: 'Purification', year: '1940' },
            { name: 'Norman Heatley', role: 'Production', year: '1940-1941' },
          ].map((person, i) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/30"
            >
              <p className="text-amber-300 font-semibold text-sm">{person.name}</p>
              <p className="text-slate-400 text-xs mt-1">{person.role}</p>
              <p className="text-slate-500 text-xs">{person.year}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Start Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStartPresentation}
          className="group relative px-12 py-5 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-2xl text-slate-900 font-bold text-xl shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 transition-all duration-300"
        >
          <span className="flex items-center gap-3">
            Begin Presentation
            <svg 
              className="w-6 h-6 group-hover:translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </motion.button>

        {/* Keyboard Hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-slate-500 text-sm mt-6"
        >
          Press <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-slate-300 text-xs">Space</kbd> or <kbd className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-slate-300 text-xs">Enter</kbd> to start
        </motion.p>
      </motion.div>
    </div>
  );
}
