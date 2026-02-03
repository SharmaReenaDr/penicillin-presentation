'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReviewComment {
  id: string;
  author: string;
  role: 'reviewer' | 'editor' | 'author';
  content: string;
  timestamp: Date;
  type: 'general' | 'minor' | 'major' | 'critical';
  section?: string;
  lineRef?: string;
  resolved: boolean;
  replies?: ReviewComment[];
}

interface PeerReviewPanelProps {
  isOpen: boolean;
  onClose: () => void;
  paperTitle: string;
  reviewRound?: number;
}

const MOCK_COMMENTS: ReviewComment[] = [
  {
    id: '1',
    author: 'Reviewer 1',
    role: 'reviewer',
    content: 'The statistical analysis in Figure 2 should include error bars and specify n values for all experiments.',
    timestamp: new Date(Date.now() - 86400000 * 2),
    type: 'major',
    section: 'Results',
    resolved: false,
    replies: [
      {
        id: '1-1',
        author: 'Author',
        role: 'author',
        content: 'Thank you for this comment. We have added error bars (SEM) to all panels and specified n values in the figure legend.',
        timestamp: new Date(Date.now() - 86400000),
        type: 'general',
        resolved: false,
        replies: [],
      }
    ],
  },
  {
    id: '2',
    author: 'Reviewer 2',
    role: 'reviewer',
    content: 'Please clarify the mechanism by which IDT1A320V mutation leads to increased protein stability. Is this through reduced interaction with BTS?',
    timestamp: new Date(Date.now() - 86400000 * 3),
    type: 'major',
    section: 'Discussion',
    resolved: false,
    replies: [],
  },
  {
    id: '3',
    author: 'Editor',
    role: 'editor',
    content: 'Minor formatting: Please ensure all gene names are italicized consistently throughout the manuscript.',
    timestamp: new Date(Date.now() - 86400000 * 4),
    type: 'minor',
    resolved: true,
    replies: [],
  },
  {
    id: '4',
    author: 'Reviewer 1',
    role: 'reviewer',
    content: 'The tobacco experiments nicely demonstrate cross-species applicability. Consider adding a brief discussion on potential applications to agronomically important crops.',
    timestamp: new Date(Date.now() - 86400000 * 2),
    type: 'minor',
    section: 'Discussion',
    resolved: false,
    replies: [],
  },
];

