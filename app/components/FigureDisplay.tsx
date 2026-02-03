'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface FigureDisplayProps {
  src: string;
  alt: string;
  caption: string;
  figureNumber: number;
  description?: string;
}

export default function FigureDisplay({
  src,
  alt,
  caption,
  figureNumber,
  description,
}: FigureDisplayProps) {
  return (
    <motion.div
      className="figure-frame rounded-xl overflow-hidden max-w-3xl mx-auto"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Figure header */}
      <div className="px-4 py-3 border-b border-green-500/20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="px-2 py-1 rounded-md bg-green-500/20 text-green-400 text-xs font-medium">
            Figure {figureNumber}
          </span>
          <span className="text-gray-400 text-sm">{caption}</span>
        </div>
        <motion.button
          className="p-2 rounded-lg hover:bg-green-500/10 text-green-500/60 hover:text-green-400 transition-colors"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </motion.button>
      </div>

      {/* Figure image placeholder */}
      <div className="relative aspect-video bg-gradient-to-br from-[#0a0f0a] to-[#121a12] flex items-center justify-center p-8">
        {/* Animated placeholder for figure visualization */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="relative w-full h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Animated graph lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#4ade80" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              
              {/* Grid */}
              <g className="opacity-20">
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={`h-${i}`}
                    x1="50"
                    y1={40 + i * 30}
                    x2="350"
                    y2={40 + i * 30}
                    stroke="#22c55e"
                    strokeWidth="0.5"
                  />
                ))}
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <line
                    key={`v-${i}`}
                    x1={50 + i * 50}
                    y1="40"
                    x2={50 + i * 50}
                    y2="160"
                    stroke="#22c55e"
                    strokeWidth="0.5"
                  />
                ))}
              </g>

              {/* Animated data line */}
              <motion.path
                d="M 50 140 Q 100 120, 150 100 T 250 60 T 350 30"
                fill="none"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: 'easeInOut', delay: 0.5 }}
              />

              {/* Data points */}
              {[
                { x: 50, y: 140, delay: 0.8 },
                { x: 150, y: 100, delay: 1.2 },
                { x: 250, y: 60, delay: 1.6 },
                { x: 350, y: 30, delay: 2.0 },
              ].map((point, i) => (
                <motion.circle
                  key={i}
                  cx={point.x}
                  cy={point.y}
                  r="6"
                  fill="#0a0f0a"
                  stroke="#22c55e"
                  strokeWidth="2"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: point.delay, duration: 0.3 }}
                />
              ))}

              {/* Labels */}
              <text x="200" y="185" textAnchor="middle" fill="#6b7280" fontSize="10">
                Treatment Conditions
              </text>
              <text x="25" y="100" textAnchor="middle" fill="#6b7280" fontSize="10" transform="rotate(-90, 25, 100)">
                Fe Content
              </text>
            </svg>
          </motion.div>
        </div>

        {/* Iron atoms visualization */}
        <motion.div
          className="absolute top-4 right-4 flex gap-2"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="iron-atom w-4 h-4 rounded-full bg-green-500/60"
              style={{
                animationDelay: `${i * 0.5}s`,
                boxShadow: '0 0 10px rgba(34, 197, 94, 0.5)',
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Description */}
      {description && (
        <div className="px-4 py-3 border-t border-green-500/20">
          <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
        </div>
      )}
    </motion.div>
  );
}
