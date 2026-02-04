'use client';

import { motion } from 'framer-motion';

export default function PenicillinTitleSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <motion.div
      className="min-h-screen w-full flex flex-col items-center justify-center px-16 py-20 text-center overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="w-full max-w-[85vw] mx-auto">
      {/* Category badge */}
      <motion.div
        variants={itemVariants}
        className="mb-6 px-5 py-2 rounded-full bg-amber-500/10 border border-amber-500/30 inline-block"
      >
        <span className="text-amber-400 text-base font-medium tracking-wider uppercase">
          Medical History • September 28, 1928
        </span>
      </motion.div>

      {/* Main title */}
      <motion.h1
        variants={itemVariants}
        className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight"
      >
        <span className="bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 bg-clip-text text-transparent">
          The Real Story Behind
        </span>
        <br />
        <span className="text-white">The World&apos;s First Antibiotic</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={itemVariants}
        className="text-xl md:text-2xl xl:text-3xl text-gray-400 max-w-4xl mx-auto mb-8 leading-relaxed"
      >
        How a contaminated petri dish, a team of brilliant scientists, and a moldy cantaloupe 
        changed the course of human history
      </motion.p>

      {/* Author info */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col items-center gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/30 to-yellow-500/30 flex items-center justify-center border border-amber-500/30">
            <span className="text-2xl">🔬</span>
          </div>
          <div className="text-left">
            <p className="text-gray-300 font-medium text-lg">Dr. Howard Markel</p>
            <p className="text-gray-500 text-base">PBS NewsHour • History of Medicine</p>
          </div>
        </div>
      </motion.div>

      {/* Key figures preview */}
      <motion.div
        variants={itemVariants}
        className="mt-10 flex flex-wrap justify-center gap-4"
      >
        {[
          { name: 'Alexander Fleming', role: 'Discovery', emoji: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
          { name: 'Howard Florey', role: 'Development', emoji: '🇦🇺' },
          { name: 'Ernst Chain', role: 'Biochemistry', emoji: '🇩🇪' },
          { name: 'Norman Heatley', role: 'Production', emoji: '🇬🇧' },
        ].map((person) => (
          <div
            key={person.name}
            className="px-4 py-3 rounded-lg bg-gray-800/50 border border-gray-700/50"
          >
            <span className="text-xl mr-2">{person.emoji}</span>
            <span className="text-gray-300 text-base">{person.name}</span>
            <span className="text-gray-500 text-sm ml-2">• {person.role}</span>
          </div>
        ))}
      </motion.div>
      </div>
    </motion.div>
  );
}