const TYPE_CONFIG = {
  general: { label: 'General', color: 'gray', bg: 'bg-gray-500/10', border: 'border-gray-500/30' },
  minor: { label: 'Minor', color: 'blue', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  major: { label: 'Major', color: 'yellow', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
  critical: { label: 'Critical', color: 'red', bg: 'bg-red-500/10', border: 'border-red-500/30' },
};

export default function PeerReviewPanel({ isOpen, onClose, paperTitle, reviewRound = 1 }: PeerReviewPanelProps) {
  const [comments, setComments] = useState<ReviewComment[]>(MOCK_COMMENTS);
  const [filter, setFilter] = useState<'all' | 'unresolved' | 'major'>('all');
  const [newComment, setNewComment] = useState('');
  const [newCommentType, setNewCommentType] = useState<'general' | 'minor' | 'major' | 'critical'>('general');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const filteredComments = comments.filter(comment => {
    if (filter === 'all') return true;
    if (filter === 'unresolved') return !comment.resolved;
    if (filter === 'major') return comment.type === 'major' || comment.type === 'critical';
    return true;
  });

  const handleAddComment = useCallback(() => {
    if (!newComment.trim()) return;
    
    const comment: ReviewComment = {
      id: Date.now().toString(),
      author: 'You',
      role: 'author',
      content: newComment,
      timestamp: new Date(),
      type: newCommentType,
      resolved: false,
      replies: [],
    };
    
    setComments(prev => [comment, ...prev]);
    setNewComment('');
  }, [newComment, newCommentType]);

  const handleAddReply = useCallback((parentId: string) => {
    if (!replyText.trim()) return;
    
    const reply: ReviewComment = {
      id: `${parentId}-${Date.now()}`,
      author: 'You',
      role: 'author',
      content: replyText,
      timestamp: new Date(),
      type: 'general',
      resolved: false,
      replies: [],
    };
    
    setComments(prev => prev.map(comment => {
      if (comment.id === parentId) {
        return { ...comment, replies: [...(comment.replies || []), reply] };
      }
      return comment;
    }));
    
    setReplyingTo(null);
    setReplyText('');
  }, [replyText]);

  const toggleResolved = useCallback((id: string) => {
    setComments(prev => prev.map(comment => 
      comment.id === id ? { ...comment, resolved: !comment.resolved } : comment
    ));
  }, []);

  const unresolvedCount = comments.filter(c => !c.resolved).length;
  const majorCount = comments.filter(c => c.type === 'major' || c.type === 'critical').length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-gray-900 border border-green-500/30 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-green-500/20 bg-gradient-to-r from-green-500/10 to-transparent">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-green-400">Peer Review</h2>
                  <p className="text-sm text-gray-500 mt-1">Round {reviewRound} • {paperTitle}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 mt-4">
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full" />
                  <span className="text-gray-400">{unresolvedCount} unresolved</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 bg-red-500 rounded-full" />
                  <span className="text-gray-400">{majorCount} major/critical</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 bg-green-500 rounded-full" />
                  <span className="text-gray-400">{comments.filter(c => c.resolved).length} resolved</span>
                </div>
              </div>

              {/* Filters */}
              <div className="flex items-center gap-2 mt-4">
                {(['all', 'unresolved', 'major'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      filter === f
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
                    }`}
                  >
                    {f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Comments list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {filteredComments.map(comment => (
                <motion.div
                  key={comment.id}
                  className={`rounded-xl border ${TYPE_CONFIG[comment.type].border} ${TYPE_CONFIG[comment.type].bg} p-4 ${
                    comment.resolved ? 'opacity-60' : ''
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: comment.resolved ? 0.6 : 1, y: 0 }}
                >
                  {/* Comment header */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                        comment.role === 'reviewer' ? 'bg-blue-500/20 text-blue-400' :
                        comment.role === 'editor' ? 'bg-purple-500/20 text-purple-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {comment.author.charAt(0)}
                      </span>
                      <div>
                        <span className="text-sm font-medium text-gray-200">{comment.author}</span>
                        <span className="text-xs text-gray-500 ml-2">
                          {comment.timestamp.toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                        TYPE_CONFIG[comment.type].bg
                      } text-${TYPE_CONFIG[comment.type].color}-400`}>
                        {TYPE_CONFIG[comment.type].label}
                      </span>
                      {comment.section && (
                        <span className="text-xs text-gray-500">§ {comment.section}</span>
                      )}
                      <button
                        onClick={() => toggleResolved(comment.id)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          comment.resolved
                            ? 'bg-green-500/20 text-green-400'
                            : 'hover:bg-gray-700 text-gray-500'
                        }`}
                        title={comment.resolved ? 'Mark as unresolved' : 'Mark as resolved'}
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Comment content */}
                  <p className="text-sm text-gray-300 mb-3">{comment.content}</p>

                  {/* Replies */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="ml-6 mt-3 space-y-3 border-l-2 border-gray-700 pl-4">
                      {comment.replies.map(reply => (
                        <div key={reply.id} className="bg-gray-800/50 rounded-lg p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-medium text-green-400">{reply.author}</span>
                            <span className="text-xs text-gray-500">{reply.timestamp.toLocaleDateString()}</span>
                          </div>
                          <p className="text-sm text-gray-400">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply form */}
                  {replyingTo === comment.id ? (
                    <div className="mt-3 flex gap-2">
                      <input
                        type="text"
                        value={replyText}
                        onChange={e => setReplyText(e.target.value)}
                        placeholder="Write a reply..."
                        className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-green-500/50"
                        autoFocus
                      />
                      <button
                        onClick={() => handleAddReply(comment.id)}
                        className="px-3 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm hover:bg-green-500/30"
                      >
                        Reply
                      </button>
                      <button
                        onClick={() => setReplyingTo(null)}
                        className="px-3 py-2 text-gray-500 text-sm hover:text-gray-300"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setReplyingTo(comment.id)}
                      className="text-xs text-green-400 hover:text-green-300 mt-2"
                    >
                      Reply
                    </button>
                  )}
                </motion.div>
              ))}

              {filteredComments.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No comments match the current filter.</p>
                </div>
              )}
            </div>

            {/* New comment form */}
            <div className="px-6 py-4 border-t border-gray-800 bg-gray-900/50">
              <div className="flex items-start gap-3">
                <div className="flex flex-col gap-2">
                  {(['general', 'minor', 'major', 'critical'] as const).map(type => (
                    <button
                      key={type}
                      onClick={() => setNewCommentType(type)}
                      className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs transition-colors ${
                        newCommentType === type
                          ? `${TYPE_CONFIG[type].bg} border ${TYPE_CONFIG[type].border}`
                          : 'bg-gray-800 text-gray-500 hover:bg-gray-700'
                      }`}
                      title={TYPE_CONFIG[type].label}
                    >
                      {type.charAt(0).toUpperCase()}
                    </button>
                  ))}
                </div>
                <div className="flex-1 flex gap-2">
                  <textarea
                    value={newComment}
                    onChange={e => setNewComment(e.target.value)}
                    placeholder="Add a comment or response..."
                    className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-green-500/50 h-20 resize-none"
                  />
                  <button
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                    className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm font-medium hover:bg-green-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed self-end"
                  >
                    Add Comment
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
