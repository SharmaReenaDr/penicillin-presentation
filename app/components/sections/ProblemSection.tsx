'use client';

import { motion } from 'framer-motion';

export default function ProblemSection() {
  return (
    <motion.div
      className="h-full flex items-center px-8 max-w-6xl mx-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="w-full grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Problem statement */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-red-400 text-sm font-medium tracking-wide uppercase">Why This Matters</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl font-bold"
          >
            <span className="text-red-400">Iron deficiency</span>
            <span className="text-white/90"> is a global health crisis</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-gray-300 text-lg leading-relaxed"
          >
            Iron deficiency is the <span className="text-red-400 font-semibold">most prevalent micronutrient deficiency</span> in the world, 
            affecting over <span className="text-red-400 font-semibold">50% of pregnant women</span> in developing countries. 
            Fe-deficiency anaemia affects physical and mental health, immune system, stunts growth and impairs learning capacity.
          </motion.p>

          {/* Challenge card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-5 rounded-xl bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 border border-yellow-500/20"
          >
            <div className="flex items-center gap-2 mb-3">
              <motion.span
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ⚠️
              </motion.span>
              <span className="text-yellow-400 font-semibold">The Challenge</span>
            </div>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span>Fe food fortification reacts with food components causing <span className="text-yellow-300">off-flavours</span></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span>Previous genetic engineering targeting single genes showed <span className="text-yellow-300">limited success</span></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-yellow-500 mt-1">•</span>
                <span>Transgenic lines overexpressing IRT1 accumulated <span className="text-red-400">toxic heavy metals</span> alongside iron</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Right: Visual stats */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          {/* Big stat cards */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-[#1a0a0a] to-[#0a0a0a] border border-red-500/20"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: 'spring' }}
                className="text-5xl font-bold text-red-400"
              >
                2B+
              </motion.div>
              <p className="text-gray-500 text-sm mt-2">People affected</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-2xl bg-gradient-to-br from-[#1a0f0a] to-[#0a0a0a] border border-orange-500/20"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.7, type: 'spring' }}
                className="text-5xl font-bold text-orange-400"
              >
                50%
              </motion.div>
              <p className="text-gray-500 text-sm mt-2">Pregnant women</p>
            </motion.div>
          </div>

          {/* Impact bars */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="p-5 rounded-2xl bg-[#0a0f0a] border border-gray-800"
          >
            <p className="text-gray-400 text-sm font-medium mb-4">Health Impacts</p>
            {[
              { label: 'Cognitive impairment', value: 90, icon: '🧠' },
              { label: 'Physical weakness', value: 85, icon: '💪' },
              { label: 'Immune dysfunction', value: 80, icon: '🛡️' },
              { label: 'Growth stunting', value: 75, icon: '📉' },
            ].map((item, idx) => (
              <div key={item.label} className="mb-3 last:mb-0">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-gray-400 flex items-center gap-2">
                    <span>{item.icon}</span>
                    {item.label}
                  </span>
                  <span className="text-gray-500">{item.value}%</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ delay: 1 + idx * 0.1, duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-red-500 to-orange-500"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
