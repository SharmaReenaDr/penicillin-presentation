'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface FigureZoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  figure: {
    id: string;
    label: string;
    title: string;
    imagePath: string;
    keyFindings: string[];
    statisticalNote: string;
  } | null;
}

export default function FigureZoomModal({ isOpen, onClose, figure }: FigureZoomModalProps) {
  if (!figure) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative max-w-6xl w-full max-h-[90vh] bg-[#0a0f0a] rounded-2xl border border-green-500/30 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-[#0a0f0a]/95 backdrop-blur-sm border-b border-green-500/20 px-6 py-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-green-400 font-semibold">{figure.label}</span>
                  <h3 className="text-white text-lg font-medium mt-1">{figure.title}</h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-green-500/20 transition-colors"
                >
                  <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)]">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Figure Image */}
                <div className="lg:col-span-2">
                  <div className="relative bg-white rounded-xl overflow-hidden">
                    <Image
                      src={figure.imagePath}
                      alt={`${figure.label}: ${figure.title}`}
                      width={1200}
                      height={900}
                      className="w-full h-auto object-contain"
                      unoptimized
                    />
                  </div>
                  <p className="text-gray-500 text-xs mt-2 text-center italic">
                    {figure.statisticalNote}
                  </p>
                </div>

                {/* Key Findings */}
                <div className="space-y-4">
                  <div>
                    <h4 className="text-green-400 font-semibold mb-3 flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      What to Notice
                    </h4>
                    <ul className="space-y-3">
                      {figure.keyFindings.map((finding, idx) => (
                        <motion.li
                          key={idx}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-start gap-2 text-sm text-gray-300"
                        >
                          <span className="text-green-500 mt-1">•</span>
                          <span>{finding}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Evidence tag */}
                  <div className="pt-4 border-t border-green-500/20">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Original figure from paper</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
