'use client';

import { motion } from 'framer-motion';
import CitationTooltip from '../CitationTooltip';

export default function ImpactSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const takeaways = [
    {
      icon: '🌾',
      title: 'Iron Biofortification',
      description: '4-7× higher Fe accumulation in seeds for nutritional enhancement',
      evidence: 'Summary; Figure 1d,e',
      color: 'yellow',
    },
    {
      icon: '🌍',
      title: 'Phytoremediation',
      description: '3-4× more heavy metal accumulation for soil cleanup',
      evidence: 'Results; Figure 6d',
      color: 'blue',
    },
    {
      icon: '🌱',
      title: 'Green Manuring',
      description: 'Fe-laden plants can enrich soil iron content',
      evidence: 'Discussion, final paragraph',
      color: 'green',
    },
    {
      icon: '🧬',
      title: 'Cross-Species Applicability',
      description: 'Works in both Arabidopsis and tobacco; PPVA motif conserved in crops',
      evidence: 'Results; Figures 5,6; Figure S1',
      color: 'purple',
    },
    {
      icon: '⚡',
      title: 'Single Mutation Solution',
      description: 'One point mutation (A320V) confers multiple beneficial traits',
      evidence: 'Summary; Results section 1',
      color: 'orange',
    },
    {
      icon: '🛡️',
      title: 'Stress Tolerance',
      description: 'Enhanced growth under Fe deficiency and heavy metal stress',
      evidence: 'Results; Figure 2',
      color: 'cyan',
    },
  ];

  return (
    <motion.div
      className="h-full flex items-center px-8 max-w-6xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="w-full">
        <motion.div variants={itemVariants} className="text-center mb-8">
          <span className="px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm">
            Key Takeaways
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            <span className="text-green-50">Global </span>
            <span className="text-purple-400">Impact</span>
          </h2>
          <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
            <CitationTooltip evidence="Discussion, final paragraph">
              A 3-in-1 solution addressing iron deficiency, environmental remediation, and sustainable agriculture
            </CitationTooltip>
          </p>
        </motion.div>

        {/* Takeaways grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {takeaways.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -4 }}
              className={`p-5 rounded-xl bg-gradient-to-br from-[#0a0f0a] to-[#0a150a] border border-${item.color}-500/20 hover:border-${item.color}-500/40 transition-all`}
            >
              <div className="flex items-start gap-3">
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 + idx * 0.1, type: 'spring' }}
                  className="text-3xl"
                >
                  {item.icon}
                </motion.span>
                <div>
                  <h3 className={`text-${item.color}-400 font-semibold`}>{item.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">
                    <CitationTooltip evidence={item.evidence}>
                      {item.description}
                    </CitationTooltip>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom highlight */}
        <motion.div
          variants={itemVariants}
          className="mt-8 p-5 rounded-xl bg-gradient-to-r from-green-500/10 via-yellow-500/5 to-purple-500/10 border border-green-500/20"
        >
          <div className="flex flex-wrap items-center justify-center gap-6 text-center">
            <div>
              <p className="text-3xl font-bold text-green-400">30,500</p>
              <p className="text-gray-500 text-sm">Seeds screened</p>
            </div>
            <div className="w-px h-12 bg-green-500/20 hidden md:block" />
            <div>
              <p className="text-3xl font-bold text-yellow-400">1</p>
              <p className="text-gray-500 text-sm">Mutation identified</p>
            </div>
            <div className="w-px h-12 bg-green-500/20 hidden md:block" />
            <div>
              <p className="text-3xl font-bold text-blue-400">2</p>
              <p className="text-gray-500 text-sm">Species tested</p>
            </div>
            <div className="w-px h-12 bg-green-500/20 hidden md:block" />
            <div>
              <p className="text-3xl font-bold text-purple-400">3</p>
              <p className="text-gray-500 text-sm">Applications</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
