'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CitationProps {
  id: string;
  authors: string;
  title: string;
  journal: string;
  year: string;
  children: React.ReactNode;
}

export default function Citation({
  id,
  authors,
  title,
  journal,
  year,
  children,
}: CitationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLSpanElement>(null);

  return (
    <span className="relative inline">
      <span
        ref={triggerRef}
        className="cursor-pointer text-green-400 hover:text-green-300 transition-colors inline-flex items-center gap-0.5 border-b border-green-500/30 hover:border-green-400"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {children}
        <sup className="text-xs font-medium">[{id}]</sup>
      </span>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="citation-tooltip absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-80 p-4 rounded-lg z-50"
          >
            <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-green-500/40" />
            
            <div className="space-y-2">
              <p className="text-green-400 font-medium text-sm leading-snug">
                {title}
              </p>
              <p className="text-gray-300 text-xs">
                {authors}
              </p>
              <p className="text-gray-400 text-xs italic">
                {journal}, {year}
              </p>
            </div>

            <div className="mt-3 pt-3 border-t border-green-500/20">
              <span className="text-green-500/60 text-xs">
                Reference #{id}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
