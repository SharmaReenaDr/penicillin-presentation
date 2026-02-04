'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import FigureZoomModal from '../FigureZoomModal';

// Curated selection of 3 most representative figures for clear presentation
const figures = [
  {
    id: 'fig1',
    label: 'Figure 1',
    title: 'Screening and Identification of the idt1 Mutant',
    imagePath: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/1ea745b438bd/PBI-18-1200-g006.jpg',
    keyFindings: [
      'idt1 mutant shows constant luminescence under Fe-sufficient conditions',
      'Constitutive IRT1 protein expression detected in the mutant',
      '2.3× higher iron accumulation in mutant seeds versus wild type',
    ],
    statisticalNote: 'Two-sided student t-test, *P < 0.05, **P < 0.005',
  },
  {
    id: 'fig2',
    label: 'Figure 2',
    title: 'The Metina Phenotype in idt1 Mutants',
    imagePath: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/7dc7f04b5dea/PBI-18-1200-g005.jpg',
    keyFindings: [
      'Metal tolerance combined with high iron accumulation (Metina)',
      'Elevated biomass and chlorophyll under heavy metal stress',
      '3-6× higher iron accumulation under various treatments',
    ],
    statisticalNote: 'Two-sided student t-test, *P < 0.05, **P < 0.005',
  },
  {
    id: 'fig3',
    label: 'Figure 3',
    title: 'IDT1A320V Overexpression Results',
    imagePath: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/8b4e8412b6fd/PBI-18-1200-g003.jpg',
    keyFindings: [
      'IDT1A320V overexpression lines show Metina phenotype',
      '3-6× higher iron under normal and alkaline soil conditions',
      'Approximately 5× higher iron accumulation in seeds',
    ],
    statisticalNote: 'Two-sided student t-test, *P < 0.05, **P < 0.005',
  },
];

export default function ResultsSection() {
  const [currentFigure, setCurrentFigure] = useState(0);
  const [zoomFigure, setZoomFigure] = useState<typeof figures[0] | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const figure = figures[currentFigure];

  return (
    <motion.div
      className="h-full flex items-center justify-center px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="w-full max-w-6xl">
        {/* Figma-style header */}
        <motion.div variants={itemVariants} className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-400 text-base font-semibold tracking-wide uppercase">Results</span>
          </div>
          <div className="flex items-center gap-2">
            {figures.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentFigure(idx)}
                className={`w-10 h-1.5 rounded-full transition-all ${
                  currentFigure === idx ? 'bg-green-500' : 'bg-gray-700 hover:bg-gray-600'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Full-screen figure card - Figma style */}
        <AnimatePresence mode="wait">
          <motion.div
            key={figure.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0d1a0d] to-[#0a0f0a] border border-green-500/20 shadow-2xl shadow-green-500/5"
          >
            {/* Figure header bar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-green-500/10 bg-[#0a0f0a]/80 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500/80" />
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/80" />
                  <div className="w-3.5 h-3.5 rounded-full bg-green-500/80" />
                </div>
                <span className="text-green-400 font-bold text-lg">{figure.label}</span>
                <span className="text-gray-500 text-lg">—</span>
                <span className="text-gray-300 text-base font-medium">{figure.title}</span>
              </div>
              <button
                onClick={() => setZoomFigure(figure)}
                className="p-2.5 rounded-lg hover:bg-green-500/10 transition-colors group"
              >
                <svg className="w-5 h-5 text-gray-500 group-hover:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>
            </div>

            {/* Figure content */}
            <div className="grid lg:grid-cols-5 gap-0">
              {/* Image area - larger proportion */}
              <div className="lg:col-span-3 p-6 bg-white/95 flex items-center justify-center min-h-[380px] max-h-[450px]">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <Image
                    src={figure.imagePath}
                    alt={`${figure.label}: ${figure.title}`}
                    width={800}
                    height={550}
                    className="max-h-[420px] w-auto object-contain"
                    unoptimized
                    priority
                  />
                </motion.div>
              </div>

              {/* Findings panel - improved readability */}
              <div className="lg:col-span-2 p-6 border-l border-green-500/10 bg-[#080d08]">
                <div className="flex items-center gap-3 mb-5">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    className="text-2xl"
                  >
                    🔬
                  </motion.div>
                  <h4 className="text-green-400 font-bold text-base">Key Observations</h4>
                </div>
                <ul className="space-y-4">
                  {figure.keyFindings.map((finding, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <motion.span
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 1.5, delay: idx * 0.2, repeat: Infinity, repeatDelay: 4 }}
                        className="text-green-500 text-sm mt-1.5"
                      >
                        ●
                      </motion.span>
                      <span className="text-gray-200 text-sm leading-relaxed">{finding}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-5 pt-5 border-t border-green-500/10">
                  <p className="text-gray-500 text-xs italic">{figure.statisticalNote}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Figma-style navigation */}
        <motion.div variants={itemVariants} className="flex justify-between items-center mt-5">
          <button
            onClick={() => setCurrentFigure(Math.max(0, currentFigure - 1))}
            disabled={currentFigure === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all ${
              currentFigure === 0
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-green-500/10 text-green-400'
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-base font-medium">Previous</span>
          </button>
          
          <div className="flex items-center gap-4">
            {figures.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentFigure(idx)}
                className={`transition-all ${
                  currentFigure === idx
                    ? 'w-8 h-3 rounded-full bg-green-500'
                    : 'w-3 h-3 rounded-full bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={() => setCurrentFigure(Math.min(figures.length - 1, currentFigure + 1))}
            disabled={currentFigure === figures.length - 1}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all ${
              currentFigure === figures.length - 1
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-green-500/10 text-green-400'
            }`}
          >
            <span className="text-base font-medium">Next</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </motion.div>
      </div>

      {/* Zoom Modal */}
      <FigureZoomModal
        isOpen={!!zoomFigure}
        onClose={() => setZoomFigure(null)}
        figure={zoomFigure}
      />
    </motion.div>
  );
}
