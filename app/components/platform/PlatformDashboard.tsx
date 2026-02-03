'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SubmissionWorkflow from './SubmissionWorkflow';
import PeerReviewPanel from './PeerReviewPanel';
import CollaborationPanel from './CollaborationPanel';

interface PlatformDashboardProps {
  paperTitle: string;
  paperStatus?: 'draft' | 'submitted' | 'under-review' | 'revision-requested' | 'accepted' | 'rejected';
}

export default function PlatformDashboard({ paperTitle, paperStatus = 'draft' }: PlatformDashboardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<'none' | 'submission' | 'review' | 'collaboration'>('none');

  const STATUS_CONFIG = {
    'draft': { label: 'Draft', color: 'gray', icon: '📝' },
    'submitted': { label: 'Submitted', color: 'blue', icon: '📤' },
    'under-review': { label: 'Under Review', color: 'yellow', icon: '🔍' },
    'revision-requested': { label: 'Revision Requested', color: 'orange', icon: '✏️' },
    'accepted': { label: 'Accepted', color: 'green', icon: '✅' },
    'rejected': { label: 'Rejected', color: 'red', icon: '❌' },
  };

  const menuItems = [
    {
      id: 'submission',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      label: 'Submit Paper',
      description: 'Start submission workflow',
    },
    {
      id: 'review',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      label: 'Peer Review',
      description: 'View & respond to reviews',
      badge: '3 pending',
    },
    {
      id: 'collaboration',
      icon: (
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      label: 'Collaborate',
      description: 'Team & activity',
      badge: '4 members',
    },
  ];

  return (
    <>
      {/* Floating menu button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed top-4 right-4 z-40 p-3 rounded-full shadow-lg transition-colors ${
          isOpen
            ? 'bg-green-500/30 text-green-400 border border-green-500/50'
            : 'bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700'
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        title="Paper Management"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </motion.button>

      {/* Menu dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed top-16 right-4 w-80 bg-gray-900/95 border border-green-500/30 rounded-xl shadow-2xl z-40 backdrop-blur-sm overflow-hidden"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
          >
            {/* Header with status */}
            <div className="px-4 py-3 border-b border-green-500/20 bg-gradient-to-r from-green-500/10 to-transparent">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-green-400">Paper Management</h3>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                  STATUS_CONFIG[paperStatus].color === 'gray' ? 'bg-gray-500/20 text-gray-400' :
                  STATUS_CONFIG[paperStatus].color === 'blue' ? 'bg-blue-500/20 text-blue-400' :
                  STATUS_CONFIG[paperStatus].color === 'yellow' ? 'bg-yellow-500/20 text-yellow-400' :
                  STATUS_CONFIG[paperStatus].color === 'orange' ? 'bg-orange-500/20 text-orange-400' :
                  STATUS_CONFIG[paperStatus].color === 'green' ? 'bg-green-500/20 text-green-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {STATUS_CONFIG[paperStatus].icon} {STATUS_CONFIG[paperStatus].label}
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1 truncate">{paperTitle}</p>
            </div>

            {/* Menu items */}
            <div className="p-2">
              {menuItems.map(item => (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    setActivePanel(item.id as typeof activePanel);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800/50 transition-colors text-left group"
                  whileHover={{ x: 4 }}
                >
                  <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center text-green-400 group-hover:bg-green-500/20 transition-colors">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-200">{item.label}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 bg-green-500/20 text-green-400 text-xs rounded">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{item.description}</p>
                  </div>
                  <svg className="w-4 h-4 text-gray-600 group-hover:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              ))}
            </div>

            {/* Quick stats */}
            <div className="px-4 py-3 border-t border-gray-800 bg-gray-900/50">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-lg font-semibold text-green-400">6</p>
                  <p className="text-xs text-gray-500">Figures</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-blue-400">12</p>
                  <p className="text-xs text-gray-500">Citations</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-purple-400">4</p>
                  <p className="text-xs text-gray-500">Authors</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Panels */}
      <SubmissionWorkflow
        isOpen={activePanel === 'submission'}
        onClose={() => setActivePanel('none')}
        currentPaper={{
          title: paperTitle,
          authors: ['Reena Sharma', 'Kuo-Chen Yeh'],
        }}
      />

      <PeerReviewPanel
        isOpen={activePanel === 'review'}
        onClose={() => setActivePanel('none')}
        paperTitle={paperTitle}
        reviewRound={1}
      />

      <CollaborationPanel
        isOpen={activePanel === 'collaboration'}
        onClose={() => setActivePanel('none')}
        paperTitle={paperTitle}
      />
    </>
  );
}
