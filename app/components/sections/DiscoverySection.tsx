'use client';

import { motion } from 'framer-motion';
import CitationTooltip from '../CitationTooltip';
import GlossaryTerm from '../GlossaryTerm';

export default function DiscoverySection() {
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

  return (
    <motion.div
      className="h-full flex items-center px-8 max-w-6xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="w-full grid lg:grid-cols-2 gap-8 items-center">
        {/* Left: The discovery */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <span className="px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm">
              Key Discovery
            </span>
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold">
            <span className="text-green-50">The </span>
            <GlossaryTerm term="Metina" definition="Metal tolerance and iron accumulation - a novel phenotype combining two beneficial traits">
              <span className="text-yellow-400">Metina</span>
            </GlossaryTerm>
            <span className="text-green-50"> Phenotype</span>
          </motion.h2>

          <motion.div variants={itemVariants} className="space-y-4">
            <p className="text-gray-300 text-lg leading-relaxed">
              <CitationTooltip evidence="Summary; Results section 1; Figure 1d,e">
                A single C→T mutation causing{' '}
                <GlossaryTerm term="IDT1A320V" definition="Mutant allele of bHLH34 with alanine to valine substitution at position 320">
                  alanine to valine substitution at position 320
                </GlossaryTerm>
                {' '}in{' '}
                <GlossaryTerm term="bHLH34" definition="Basic helix-loop-helix transcription factor 34 - the gene identified as IDT1">
                  bHLH34
                </GlossaryTerm>
                {' '}creates a unique phenotype.
              </CitationTooltip>
            </p>

            <div className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
              <h4 className="text-green-400 font-semibold mb-3">Metina = Metal tolerance + Iron accumulation</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-gray-300 text-sm">
                  <span className="text-yellow-400">🌾</span>
                  <CitationTooltip evidence="Summary; Figure 1d,e">
                    4-7× higher Fe in roots, shoots, and seeds
                  </CitationTooltip>
                </li>
                <li className="flex items-center gap-2 text-gray-300 text-sm">
                  <span className="text-blue-400">🛡️</span>
                  <CitationTooltip evidence="Results section 2; Figure 2g">
                    Tolerates 1.1-2× higher Zn, Cd, Ni
                  </CitationTooltip>
                </li>
                <li className="flex items-center gap-2 text-gray-300 text-sm">
                  <span className="text-green-400">🌱</span>
                  <CitationTooltip evidence="Results; Figure 2">
                    Enhanced biomass under stress conditions
                  </CitationTooltip>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Mutation details */}
          <motion.div variants={itemVariants} className="p-4 rounded-xl bg-[#0a0f0a] border border-purple-500/20">
            <h4 className="text-purple-400 font-semibold mb-2 text-sm">The Mutation</h4>
            <div className="font-mono text-sm">
              <span className="text-gray-500">Position 320: </span>
              <span className="text-red-400 line-through">GCT</span>
              <span className="text-gray-500"> → </span>
              <span className="text-green-400">GTT</span>
              <br />
              <span className="text-gray-500">Amino acid: </span>
              <span className="text-red-400 line-through">Ala</span>
              <span className="text-gray-500"> → </span>
              <span className="text-green-400">Val</span>
            </div>
            <p className="text-gray-500 text-xs mt-2">
              <CitationTooltip evidence="Results section 1; Figure S1">
                The PPVA motif is conserved among agronomic crops
              </CitationTooltip>
            </p>
          </motion.div>
        </div>

        {/* Right: Visual representation */}
        <motion.div variants={itemVariants} className="space-y-4">
          {/* Molecular mechanism illustration */}
          <div className="p-6 rounded-xl bg-gradient-to-br from-[#0a0f0a] to-[#0a150a] border border-green-500/20">
            <h4 className="text-green-400 font-semibold mb-4 text-center">Molecular Mechanism</h4>
            
            <div className="relative h-64">
              {/* Wild type pathway */}
              <div className="absolute left-0 top-0 w-[45%] h-full flex flex-col items-center justify-between py-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center mx-auto">
                    <span className="text-gray-400 text-xs font-bold">WT</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-2">Wild Type</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{ delay: 0.5 }}
                  className="w-px h-16 bg-gray-600"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center mx-auto opacity-50">
                    <span className="text-gray-500 text-xs">Fe</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-2">Normal Fe</p>
                </motion.div>
              </div>

              {/* Arrow */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 }}
                  className="w-8 h-8 rounded-full bg-yellow-500/20 flex items-center justify-center"
                >
                  <span className="text-yellow-400 text-lg">→</span>
                </motion.div>
              </div>

              {/* Mutant pathway */}
              <div className="absolute right-0 top-0 w-[45%] h-full flex flex-col items-center justify-between py-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-500/30 border-2 border-green-400 flex items-center justify-center mx-auto">
                    <span className="text-green-400 text-xs font-bold">idt1</span>
                  </div>
                  <p className="text-green-400 text-xs mt-2">A320V Mutant</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{ delay: 0.6 }}
                  className="w-1 h-16 bg-gradient-to-b from-green-500 to-yellow-500 rounded-full"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-yellow-500/30 border-2 border-yellow-400 flex items-center justify-center mx-auto">
                    <span className="text-yellow-400 text-sm font-bold">4-7×</span>
                  </div>
                  <p className="text-yellow-400 text-xs mt-2">High Fe!</p>
                </motion.div>
              </div>
            </div>

            <p className="text-gray-500 text-xs text-center mt-4">
              <CitationTooltip evidence="Results section 3; Figure 3">
                IDT1A320V causes constitutive activation of Fe regulatory pathway
              </CitationTooltip>
            </p>
          </div>

          {/* Protein stability note */}
          <motion.div
            variants={itemVariants}
            className="p-4 rounded-xl bg-[#0a0f0a] border border-blue-500/20"
          >
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <h4 className="text-blue-400 font-semibold text-sm">Protein Stability</h4>
                <p className="text-gray-400 text-xs mt-1">
                  <CitationTooltip evidence="Results section 6; Figure S6d,e">
                    Half-life increased from 1.2h (WT) to 3.3h (idt1-1)
                  </CitationTooltip>
                </p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-blue-400">2.75×</span>
                <p className="text-gray-500 text-xs">more stable</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
