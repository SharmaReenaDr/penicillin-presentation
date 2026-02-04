'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
  duration?: number;
}

export default function LoadingScreen({ onComplete, duration = 3500 }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'intro' | 'loading' | 'complete'>('intro');

  useEffect(() => {
    // Phase transitions
    const introTimer = setTimeout(() => setPhase('loading'), 800);
    const completeTimer = setTimeout(() => setPhase('complete'), duration - 500);
    const exitTimer = setTimeout(onComplete, duration);

    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100;
        const increment = Math.random() * 15 + 5;
        return Math.min(prev + increment, 100);
      });
    }, 200);

    return () => {
      clearTimeout(introTimer);
      clearTimeout(completeTimer);
      clearTimeout(exitTimer);
      clearInterval(progressInterval);
    };
  }, [duration, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-[#030705] flex items-center justify-center overflow-hidden"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated gradient background */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, rgba(34, 197, 94, 0.15) 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          
          {/* Floating particles */}
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-green-500/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* DNA Helix animation */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg className="w-[600px] h-[600px] opacity-10" viewBox="0 0 200 200">
            <defs>
              <linearGradient id="helixGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#4ade80" />
              </linearGradient>
            </defs>
            {[...Array(12)].map((_, i) => (
              <motion.circle
                key={i}
                cx={100 + Math.sin(i * 0.5) * 40}
                cy={20 + i * 15}
                r="4"
                fill="url(#helixGradient)"
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                  cx: [100 + Math.sin(i * 0.5) * 40, 100 + Math.sin(i * 0.5 + Math.PI) * 40, 100 + Math.sin(i * 0.5) * 40],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.1,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </svg>
        </div>

        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Logo/Icon animation */}
          <motion.div
            className="relative mb-8"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', duration: 1, bounce: 0.4 }}
          >
            {/* Outer ring */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-green-500/30"
              style={{ width: 120, height: 120, margin: -10 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            />
            
            {/* Inner glow */}
            <motion.div
              className="w-24 h-24 rounded-full bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(34, 197, 94, 0.3)',
                  '0 0 60px rgba(34, 197, 94, 0.6)',
                  '0 0 20px rgba(34, 197, 94, 0.3)',
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {/* Leaf/Science icon */}
              <motion.svg
                className="w-12 h-12 text-green-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, ease: 'easeInOut' }}
              >
                <motion.path
                  d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5 }}
                />
                <motion.path
                  d="M12 6v12M8 10l4-4 4 4M8 14l4 4 4-4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </motion.svg>
            </motion.div>

            {/* Orbiting dots */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-green-400 rounded-full"
                style={{
                  top: '50%',
                  left: '50%',
                  marginTop: -4,
                  marginLeft: -4,
                }}
                animate={{
                  x: Math.cos((i * Math.PI * 2) / 3) * 50,
                  y: Math.sin((i * Math.PI * 2) / 3) * 50,
                  rotate: 360,
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: i * 0.3,
                }}
              />
            ))}
          </motion.div>

          {/* Title with stagger animation */}
          <motion.div className="text-center mb-6">
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <span className="bg-gradient-to-r from-green-400 via-emerald-300 to-green-500 bg-clip-text text-transparent">
                Scientific Webflow
              </span>
            </motion.h1>
            <motion.p
              className="text-gray-500 text-sm tracking-widest uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              Interactive Paper Visualization
            </motion.p>
          </motion.div>

          {/* Loading bar */}
          <motion.div
            className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden mb-4"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 256 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-green-500 via-emerald-400 to-green-500 rounded-full"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>

          {/* Status text */}
          <motion.div
            className="flex items-center gap-2 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            {phase === 'loading' && (
              <>
                <motion.div
                  className="w-2 h-2 bg-green-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                />
                <span className="text-gray-400">
                  {progress < 30 && 'Initializing components...'}
                  {progress >= 30 && progress < 60 && 'Loading paper data...'}
                  {progress >= 60 && progress < 90 && 'Preparing visualizations...'}
                  {progress >= 90 && 'Almost ready...'}
                </span>
              </>
            )}
            {phase === 'complete' && (
              <motion.span
                className="text-green-400"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                ✓ Ready
              </motion.span>
            )}
          </motion.div>

          {/* Keyboard hint */}
          <motion.p
            className="absolute bottom-8 text-xs text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
          >
            Press any key to skip
          </motion.p>
        </div>

        {/* Corner decorations */}
        <motion.div
          className="absolute top-0 left-0 w-32 h-32"
          initial={{ opacity: 0, x: -50, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <svg className="w-full h-full text-green-500/10" viewBox="0 0 100 100">
            <path d="M0 0 L100 0 L0 100 Z" fill="currentColor" />
          </svg>
        </motion.div>
        
        <motion.div
          className="absolute bottom-0 right-0 w-32 h-32"
          initial={{ opacity: 0, x: 50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <svg className="w-full h-full text-green-500/10" viewBox="0 0 100 100">
            <path d="M100 100 L0 100 L100 0 Z" fill="currentColor" />
          </svg>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
