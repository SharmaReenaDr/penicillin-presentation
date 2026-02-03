'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GlossaryTermProps {
  term: string;
  definition: string;
  children?: React.ReactNode;
}

export default function GlossaryTerm({ term, definition, children }: GlossaryTermProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<'top' | 'bottom'>('top');
  const triggerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceAbove = rect.top;
      const spaceBelow = window.innerHeight - rect.bottom;
      setPosition(spaceAbove > 120 || spaceAbove > spaceBelow ? 'top' : 'bottom');
    }
  }, [isOpen]);

  return (
    <span className="relative inline">
      <span
        ref={triggerRef}
        className="cursor-help text-green-400 font-medium border-b border-dotted border-green-500/50 hover:border-green-400 transition-colors"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {children || term}
      </span>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: position === 'top' ? 10 : -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: position === 'top' ? 10 : -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute left-1/2 -translate-x-1/2 z-50 w-64 p-3 rounded-lg bg-[#0a150a] border border-green-500/30 shadow-lg ${
              position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
            }`}
          >
            <div
              className={`absolute left-1/2 -translate-x-1/2 w-0 h-0 border-l-6 border-r-6 border-transparent ${
                position === 'top'
                  ? 'top-full border-t-6 border-t-green-500/30'
                  : 'bottom-full border-b-6 border-b-green-500/30'
              }`}
            />
            
            <div className="flex items-center gap-2 mb-1">
              <span className="text-yellow-500 text-xs">📖</span>
              <span className="text-green-400 text-xs font-semibold uppercase tracking-wide">
                {term}
              </span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {definition}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
