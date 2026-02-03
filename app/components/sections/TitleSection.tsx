'use client';

import { motion } from 'framer-motion';

export default function TitleSection() {
  return (
    <motion.div
      className="h-full flex flex-col items-center justify-center px-8 max-w-5xl mx-auto text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-20 left-20 w-32 h-32 rounded-full bg-green-500/5 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 right-20 w-40 h-40 rounded-full bg-yellow-500/5 blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />

      {/* Journal badge - Figma style */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-green-400 text-sm font-medium">Plant Biotechnology Journal • 2020</span>
        </div>
      </motion.div>

      {/* Main title with animated words */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8"
      >
        <span className="text-white/90">The dual benefit of a </span>
        <span className="text-green-400">dominant mutation</span>
        <span className="text-white/90"> in</span>
        <br />
        <span className="text-white/90">Arabidopsis </span>
        <span className="text-green-400">IRON DEFICIENCY TOLERANT1</span>
        <br />
        <span className="text-white/90">for </span>
        <span className="text-yellow-400">iron biofortification</span>
        <span className="text-white/90"> and </span>
        <span className="text-blue-400">heavy metal phytoremediation</span>
      </motion.h1>

      {/* Authors - Figma card style */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="flex items-center gap-4 mb-10"
      >
        <div className="flex -space-x-3">
          <motion.div
            whileHover={{ scale: 1.1, zIndex: 10 }}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center text-white font-bold text-sm border-2 border-[#0a0f0a]"
          >
            RS
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.1, zIndex: 10 }}
            className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm border-2 border-[#0a0f0a]"
          >
            KY
          </motion.div>
        </div>
        <div className="text-left">
          <p className="text-white/80 text-sm font-medium">Reena Sharma & Kuo-Chen Yeh</p>
          <p className="text-gray-500 text-xs">Academia Sinica, Taiwan</p>
        </div>
      </motion.div>

      {/* Key highlight - Figma card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9 }}
        className="max-w-2xl w-full"
      >
        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0d1a0d] to-[#0a0f0a] border border-green-500/20 shadow-xl shadow-green-500/5">
          <div className="flex items-center gap-2 mb-4">
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
              className="text-2xl"
            >
              🧬
            </motion.span>
            <span className="text-green-400 font-semibold">The Metina Phenotype</span>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-center"
            >
              <motion.span
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-2xl block mb-1"
              >
                🌾
              </motion.span>
              <p className="text-yellow-400 text-xs font-medium">4-7× Iron</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center"
            >
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-2xl block mb-1"
              >
                🛡️
              </motion.span>
              <p className="text-blue-400 text-xs font-medium">Metal Tolerant</p>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-center"
            >
              <motion.span
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="text-2xl block mb-1"
              >
                🌍
              </motion.span>
              <p className="text-purple-400 text-xs font-medium">Cross-Species</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* DOI link - minimal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="mt-8 flex items-center gap-4 text-xs text-gray-500"
      >
        <a
          href="https://doi.org/10.1111/pbi.13285"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-green-400 transition-colors"
        >
          DOI: 10.1111/pbi.13285
        </a>
        <span>•</span>
        <span>PMC7152604</span>
      </motion.div>

      {/* Navigation hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-gray-600"
        >
          <span className="text-xs">Navigate with arrows</span>
          <div className="flex gap-1">
            <kbd className="px-2 py-0.5 rounded bg-gray-800 text-[10px]">←</kbd>
            <kbd className="px-2 py-0.5 rounded bg-gray-800 text-[10px]">→</kbd>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
