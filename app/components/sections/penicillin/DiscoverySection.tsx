'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PenicillinDiscoverySection() {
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
          <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse" />
          <span className="text-amber-400 text-lg font-semibold tracking-wide uppercase">The Discovery</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: Fleming's story */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
              September 28, 1928:{' '}
              <span className="text-amber-400">A Messy Lab Bench</span>
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg xl:text-xl leading-relaxed">
              <p>
                Dr. <span className="text-amber-400 font-semibold">Alexander Fleming</span> returned 
                from vacation to find his lab at St. Mary&apos;s Hospital in London covered in 
                contaminated petri dishes.
              </p>
              <p>
                One dish caught his attention: a mold called <span className="text-green-400 font-semibold">
                Penicillium notatum</span> had contaminated his Staphylococcus aureus cultures—and 
                was <span className="text-amber-400">killing the bacteria around it</span>.
              </p>
            </div>

            {/* Fleming's quote */}
            <motion.div
              variants={itemVariants}
              className="mt-5 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20"
            >
              <p className="text-gray-300 text-base italic leading-relaxed">
                &ldquo;When I woke up just after dawn on September 28, 1928, I certainly didn&apos;t plan 
                to revolutionize all medicine by discovering the world&apos;s first antibiotic. 
                But I guess that was exactly what I did.&rdquo;
              </p>
              <p className="text-amber-400 text-sm mt-3 font-medium">— Dr. Alexander Fleming</p>
            </motion.div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div variants={itemVariants} className="space-y-5">
            {/* Image placeholder - petri dish */}
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl overflow-hidden border border-amber-500/20">
              <div className="relative h-64 bg-white/95 flex items-center justify-center">
                <Image
                  src="https://d3i6fh83elv35t.cloudfront.net/static/2013/09/3305352_homepage_blog_horizontal.jpg"
                  alt="Penicillin petri dish showing inhibitory effect"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="p-4 bg-gray-900/80">
                <p className="text-gray-400 text-sm">
                  A petri dish showing penicillin&apos;s inhibitory effect on bacteria. 
                  The clear zone around the mold shows where bacterial growth was prevented.
                </p>
              </div>
            </div>

            {/* Key insight */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-green-900/20 to-gray-900/50 rounded-2xl p-5 border border-green-500/20"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">🧫</div>
                <div>
                  <p className="text-white font-semibold text-lg mb-2">The Observation</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    The mold produced a substance that not only inhibited bacterial growth but 
                    could potentially be harnessed to combat infectious diseases.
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
