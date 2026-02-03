'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import FigureZoomModal from '../FigureZoomModal';

// Figure data from paper
const figures = [
  {
    id: 'fig1',
    label: 'Figure 1',
    title: 'Screening and identification of Fe-specific EMS mutant idt1',
    imagePath: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/1ea745b438bd/PBI-18-1200-g006.jpg',
    keyFindings: [
      'idt1 shows constant luminescence under Fe-sufficient conditions (unlike WT)',
      'Constitutive IRT1 protein expression in idt1',
      'FCR activity constitutively active in idt1-1',
      '2.31× higher Fe accumulation in mutant seeds vs WT',
    ],
    statisticalNote: 'Two-sided student t-test, *P < 0.05, **P < 0.005',
  },
  {
    id: 'fig2',
    label: 'Figure 2',
    title: 'The idt1 exhibits the Metina phenotype',
    imagePath: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/7dc7f04b5dea/PBI-18-1200-g005.jpg',
    keyFindings: [
      'idt1-1 exhibits Metina phenotype: metal tolerance + high Fe accumulation',
      'Elevated fresh shoot weight and chlorophyll under heavy metal stress',
      '3-6× higher Fe accumulation under different heavy metal treatments vs WT',
      'Tolerates 1.1-2× higher Zn, Cd, Ni in shoots than WT',
    ],
    statisticalNote: 'Two-sided student t-test, *P < 0.05, **P < 0.005',
  },
  {
    id: 'fig3',
    label: 'Figure 3',
    title: 'Constitutive Fe-deficiency response in idt1-1 and IDT1A320V overexpression lines',
    imagePath: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/8b5960c40721/PBI-18-1200-g004.jpg',
    keyFindings: [
      'Constitutive IRT1 expression in PUB:GFP-IDT1A320V/WT lines',
      'IDT1A320V (not WT IDT1) overexpression activates Fe regulatory machinery',
      'Fe-deficiency genes (IRT1, FRO2, FIT, etc.) upregulated in idt1-1',
    ],
    statisticalNote: 'Two-sided student t-test, *P < 0.05, **P < 0.005',
  },
  {
    id: 'fig4',
    label: 'Figure 4',
    title: 'Overexpression of IDT1A320V in WT results in the Metina phenotype',
    imagePath: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/8b4e8412b6fd/PBI-18-1200-g003.jpg',
    keyFindings: [
      'IDT1A320V OE lines exhibit Metina phenotype in media and soil',
      '3-6× higher Fe under normal and alkaline soil conditions',
      '~5× higher Fe in seeds of PUB:GFP-IDT1A320V/WT',
      'Higher accumulation of Cd and Zn than WT',
    ],
    statisticalNote: 'Two-sided student t-test, *P < 0.05, **P < 0.005',
  },
  {
    id: 'fig5',
    label: 'Figure 5',
    title: 'IDT1A320V results in Metina phenotype in tobacco (media)',
    imagePath: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/e05fa44cbd12/PBI-18-1200-g002.jpg',
    keyFindings: [
      'IDT1A320V confers Metina phenotype in tobacco (cross-species)',
      'Higher biomass under Fe deficiency and Cd stress',
      'Higher chlorophyll content maintained',
    ],
    statisticalNote: 'Two-sided student t-test vs PUB:GFP/W38, *P < 0.05, **P < 0.005',
  },
  {
    id: 'fig6',
    label: 'Figure 6',
    title: 'IDT1A320V leads to Metina phenotype in tobacco (soil)',
    imagePath: 'https://cdn.ncbi.nlm.nih.gov/pmc/blobs/f5af/11629815/4d916d16d28b/PBI-18-1200-g001.jpg',
    keyFindings: [
      'Loss of sensitivity to alkaline soil and Cd toxicity in GFP:IDT1A320V lines',
      'Higher Fe accumulation under normal soil conditions',
      '3-4× more Cd accumulation in shoots (phytoremediation potential)',
    ],
    statisticalNote: 'Two-sided student t-test vs GFP, *P < 0.05, **P < 0.005',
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
        <motion.div variants={itemVariants} className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-400 text-sm font-medium tracking-wide uppercase">Results</span>
          </div>
          <div className="flex items-center gap-1">
            {figures.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentFigure(idx)}
                className={`w-8 h-1 rounded-full transition-all ${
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
            <div className="flex items-center justify-between px-5 py-3 border-b border-green-500/10 bg-[#0a0f0a]/80 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-green-400 font-semibold">{figure.label}</span>
                <span className="text-gray-500 text-sm">—</span>
                <span className="text-gray-400 text-sm truncate max-w-md">{figure.title}</span>
              </div>
              <button
                onClick={() => setZoomFigure(figure)}
                className="p-2 rounded-lg hover:bg-green-500/10 transition-colors group"
              >
                <svg className="w-4 h-4 text-gray-500 group-hover:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
              </button>
            </div>

            {/* Figure content */}
            <div className="grid lg:grid-cols-3 gap-0">
              {/* Image area */}
              <div className="lg:col-span-2 p-4 bg-white/95 flex items-center justify-center min-h-[350px] max-h-[420px]">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="relative w-full h-full flex items-center justify-center"
                >
                  <Image
                    src={figure.imagePath}
                    alt={`${figure.label}: ${figure.title}`}
                    width={700}
                    height={500}
                    className="max-h-[400px] w-auto object-contain"
                    unoptimized
                    priority
                  />
                </motion.div>
              </div>

              {/* Findings panel */}
              <div className="p-5 border-l border-green-500/10 bg-[#080d08]">
                <div className="flex items-center gap-2 mb-4">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    className="text-xl"
                  >
                    🔬
                  </motion.div>
                  <h4 className="text-green-400 font-semibold text-sm">Key Observations</h4>
                </div>
                <ul className="space-y-3">
                  {figure.keyFindings.map((finding, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="flex items-start gap-2"
                    >
                      <motion.span
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 1.5, delay: idx * 0.2, repeat: Infinity, repeatDelay: 4 }}
                        className="text-green-500 text-xs mt-1"
                      >
                        ●
                      </motion.span>
                      <span className="text-gray-300 text-xs leading-relaxed">{finding}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-4 pt-4 border-t border-green-500/10">
                  <p className="text-gray-600 text-[10px] italic">{figure.statisticalNote}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Figma-style navigation */}
        <motion.div variants={itemVariants} className="flex justify-between items-center mt-4">
          <button
            onClick={() => setCurrentFigure(Math.max(0, currentFigure - 1))}
            disabled={currentFigure === 0}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              currentFigure === 0
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-green-500/10 text-green-400'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            <span className="text-sm">Previous</span>
          </button>
          
          <div className="flex items-center gap-3">
            {figures.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentFigure(idx)}
                className={`transition-all ${
                  currentFigure === idx
                    ? 'w-6 h-2 rounded-full bg-green-500'
                    : 'w-2 h-2 rounded-full bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={() => setCurrentFigure(Math.min(figures.length - 1, currentFigure + 1))}
            disabled={currentFigure === figures.length - 1}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
              currentFigure === figures.length - 1
                ? 'opacity-30 cursor-not-allowed'
                : 'hover:bg-green-500/10 text-green-400'
            }`}
          >
            <span className="text-sm">Next</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
