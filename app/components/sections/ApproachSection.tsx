'use client';

import { motion } from 'framer-motion';
import CitationTooltip from '../CitationTooltip';
import GlossaryTerm from '../GlossaryTerm';

export default function ApproachSection() {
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

  const methods = [
    {
      technique: 'EMS Mutagenesis Screening',
      description: '30,500 M2 seeds screened under Fe10 medium for root luciferase activity using IVIS Lumina imaging system',
      purpose: 'Forward genetics to identify novel Fe signalling regulators',
      icon: '🧬',
      color: 'green',
    },
    {
      technique: 'MutMap Genetic Mapping',
      description: 'Cross with L. erecta, F2 screening, Illumina HiSeq 2500 sequencing, SNP calling via SAMtools',
      purpose: 'Identify the causative mutation',
      icon: '🗺️',
      color: 'blue',
    },
    {
      technique: 'ICP-OES/ICP-MS Analysis',
      description: 'Microwave digestion followed by Optima 5300 ICP-OES and Agilent 7800 ICP-MS',
      purpose: 'Quantify metal concentrations in plant tissues',
      icon: '📊',
      color: 'purple',
    },
    {
      technique: 'Transgenic Overexpression',
      description: 'GFP/HA fusion constructs driven by UBQ10 or 35S promoters, floral dip transformation',
      purpose: 'Confirm mutation causality and test cross-species function',
      icon: '🌱',
      color: 'yellow',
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
          <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm">
            How They Did It
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            <span className="text-green-50">Scientific </span>
            <span className="text-blue-400">Approach</span>
          </h2>
        </motion.div>

        {/* Research question */}
        <motion.div variants={itemVariants} className="mb-8 p-5 rounded-xl bg-gradient-to-r from-green-500/10 via-transparent to-green-500/10 border border-green-500/20">
          <h3 className="text-green-400 font-semibold mb-2 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Research Question
          </h3>
          <p className="text-gray-300 leading-relaxed">
            <CitationTooltip evidence="Introduction, final paragraph; Results, section 1">
              Can we identify novel upstream regulators in the Fe signalling pathway using forward genetics with{' '}
              <GlossaryTerm term="EMS" definition="Ethyl methanesulfonate - a chemical mutagen that induces random point mutations">
                EMS
              </GlossaryTerm>
              {' '}mutagenesis of a PIRT1:LUC reporter line?
            </CitationTooltip>
          </p>
        </motion.div>

        {/* Methods grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {methods.map((method, idx) => (
            <motion.div
              key={method.technique}
              variants={itemVariants}
              className={`p-4 rounded-xl bg-[#0a0f0a] border border-${method.color}-500/20 hover:border-${method.color}-500/40 transition-colors`}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{method.icon}</span>
                <div className="flex-1">
                  <h4 className={`text-${method.color}-400 font-semibold text-sm`}>
                    {method.technique}
                  </h4>
                  <p className="text-gray-400 text-xs mt-1 leading-relaxed">
                    {method.description}
                  </p>
                  <div className="mt-2 pt-2 border-t border-gray-800">
                    <p className="text-gray-500 text-xs italic">
                      Purpose: {method.purpose}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Workflow summary */}
        <motion.div variants={itemVariants} className="mt-6 flex items-center justify-center gap-2 text-sm">
          <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400">30,500 seeds</span>
          <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400">idt1 mutant</span>
          <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400">A320V mutation</span>
          <svg className="w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400">Metina phenotype</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
