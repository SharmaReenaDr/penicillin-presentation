'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PenicillinDevelopmentSection() {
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

  const scientists = [
    {
      name: 'Howard Florey',
      role: 'Director, Oxford Pathology',
      contribution: 'Led the research program, secured funding, managed the team',
      emoji: '🔬',
    },
    {
      name: 'Ernst Chain',
      role: 'Biochemist',
      contribution: 'Worked on isolating and purifying the active compound',
      emoji: '⚗️',
    },
    {
      name: 'Norman Heatley',
      role: 'Biochemist',
      contribution: 'Developed methods for mass-producing penicillin',
      emoji: '🏭',
    },
  ];

  return (
    <motion.div
      className="min-h-screen w-full flex items-center justify-center px-16 py-20 overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="w-full max-w-[85vw] max-h-[85vh]">
        {/* Section header */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
          <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-blue-400 text-lg font-semibold tracking-wide uppercase">The Development</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Oxford team story */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
              Oxford 1938:{' '}
              <span className="text-blue-400">The Unsung Heroes</span>
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg xl:text-xl leading-relaxed">
              <p>
                Fleming lacked the resources and chemistry expertise to develop penicillin further. 
                The breakthrough came <span className="text-amber-400 font-semibold">10 years later</span> at Oxford University.
              </p>
              <p>
                <span className="text-blue-400 font-semibold">Dr. Howard Florey</span> stumbled upon 
                Fleming&apos;s paper while browsing old journals. He assembled a brilliant team to 
                unravel the science behind penicillin.
              </p>
            </div>

            {/* Timeline */}
            <motion.div variants={itemVariants} className="mt-6 space-y-3">
              {[
                { year: '1938', event: 'Florey begins penicillin research at Oxford' },
                { year: '1940', event: 'Mouse experiments prove penicillin works' },
                { year: '1941', event: 'First human trials begin' },
                { year: '1942', event: 'Mass production starts in the US' },
              ].map((item) => (
                <div key={item.year} className="flex items-center gap-4">
                  <span className="text-blue-400 font-bold text-lg w-14">{item.year}</span>
                  <div className="h-px bg-blue-500/30 w-8" />
                  <span className="text-gray-400 text-sm">{item.event}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: The scientists */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-amber-400 font-semibold mb-4 text-lg">The Oxford Team</h3>
            
            {scientists.map((scientist, idx) => (
              <motion.div
                key={scientist.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-xl p-4 border border-gray-700 hover:border-blue-500/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="text-3xl">{scientist.emoji}</div>
                  <div>
                    <p className="text-white font-semibold text-base">{scientist.name}</p>
                    <p className="text-blue-400 text-sm">{scientist.role}</p>
                    <p className="text-gray-400 text-sm">{scientist.contribution}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* The challenge */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-amber-900/20 to-gray-900/50 rounded-xl p-4 border border-amber-500/20 mt-4"
            >
              <p className="text-white font-semibold mb-2 text-base">The Challenge</p>
              <p className="text-gray-400 text-sm">
                It took <span className="text-amber-400 font-bold">2,000 liters</span> of mold culture 
                to produce enough penicillin to treat a single patient.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
