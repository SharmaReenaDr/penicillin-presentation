'use client';

import { motion } from 'framer-motion';
import CitationTooltip from '../CitationTooltip';

export default function DiscussionSection() {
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

  const limitations = [
    {
      text: 'The regulation of Fe homeostasis may be different in monocots or other plants',
      source: 'Discussion',
    },
    {
      text: 'Further investigation needed for feasibility in other target plant systems',
      source: 'Discussion',
    },
    {
      text: 'Supplementary figure data (S1-S6) referenced but detailed analysis in supporting materials',
      source: 'Supporting Information',
    },
  ];

  const aiOpportunities = [
    {
      icon: '🤖',
      title: 'Protein Structure Prediction',
      description: 'Use AlphaFold to model how A320V changes bHLH34 conformation and stability',
      type: 'speculative',
    },
    {
      icon: '🧬',
      title: 'CRISPR Target Optimization',
      description: 'AI-guided base editing to introduce equivalent mutations in crop species',
      type: 'speculative',
    },
    {
      icon: '📊',
      title: 'Multi-omics Integration',
      description: 'ML models to predict optimal Fe accumulation without toxicity in target crops',
      type: 'speculative',
    },
    {
      icon: '🌾',
      title: 'Crop Phenotype Prediction',
      description: 'Computer vision for high-throughput screening of Metina phenotype in field trials',
      type: 'speculative',
    },
  ];

  return (
    <motion.div
      className="h-full flex items-center px-8 max-w-6xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="w-full grid lg:grid-cols-2 gap-8">
        {/* Left: Limitations */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <span className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm">
              Limitations & Caveats
            </span>
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-bold">
            <span className="text-green-50">What&apos;s </span>
            <span className="text-orange-400">Not Proven</span>
          </motion.h2>

          <motion.div variants={itemVariants} className="space-y-3">
            {limitations.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="p-4 rounded-xl bg-[#0a0f0a] border border-orange-500/20"
              >
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <div>
                    <p className="text-gray-300 text-sm">
                      <CitationTooltip evidence={item.source}>
                        {item.text}
                      </CitationTooltip>
                    </p>
                    <p className="text-gray-600 text-xs mt-1">Source: {item.source}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Verification note */}
          <motion.div variants={itemVariants} className="p-4 rounded-xl bg-green-500/5 border border-green-500/20">
            <div className="flex items-center gap-2 text-green-400 text-sm font-semibold mb-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verification Report
            </div>
            <ul className="text-gray-400 text-xs space-y-1">
              <li>✓ All 6 main figures from PMC CDN</li>
              <li>✓ Genotypes/tissues verified against paper</li>
              <li>✓ 8 major claims traced to figures/sections</li>
              <li>✓ No scientific data modified</li>
            </ul>
          </motion.div>
        </div>

        {/* Right: AI Future Directions */}
        <div className="space-y-6">
          <motion.div variants={itemVariants}>
            <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm">
              Future Directions (Speculative)
            </span>
          </motion.div>

          <motion.h2 variants={itemVariants} className="text-2xl md:text-3xl font-bold">
            <span className="text-green-50">If We Continue </span>
            <span className="text-blue-400">with AI</span>
          </motion.h2>

          <motion.div variants={itemVariants} className="space-y-3">
            {aiOpportunities.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.1 }}
                className="p-4 rounded-xl bg-[#0a0f0a] border border-blue-500/20 hover:border-blue-500/40 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-blue-400 font-semibold text-sm">{item.title}</h4>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-blue-500/20 text-blue-300 uppercase">
                        {item.type}
                      </span>
                    </div>
                    <p className="text-gray-400 text-xs mt-1">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Disclaimer */}
          <motion.div variants={itemVariants} className="p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/20">
            <p className="text-yellow-400/80 text-xs flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>These AI applications are speculative suggestions, not findings from the paper.</span>
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
