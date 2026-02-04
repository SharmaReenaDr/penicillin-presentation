'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PenicillinBreakthroughSection() {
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
          <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse" />
          <span className="text-yellow-400 text-lg font-semibold tracking-wide uppercase">The Breakthrough</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: The cantaloupe story */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
              The Moldy{' '}
              <span className="text-yellow-400">Cantaloupe</span>
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg xl:text-xl leading-relaxed">
              <p>
                In 1941, Florey and Heatley flew to the US to find a way to <span className="text-amber-400 font-semibold">
                mass-produce</span> penicillin. The original mold simply couldn&apos;t produce enough.
              </p>
              <p>
                One summer day in Peoria, Illinois, a lab assistant named <span className="text-yellow-400 font-semibold">
                Mary Hunt</span> arrived with a cantaloupe from the local market, covered with a 
                &ldquo;pretty, golden mold.&rdquo;
              </p>
              <p>
                Serendipitously, this mold was <span className="text-green-400 font-semibold">Penicillium chrysogeum</span>—
                and it produced <span className="text-amber-400 font-bold">200 times more penicillin</span> than 
                Fleming&apos;s original strain!
              </p>
            </div>

            {/* Production increase */}
            <motion.div
              variants={itemVariants}
              className="mt-6 p-5 rounded-xl bg-gradient-to-r from-yellow-500/10 to-amber-500/10 border border-yellow-500/20"
            >
              <div className="flex items-center justify-between">
                <div className="text-center">
                  <p className="text-gray-500 text-sm">Original Strain</p>
                  <p className="text-2xl font-bold text-gray-400">1×</p>
                </div>
                <div className="text-3xl">→</div>
                <div className="text-center">
                  <p className="text-gray-500 text-sm">Cantaloupe Strain</p>
                  <p className="text-2xl font-bold text-yellow-400">200×</p>
                </div>
                <div className="text-3xl">→</div>
                <div className="text-center">
                  <p className="text-gray-500 text-sm">After X-ray</p>
                  <p className="text-2xl font-bold text-green-400">1,000×</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div variants={itemVariants} className="space-y-5">
            {/* Lab image */}
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl overflow-hidden border border-yellow-500/20">
              <div className="relative h-56 bg-white/95 flex items-center justify-center">
                <Image
                  src="https://d3i6fh83elv35t.cloudfront.net/static/2013/09/102730632_homepage_blog_horizontal.jpg"
                  alt="Laboratory technician examining flasks of penicillin culture"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="p-4 bg-gray-900/80">
                <p className="text-gray-400 text-sm">
                  A laboratory technician examining flasks of penicillin culture, 1943. 
                  Norman Heatley used every available container to grow the mold.
                </p>
              </div>
            </div>

            {/* Mary Hunt tribute */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-yellow-900/20 to-gray-900/50 rounded-xl p-5 border border-yellow-500/20"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">🍈</div>
                <div>
                  <p className="text-white font-semibold text-lg mb-2">&ldquo;Moldy Mary&rdquo;</p>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Mary Hunt earned the nickname &ldquo;Moldy Mary&rdquo; for her habit of bringing in 
                    moldy produce. Her cantaloupe discovery was pivotal to saving millions of lives.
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
