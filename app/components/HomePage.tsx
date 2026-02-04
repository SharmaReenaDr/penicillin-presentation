'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface HomePageProps {
  onStartPresentation: () => void;
  onBrowsePapers?: () => void;
}

const FEATURES = [
  {
    icon: '🎬',
    title: 'Interactive Presentation',
    description: 'Navigate through research findings like a story',
  },
  {
    icon: '🤖',
    title: 'AI Research Assistant',
    description: 'Ask questions and get instant explanations',
  },
  {
    icon: '📹',
    title: '8K Video Export',
    description: 'Record and share your presentations',
  },
  {
    icon: '✏️',
    title: 'Collaborative Annotations',
    description: 'Highlight and discuss with your team',
  },
  {
    icon: '📝',
    title: 'Peer Review System',
    description: 'Streamlined review and feedback workflow',
  },
  {
    icon: '🧪',
    title: 'Knowledge Quizzes',
    description: 'Test understanding with interactive questions',
  },
];

const PAPERS = [
  {
    id: 'idt1',
    title: 'The dual benefit of a dominant mutation in Arabidopsis IRON DEFICIENCY TOLERANT1',
    authors: 'Reena Sharma & Kuo-Chen Yeh',
    journal: 'Plant Biotechnology Journal',
    year: 2020,
    thumbnail: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/1ea745b438bd/PBI-18-1200-g006.jpg',
    tags: ['Iron Biofortification', 'Phytoremediation', 'Arabidopsis'],
  },
];

export default function HomePage({ onStartPresentation, onBrowsePapers }: HomePageProps) {
  const [showPaperBrowser, setShowPaperBrowser] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const handleBrowsePapers = () => {
    if (onBrowsePapers) {
      onBrowsePapers();
    } else {
      setShowPaperBrowser(true);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="min-h-screen bg-[#030705] text-white overflow-y-auto"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
          
          {/* Grid pattern */}
          <div 
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `linear-gradient(rgba(34, 197, 94, 0.3) 1px, transparent 1px),
                               linear-gradient(90deg, rgba(34, 197, 94, 0.3) 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          {/* Logo */}
          <motion.div
            className="mb-8"
            variants={itemVariants}
          >
            <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center border border-green-500/30 mb-6">
              <svg className="w-10 h-10 text-green-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}>
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
            variants={itemVariants}
          >
            <span className="bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-transparent">
              Scientific Webflow
            </span>
          </motion.h1>

          <motion.p
            className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Transform research papers into clear visual narratives for modern scientific understanding.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={itemVariants}
          >
            <motion.button
              onClick={onStartPresentation}
              className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold text-lg shadow-lg shadow-green-500/25 hover:shadow-green-500/40 transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Presentation
              <span className="ml-2">→</span>
            </motion.button>
            
            <motion.button
              onClick={handleBrowsePapers}
              className="px-8 py-4 bg-gray-800/50 text-gray-300 rounded-xl font-medium text-lg border border-gray-700 hover:border-green-500/50 hover:text-green-400 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Browse Research Papers
            </motion.button>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center text-gray-500">
            <span className="text-xs mb-2">Scroll to explore</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-transparent to-gray-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-green-400">Powerful</span> Features
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Everything you need to present, review, and collaborate on scientific research
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={feature.title}
                className={`p-6 rounded-2xl border transition-all cursor-default ${
                  hoveredFeature === idx
                    ? 'bg-green-500/10 border-green-500/30 scale-[1.02]'
                    : 'bg-gray-900/30 border-gray-800 hover:border-gray-700'
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredFeature(idx)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-gray-200 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Paper Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Featured <span className="text-green-400">Research</span>
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Explore our featured paper with interactive visualizations
            </p>
          </motion.div>

          {PAPERS.map((paper) => (
            <motion.div
              key={paper.id}
              className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-3xl border border-gray-800 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col lg:flex-row">
                {/* Thumbnail */}
                <div className="lg:w-1/3 relative h-64 lg:h-auto">
                  <Image
                    src={paper.thumbnail}
                    alt={paper.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-gray-900/80 lg:bg-gradient-to-l" />
                </div>

                {/* Content */}
                <div className="lg:w-2/3 p-8 lg:p-12">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {paper.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-green-500/10 text-green-400 text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-100 mb-4 leading-tight">
                    {paper.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-2">{paper.authors}</p>
                  <p className="text-gray-500 text-sm mb-8">
                    {paper.journal} • {paper.year}
                  </p>

                  <div className="flex flex-wrap gap-4">
                    <motion.button
                      onClick={onStartPresentation}
                      className="px-6 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      View Presentation
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Keyboard shortcuts hint */}
      <section className="py-12 px-6 border-t border-gray-800/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-gray-900/50 rounded-2xl p-6 border border-gray-800"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
              <span>⌨️</span> Keyboard Shortcuts
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              {[
                { keys: ['←', '→'], action: 'Navigate sections' },
                { keys: ['1-8'], action: 'Jump to section' },
                { keys: ['Space'], action: 'Play/Pause' },
                { keys: ['F'], action: 'Fullscreen' },
              ].map((shortcut) => (
                <div key={shortcut.action} className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {shortcut.keys.map((key) => (
                      <kbd
                        key={key}
                        className="px-2 py-1 bg-gray-800 rounded text-gray-400 font-mono text-xs"
                      >
                        {key}
                      </kbd>
                    ))}
                  </div>
                  <span className="text-gray-500">{shortcut.action}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Paper Browser Modal */}
      <AnimatePresence>
        {showPaperBrowser && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPaperBrowser(false)}
          >
            <motion.div
              className="bg-gray-900 rounded-2xl border border-gray-800 max-w-4xl w-full mx-4 max-h-[80vh] overflow-hidden"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-800 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-100">Research Papers</h2>
                <button
                  onClick={() => setShowPaperBrowser(false)}
                  className="p-2 text-gray-400 hover:text-gray-200 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Paper List */}
              <div className="p-6 overflow-y-auto max-h-[60vh]">
                <div className="space-y-4">
                  {PAPERS.map((paper) => (
                    <motion.div
                      key={paper.id}
                      className="bg-gray-800/50 rounded-xl p-4 border border-gray-700 hover:border-green-500/30 cursor-pointer transition-all"
                      whileHover={{ scale: 1.01 }}
                      onClick={() => {
                        setShowPaperBrowser(false);
                        onStartPresentation();
                      }}
                    >
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 relative">
                          <Image
                            src={paper.thumbnail}
                            alt={paper.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-gray-100 font-medium mb-1 line-clamp-2">{paper.title}</h3>
                          <p className="text-gray-400 text-sm">{paper.authors}</p>
                          <p className="text-gray-500 text-xs mt-1">{paper.journal} • {paper.year}</p>
                        </div>
                        <div className="flex-shrink-0 self-center">
                          <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Coming Soon Placeholder */}
                  <div className="bg-gray-800/30 rounded-xl p-6 border border-dashed border-gray-700 text-center">
                    <p className="text-gray-500 text-sm">More papers coming soon</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
