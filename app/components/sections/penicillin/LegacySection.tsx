'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PenicillinLegacySection() {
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

  const nobelLaureates = [
    { name: 'Alexander Fleming', role: 'Discovery', year: '1945' },
    { name: 'Howard Florey', role: 'Development', year: '1945' },
    { name: 'Ernst Chain', role: 'Biochemistry', year: '1945' },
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
          <div className="w-3 h-3 rounded-full bg-purple-500 animate-pulse" />
          <span className="text-purple-400 text-lg font-semibold tracking-wide uppercase">The Legacy</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Recognition */}
          <motion.div variants={itemVariants}>
            <h2 className="text-3xl md:text-4xl xl:text-5xl font-bold text-white mb-6 leading-tight">
              Nobel Prize &{' '}
              <span className="text-purple-400">Lasting Impact</span>
            </h2>
            
            <div className="space-y-4 text-gray-300 text-lg xl:text-xl leading-relaxed">
              <p>
                In 1945, Fleming, Florey, and Chain shared the <span className="text-amber-400 font-semibold">
                Nobel Prize in Physiology or Medicine</span>. Notably, Norman Heatley was excluded.
              </p>
              <p>
                In his acceptance speech, Fleming <span className="text-purple-400 font-semibold">
                presciently warned</span> that overuse of penicillin might lead to bacterial resistance—
                a warning we still grapple with today.
              </p>
              <p>
                In 1990, Oxford awarded Heatley the <span className="text-amber-400">first honorary 
                doctorate of medicine</span> in its 800-year history.
              </p>
            </div>

            {/* Nobel laureates */}
            <motion.div variants={itemVariants} className="mt-6 space-y-3">
              <p className="text-amber-400 font-semibold mb-3 text-base">1945 Nobel Prize Recipients</p>
              {nobelLaureates.map((person, idx) => (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + idx * 0.1 }}
                  className="flex items-center gap-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20"
                >
                  <span className="text-2xl">🏆</span>
                  <div>
                    <p className="text-white font-medium text-base">{person.name}</p>
                    <p className="text-gray-400 text-sm">{person.role}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Warning & modern relevance */}
          <motion.div variants={itemVariants} className="space-y-5">
            {/* Fleming image */}
            <div className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl overflow-hidden border border-purple-500/20">
              <div className="relative h-48 bg-white/95 flex items-center justify-center">
                <Image
                  src="https://d3i6fh83elv35t.cloudfront.net/static/2013/09/3066847_homepage_blog_horizontal.jpg"
                  alt="Sir Alexander Fleming studying a test tube culture"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
              <div className="p-3 bg-gray-900/80">
                <p className="text-gray-400 text-sm">
                  Sir Alexander Fleming (1881-1955) studying a test tube culture.
                </p>
              </div>
            </div>

            {/* Fleming's warning */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-red-900/20 to-gray-900/50 rounded-xl p-4 border border-red-500/20"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">⚠️</div>
                <div>
                  <p className="text-white font-semibold text-base mb-2">Fleming&apos;s Warning (1945)</p>
                  <p className="text-gray-400 text-sm leading-relaxed italic">
                    &ldquo;The thoughtless person playing with penicillin treatment is morally 
                    responsible for the death of the man who succumbs to infection with the 
                    penicillin-resistant organism.&rdquo;
                  </p>
                  <p className="text-red-400 text-sm mt-2">
                    Today, antibiotic resistance is one of the greatest threats to global health.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Heatley recognition */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-br from-purple-900/20 to-gray-900/50 rounded-xl p-4 border border-purple-500/20"
            >
              <p className="text-white font-semibold mb-2 text-base">Norman Heatley: The Forgotten Hero</p>
              <p className="text-gray-400 text-sm">
                In 1990, Oxford finally recognized Heatley with the first honorary 
                doctorate of medicine in the university&apos;s <span className="text-purple-400">800-year history</span>.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
