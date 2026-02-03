'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CitationTooltipProps {
  children: React.ReactNode;
  evidence: string;
  claim?: string;
}

export default function CitationTooltip({ children, evidence, claim }: CitationTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<'top' | 'bottom'>('top');
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const spaceAbove = rect.top;
      const spaceBelow = window.innerHeight - rect.bottom;
      setPosition(spaceAbove > 150 || spaceAbove > spaceBelow ? 'top' : 'bottom');
    }
  }, [isOpen]);

  return (
    <span className="relative inline">
      <span
        ref={triggerRef}
        className="cursor-help border-b border-dashed border-green-500/50 hover:border-green-400 hover:text-green-300 transition-colors"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={() => setIsOpen(!isOpen)}
      >
        {children}
        <sup className="text-green-500 text-[10px] ml-0.5">📄</sup>
      </span>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={tooltipRef}
            initial={{ opacity: 0, y: position === 'top' ? 10 : -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: position === 'top' ? 10 : -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute left-1/2 -translate-x-1/2 z-50 w-72 p-3 rounded-lg bg-[#0a150a] border border-green-500/40 shadow-xl shadow-green-500/10 ${
              position === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'
            }`}
          >
            {/* Arrow */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-transparent ${
                position === 'top'
                  ? 'top-full border-t-8 border-t-green-500/40'
                  : 'bottom-full border-b-8 border-b-green-500/40'
              }`}
            />

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-green-400 text-xs font-semibold">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Evidence Source
              </div>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                {evidence}
              </p>

              {claim && (
                <div className="pt-2 border-t border-green-500/20">
                  <p className="text-gray-500 text-xs italic">
                    &quot;{claim}&quot;
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
