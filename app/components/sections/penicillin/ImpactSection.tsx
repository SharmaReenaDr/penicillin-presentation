'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PenicillinImpactSection() {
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
    { 
      label: 'WWI Pneumonia Death Rate', 
      before: '18%', 
      after: '<1%',
      improvement: '95% reduction'
    },
    { 
      label: 'Monthly Production (1942 → End of War)', 
      before: '400M units', 
      after: '650B units',
      improvement: '1,625× increase'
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
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
          <span className="text-green-400 text-lg font-semibold tracking-wide uppercase">The Impact</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: War impact */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
              The{' '}
              <span className="text-green-400">Wonder Drug</span>{' '}
              Saves the World
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg xl:text-xl leading-relaxed">
              <p>
                In March 1942, <span className="text-amber-400 font-semibold">Anne Miller</span> became 
                the first civilian successfully treated with penicillin. She was near death from 
                blood poisoning at New Haven Hospital.
              </p>
              <p>
                By D-Day in 1944, there was enough penicillin to treat <span className="text-green-400 font-semibold">
                every Allied soldier</span> who needed it. The drug proved its mettle on the battlefield.
              </p>
              <p>
                For the first time in history, <span className="text-amber-400">infection wasn&apos;t the 
                major killer</span> in a war—combat injuries were.
              </p>
            </div>

            {/* Production milestone */}
            <motion.div
              variants={itemVariants}
              className="mt-6 grid grid-cols-2 gap-4"
            >
              <div className="p-4 rounded-xl bg-gray-800/50 border border-gray-700 text-center">
                <p className="text-gray-500 text-sm">Jan-May 1942</p>
                <p className="text-2xl font-bold text-amber-400">400M</p>
                <p className="text-gray-400 text-sm">units produced</p>
              </div>
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-center">
                <p className="text-gray-500 text-sm">End of War</p>
                <p className="text-2xl font-bold text-green-400">650B</p>
                <p className="text-gray-400 text-sm">units/month</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Visual & Stats */}
          <motion.div variants={itemVariants} className="space-y-5">
            {/* War hospital image */}
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl overflow-hidden border border-green-500/20">
              <div className="relative h-52 bg-white/95 flex items-center justify-center">
                <Image
                  src="https://d3i6fh83elv35t.cloudfront.net/static/2013/09/152243570_homepage_blog_horizontal.jpg"
                  alt="Penicillin table in a U.S. evacuation hospital in Luxembourg, 1945"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="p-4 bg-gray-900/80">
                <p className="text-gray-400 text-sm">
                  Penicillin station at a U.S. evacuation hospital in Luxembourg, 1945.
                </p>
              </div>
            </div>

            {/* Death rate comparison */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-green-900/20 to-gray-900/50 rounded-xl p-5 border border-green-500/20"
            >
              <p className="text-white font-semibold mb-4 text-base">Bacterial Pneumonia Death Rates in War</p>
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <p className="text-red-400 text-3xl font-bold">18%</p>
                  <p className="text-gray-500 text-sm">World War I</p>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-4xl">→</span>
                  <span className="text-green-400 text-sm font-semibold">95% reduction</span>
                </div>
                <div className="text-center">
                  <p className="text-green-400 text-3xl font-bold">&lt;1%</p>
                  <p className="text-gray-500 text-sm">World War II</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
