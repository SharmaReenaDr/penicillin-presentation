'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Highlight {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  note: string;
  author: string;
  timestamp: Date;
}

interface FigmaHighlightsProps {
  children: React.ReactNode;
  highlights?: Highlight[];
  onAddHighlight?: (highlight: Omit<Highlight, 'id' | 'timestamp' | 'note'> & { note?: string }) => void;
  editable?: boolean;
}

const HIGHLIGHT_COLORS = [
  { name: 'Green', value: 'rgba(34, 197, 94, 0.3)', border: '#22c55e' },
  { name: 'Yellow', value: 'rgba(250, 204, 21, 0.3)', border: '#facc15' },
  { name: 'Blue', value: 'rgba(59, 130, 246, 0.3)', border: '#3b82f6' },
  { name: 'Purple', value: 'rgba(168, 85, 247, 0.3)', border: '#a855f7' },
  { name: 'Red', value: 'rgba(239, 68, 68, 0.3)', border: '#ef4444' },
];

export default function FigmaHighlights({
  children,
  highlights: initialHighlights = [],
  onAddHighlight,
  editable = true,
}: FigmaHighlightsProps) {
  const [highlights, setHighlights] = useState<Highlight[]>(initialHighlights);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawStart, setDrawStart] = useState<{ x: number; y: number } | null>(null);
  const [currentDraw, setCurrentDraw] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [selectedColor, setSelectedColor] = useState(HIGHLIGHT_COLORS[0]);
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null);
  const [showToolbar, setShowToolbar] = useState(false);
  const [noteInput, setNoteInput] = useState('');
  const [pendingHighlight, setPendingHighlight] = useState<Omit<Highlight, 'id' | 'timestamp' | 'note'> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!editable || !showToolbar) return;
    
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setIsDrawing(true);
    setDrawStart({ x, y });
    setCurrentDraw({ x, y, width: 0, height: 0 });
  }, [editable, showToolbar]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDrawing || !drawStart || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const currentX = ((e.clientX - rect.left) / rect.width) * 100;
    const currentY = ((e.clientY - rect.top) / rect.height) * 100;
    
    setCurrentDraw({
      x: Math.min(drawStart.x, currentX),
      y: Math.min(drawStart.y, currentY),
      width: Math.abs(currentX - drawStart.x),
      height: Math.abs(currentY - drawStart.y),
    });
  }, [isDrawing, drawStart]);

  const handleMouseUp = useCallback(() => {
    if (!isDrawing || !currentDraw) {
      setIsDrawing(false);
      return;
    }
    
    if (currentDraw.width > 2 && currentDraw.height > 2) {
      setPendingHighlight({
        x: currentDraw.x,
        y: currentDraw.y,
        width: currentDraw.width,
        height: currentDraw.height,
        color: selectedColor.value,
        author: 'User',
      });
    }
    
    setIsDrawing(false);
    setDrawStart(null);
    setCurrentDraw(null);
  }, [isDrawing, currentDraw, selectedColor]);

  const confirmHighlight = useCallback(() => {
    if (!pendingHighlight) return;
    
    const newHighlight: Highlight = {
      ...pendingHighlight,
      id: `highlight-${Date.now()}`,
      note: noteInput,
      timestamp: new Date(),
    };
    
    setHighlights(prev => [...prev, newHighlight]);
    onAddHighlight?.(pendingHighlight);
    setPendingHighlight(null);
    setNoteInput('');
  }, [pendingHighlight, noteInput, onAddHighlight]);

  const deleteHighlight = useCallback((id: string) => {
    setHighlights(prev => prev.filter(h => h.id !== id));
    setActiveHighlight(null);
  }, []);

  return (
    <div className="relative">
      {/* Toolbar */}
      {editable && (
        <motion.div 
          className="absolute -top-12 left-0 right-0 flex items-center justify-center gap-2 z-20"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <button
            onClick={() => setShowToolbar(!showToolbar)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-2 ${
              showToolbar 
                ? 'bg-green-500/20 text-green-400 border border-green-500/40' 
                : 'bg-gray-800/80 text-gray-400 border border-gray-700 hover:border-green-500/40'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            {showToolbar ? 'Exit Highlight Mode' : 'Add Highlights'}
          </button>
          
          {showToolbar && (
            <motion.div 
              className="flex items-center gap-1 bg-gray-800/90 rounded-lg p-1 border border-gray-700"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {HIGHLIGHT_COLORS.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color)}
                  className={`w-6 h-6 rounded-md transition-all ${
                    selectedColor.name === color.name ? 'ring-2 ring-white ring-offset-1 ring-offset-gray-800 scale-110' : ''
                  }`}
                  style={{ backgroundColor: color.border }}
                  title={color.name}
                />
              ))}
            </motion.div>
          )}
        </motion.div>
      )}

      {/* Main content with highlight overlay */}
      <div
        ref={containerRef}
        className={`relative ${showToolbar ? 'cursor-crosshair' : ''}`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          if (isDrawing) {
            setIsDrawing(false);
            setDrawStart(null);
            setCurrentDraw(null);
          }
        }}
      >
        {children}
        
        {/* Existing highlights */}
        <AnimatePresence>
          {highlights.map((highlight) => (
            <motion.div
              key={highlight.id}
              className="absolute cursor-pointer group"
              style={{
                left: `${highlight.x}%`,
                top: `${highlight.y}%`,
                width: `${highlight.width}%`,
                height: `${highlight.height}%`,
                backgroundColor: highlight.color,
                border: `2px solid ${HIGHLIGHT_COLORS.find(c => c.value === highlight.color)?.border || '#22c55e'}`,
                borderRadius: '4px',
              }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setActiveHighlight(activeHighlight === highlight.id ? null : highlight.id)}
              whileHover={{ boxShadow: '0 0 20px rgba(34, 197, 94, 0.3)' }}
            >
              {/* Highlight tooltip */}
              <AnimatePresence>
                {activeHighlight === highlight.id && (
                  <motion.div
                    className="absolute left-full top-0 ml-2 w-64 bg-gray-900/95 border border-green-500/30 rounded-lg p-3 z-30 shadow-xl"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-400">{highlight.author}</span>
                      <button
                        onClick={() => deleteHighlight(highlight.id)}
                        className="text-red-400 hover:text-red-300 text-xs"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="text-sm text-gray-200">{highlight.note || 'No note added'}</p>
                    <span className="text-xs text-gray-500 mt-2 block">
                      {highlight.timestamp.toLocaleString()}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Drawing preview */}
        {currentDraw && currentDraw.width > 0 && currentDraw.height > 0 && (
          <div
            className="absolute pointer-events-none"
            style={{
              left: `${currentDraw.x}%`,
              top: `${currentDraw.y}%`,
              width: `${currentDraw.width}%`,
              height: `${currentDraw.height}%`,
              backgroundColor: selectedColor.value,
              border: `2px dashed ${selectedColor.border}`,
              borderRadius: '4px',
            }}
          />
        )}
      </div>

      {/* Note input modal */}
      <AnimatePresence>
        {pendingHighlight && (
          <motion.div
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPendingHighlight(null)}
          >
            <motion.div
              className="bg-gray-900 border border-green-500/30 rounded-xl p-6 w-96 shadow-2xl"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-semibold text-green-400 mb-4">Add Note to Highlight</h3>
              <textarea
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Add a note about this highlight..."
                className="w-full h-24 bg-gray-800 border border-gray-700 rounded-lg p-3 text-gray-200 text-sm resize-none focus:outline-none focus:border-green-500/50"
                autoFocus
              />
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={() => setPendingHighlight(null)}
                  className="px-4 py-2 text-sm text-gray-400 hover:text-gray-200"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmHighlight}
                  className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm font-medium hover:bg-green-500/30 transition-colors"
                >
                  Add Highlight
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
