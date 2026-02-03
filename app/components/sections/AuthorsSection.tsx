'use client';

import { motion } from 'framer-motion';

export default function AuthorsSection() {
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

  const authors = [
    {
      name: 'Reena Sharma',
      affiliations: [
        'Agricultural Biotechnology Research Center, Academia Sinica',
        'Biotechnology Center, National Chung Hsing University',
        'Taiwan International Graduate Program, Academia Sinica',
      ],
      corresponding: false,
    },
    {
      name: 'Kuo-Chen Yeh',
      affiliations: [
        'Agricultural Biotechnology Research Center, Academia Sinica',
        'Biotechnology Center, National Chung Hsing University',
        'Institute of Plant and Microbial Biology, Academia Sinica',
      ],
      corresponding: true,
    },
  ];

  return (
    <motion.div
      className="h-full flex items-center px-8 max-w-5xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="w-full">
        <motion.div variants={itemVariants} className="text-center mb-8">
          <span className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
            Cite & Share
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">
            <span className="text-green-50">Authors & </span>
            <span className="text-green-400">Citation</span>
          </h2>
        </motion.div>

        {/* Authors */}
        <motion.div variants={itemVariants} className="grid md:grid-cols-2 gap-6 mb-8">
          {authors.map((author, idx) => (
            <motion.div
              key={author.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.15 }}
              className="p-5 rounded-xl bg-[#0a0f0a] border border-green-500/20"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <span className="text-green-400 font-bold text-lg">
                    {author.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="text-green-100 font-semibold">
                    {author.name}
                    {author.corresponding && (
                      <sup className="text-yellow-400 ml-1">✉</sup>
                    )}
                  </h3>
                  {author.corresponding && (
                    <span className="text-yellow-400 text-xs">Corresponding Author</span>
                  )}
                </div>
              </div>
              <ul className="space-y-1">
                {author.affiliations.map((aff, i) => (
                  <li key={i} className="text-gray-400 text-xs flex items-start gap-2">
                    <span className="text-green-500">•</span>
                    <span>{aff}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Citation box */}
        <motion.div variants={itemVariants} className="p-5 rounded-xl bg-gradient-to-r from-green-500/5 to-blue-500/5 border border-green-500/20">
          <h4 className="text-green-400 font-semibold mb-3 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Full Citation
          </h4>
          <p className="text-gray-300 text-sm leading-relaxed">
            Sharma, R., & Yeh, K.-C. (2020). The dual benefit of a dominant mutation in Arabidopsis IRON DEFICIENCY TOLERANT1 for iron biofortification and heavy metal phytoremediation. <em className="text-green-300">Plant Biotechnology Journal</em>, 18(5), 1200–1210.
          </p>
          
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="https://doi.org/10.1111/pbi.13285"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-green-500/20 text-green-400 text-sm hover:bg-green-500/30 transition-colors flex items-center gap-1"
            >
              DOI: 10.1111/pbi.13285
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <a
              href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7152604/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 text-sm hover:bg-blue-500/30 transition-colors flex items-center gap-1"
            >
              PMC7152604
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
            <span className="px-3 py-1.5 rounded-lg bg-gray-500/20 text-gray-400 text-sm">
              PMID: 31671241
            </span>
          </div>
        </motion.div>

        {/* Correction notice */}
        <motion.div variants={itemVariants} className="mt-4 p-4 rounded-xl bg-orange-500/5 border border-orange-500/20">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <div>
              <h5 className="text-orange-400 font-semibold text-sm">Correction Notice</h5>
              <p className="text-gray-400 text-xs mt-1">
                This paper has a published correction:{' '}
                <a
                  href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7868966/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-orange-300 hover:underline"
                >
                  Plant Biotechnol J. 2021 Feb 8;19(2):406
                </a>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Funding */}
        <motion.div variants={itemVariants} className="mt-4 text-center">
          <p className="text-gray-500 text-xs">
            Funded by: Ministry of Science and Technology (MOST 107-2321-B-001-018) of Taiwan and Academia Sinica of Taiwan
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
