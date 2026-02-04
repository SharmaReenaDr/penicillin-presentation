'use client';

import { motion } from 'framer-motion';

export default function PenicillinProblemSection() {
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

  const stats = [
    { value: '18%', label: 'WWI pneumonia death rate', color: 'text-red-400' },
    { value: '0', label: 'Effective antibiotics before 1928', color: 'text-amber-400' },
    { value: 'Millions', label: 'Deaths from bacterial infections yearly', color: 'text-red-400' },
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
          <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
          <span className="text-red-400 text-lg font-semibold tracking-wide uppercase">The Problem</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Problem description */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
              A World Without{' '}
              <span className="text-red-400">Antibiotics</span>
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg xl:text-xl leading-relaxed">
              <p>
                Before 1928, <span className="text-red-400 font-semibold">a simple scratch could kill you</span>. 
                Bacterial infections were a death sentence, and doctors had virtually no tools to fight them.
              </p>
              <p>
                In World War I, more soldiers died from <span className="text-amber-400">infected wounds</span> than 
                from battle injuries themselves. Bacterial pneumonia alone had an 18% fatality rate.
              </p>
              <p>
                Common infections like streptococcus and staphylococcus spread rapidly, turning minor 
                injuries into <span className="text-red-400">life-threatening conditions</span>.
              </p>
            </div>

            {/* Case example */}
            <motion.div
              variants={itemVariants}
              className="mt-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20"
            >
              <p className="text-gray-400 text-base italic">
                &ldquo;Oxford police constable Albert Alexander, 48, nicked his face working in his rose garden. 
                The scratch spread to his eyes, lungs, and shoulder—and ultimately killed him.&rdquo;
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Statistics */}
          <motion.div variants={itemVariants} className="space-y-5">
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <h3 className="text-amber-400 font-semibold mb-5 text-lg">The Deadly Reality</h3>
              
              <div className="space-y-5">
                {stats.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-center justify-between border-b border-gray-700/50 pb-4"
                  >
                    <span className="text-gray-400 text-base">{stat.label}</span>
                    <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Visual metaphor */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-red-900/20 to-gray-900/50 rounded-2xl p-5 border border-red-500/20"
            >
              <div className="flex items-center gap-4">
                <div className="text-5xl">💀</div>
                <div>
                  <p className="text-white font-semibold text-lg">Throughout History</p>
                  <p className="text-gray-400 text-sm">
                    Infection killed more soldiers in wars than actual combat
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
