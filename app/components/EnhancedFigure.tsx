'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface EnhancedFigureProps {
  src: string;
  alt: string;
  caption: string;
  figureNumber: number;
  title?: string;
  keyFindings?: string[];
  panels?: { id: string; description: string }[];
  statisticalNote?: string;
  onZoom?: () => void;
}

export default function EnhancedFigure({
  src,
  alt,
  caption,
  figureNumber,
  title,
  keyFindings = [],
  panels = [],
  statisticalNote,
  onZoom,
}: EnhancedFigureProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [objectFit, setObjectFit] = useState<'contain' | 'cover'>('contain');
  const containerRef = useRef<HTMLDivElement>(null);

  const handleImageLoad = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  const toggleFit = useCallback(() => {
    setObjectFit(prev => prev === 'contain' ? 'cover' : 'contain');
  }, []);

  return (
    <motion.div
      ref={containerRef}
      className="figure-frame rounded-xl overflow-hidden bg-gradient-to-br from-gray-900/90 to-gray-800/90 border border-green-500/20"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Figure header */}
      <div className="px-4 py-3 border-b border-green-500/20 flex items-center justify-between bg-gray-900/50">
        <div className="flex items-center gap-3">
          <span className="px-2.5 py-1 rounded-md bg-green-500/20 text-green-400 text-xs font-semibold">
            Figure {figureNumber}
          </span>
          {title && (
            <span className="text-gray-300 text-sm font-medium truncate max-w-[300px]" title={title}>
              {title}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {/* Fit toggle button */}
          <motion.button
            onClick={toggleFit}
            className="p-2 rounded-lg hover:bg-green-500/10 text-gray-400 hover:text-green-400 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={objectFit === 'contain' ? 'Fit to fill' : 'Fit to contain'}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {objectFit === 'contain' ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
              )}
            </svg>
          </motion.button>
          
          {/* Details toggle */}
          <motion.button
            onClick={() => setShowDetails(!showDetails)}
            className={`p-2 rounded-lg transition-colors ${
              showDetails ? 'bg-green-500/20 text-green-400' : 'hover:bg-green-500/10 text-gray-400 hover:text-green-400'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title="Toggle details"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </motion.button>
          
          {/* Zoom button */}
          {onZoom && (
            <motion.button
              onClick={onZoom}
              className="p-2 rounded-lg hover:bg-green-500/10 text-gray-400 hover:text-green-400 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Zoom"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
            </motion.button>
          )}
        </div>
      </div>

      {/* Figure image container with responsive fitting */}
      <div className="relative w-full" style={{ minHeight: '300px', maxHeight: '500px' }}>
        {/* Loading skeleton */}
        {!isLoaded && !imageError && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 animate-pulse flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <svg className="w-12 h-12 text-green-500/30 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span className="text-gray-500 text-sm">Loading figure...</span>
            </div>
          </div>
        )}

        {/* Error state */}
        {imageError && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="text-center">
              <svg className="w-16 h-16 text-red-500/50 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <p className="text-gray-400 text-sm">Failed to load figure</p>
              <a href={src} target="_blank" rel="noopener noreferrer" className="text-green-400 text-xs hover:underline mt-2 inline-block">
                View original source
              </a>
            </div>
          </div>
        )}

        {/* Actual image with smart fitting */}
        <div className={`relative w-full h-full transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`} style={{ minHeight: '300px', maxHeight: '500px' }}>
          <Image
            src={src}
            alt={alt}
            fill
            className="transition-all duration-300"
            style={{ objectFit }}
            onLoad={handleImageLoad}
            onError={handleImageError}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
            priority
          />
        </div>

        {/* Fit indicator */}
        <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 rounded text-xs text-gray-400">
          {objectFit === 'contain' ? 'Fit' : 'Fill'}
        </div>
      </div>

      {/* Caption */}
      <div className="px-4 py-3 border-t border-green-500/20 bg-gray-900/30">
        <p className="text-gray-400 text-sm leading-relaxed">{caption}</p>
      </div>

      {/* Expandable details panel */}
      <AnimatePresence>
        {showDetails && (
          <motion.div
            className="border-t border-green-500/20 bg-gray-900/50 overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-4 space-y-4">
              {/* Panels */}
              {panels.length > 0 && (
                <div>
                  <h4 className="text-green-400 text-xs font-semibold uppercase tracking-wider mb-2">Panels</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {panels.map((panel) => (
                      <div key={panel.id} className="bg-gray-800/50 rounded-lg p-2 text-xs">
                        <span className="text-green-400 font-semibold">({panel.id})</span>
                        <span className="text-gray-400 ml-1">{panel.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key findings */}
              {keyFindings.length > 0 && (
                <div>
                  <h4 className="text-green-400 text-xs font-semibold uppercase tracking-wider mb-2">Key Findings</h4>
                  <ul className="space-y-1.5">
                    {keyFindings.map((finding, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                        <svg className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {finding}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Statistical note */}
              {statisticalNote && (
                <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-2">
                  <p className="text-yellow-400/80 text-xs">
                    <span className="font-semibold">Statistics:</span> {statisticalNote}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
