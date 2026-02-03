'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Collaborator {
  id: string;
  name: string;
  email: string;
  role: 'owner' | 'editor' | 'reviewer' | 'viewer';
  avatar?: string;
  status: 'active' | 'pending' | 'offline';
  lastSeen?: Date;
}

interface CollaborationPanelProps {
  isOpen: boolean;
  onClose: () => void;
  paperTitle: string;
}

const MOCK_COLLABORATORS: Collaborator[] = [
  {
    id: '1',
    name: 'Dr. Reena Sharma',
    email: 'reena.sharma@example.com',
    role: 'owner',
    status: 'active',
    lastSeen: new Date(),
  },
  {
    id: '2',
    name: 'Prof. Kuo-Chen Yeh',
    email: 'kcyeh@example.com',
    role: 'editor',
    status: 'active',
    lastSeen: new Date(Date.now() - 300000),
  },
  {
    id: '3',
    name: 'Dr. Sarah Chen',
    email: 'sarah.chen@example.com',
    role: 'reviewer',
    status: 'offline',
    lastSeen: new Date(Date.now() - 86400000),
  },
  {
    id: '4',
    name: 'Mike Johnson',
    email: 'mike.j@example.com',
    role: 'viewer',
    status: 'pending',
  },
];

const ROLE_CONFIG = {
  owner: { label: 'Owner', color: 'purple', permissions: 'Full access' },
  editor: { label: 'Editor', color: 'green', permissions: 'Can edit & comment' },
  reviewer: { label: 'Reviewer', color: 'blue', permissions: 'Can comment only' },
  viewer: { label: 'Viewer', color: 'gray', permissions: 'View only' },
};

interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: Date;
}

const MOCK_ACTIVITIES: Activity[] = [
  { id: '1', user: 'Dr. Reena Sharma', action: 'edited', target: 'Results section', timestamp: new Date(Date.now() - 600000) },
  { id: '2', user: 'Prof. Kuo-Chen Yeh', action: 'commented on', target: 'Figure 3', timestamp: new Date(Date.now() - 3600000) },
  { id: '3', user: 'Dr. Sarah Chen', action: 'reviewed', target: 'Discussion section', timestamp: new Date(Date.now() - 86400000) },
  { id: '4', user: 'Dr. Reena Sharma', action: 'uploaded', target: 'Supplementary data', timestamp: new Date(Date.now() - 172800000) },
];

export default function CollaborationPanel({ isOpen, onClose, paperTitle }: CollaborationPanelProps) {
  const [collaborators, setCollaborators] = useState<Collaborator[]>(MOCK_COLLABORATORS);
  const [activities] = useState<Activity[]>(MOCK_ACTIVITIES);
  const [activeTab, setActiveTab] = useState<'team' | 'activity' | 'chat'>('team');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<'editor' | 'reviewer' | 'viewer'>('viewer');
  const [chatMessage, setChatMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<{ user: string; message: string; timestamp: Date }[]>([
    { user: 'Prof. Kuo-Chen Yeh', message: 'Great progress on the revisions!', timestamp: new Date(Date.now() - 3600000) },
    { user: 'Dr. Reena Sharma', message: 'Thanks! Just finishing up the figure updates.', timestamp: new Date(Date.now() - 1800000) },
  ]);

  const handleInvite = useCallback(() => {
    if (!inviteEmail.trim()) return;
    
    const newCollaborator: Collaborator = {
      id: Date.now().toString(),
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      role: inviteRole,
      status: 'pending',
    };
    
    setCollaborators(prev => [...prev, newCollaborator]);
    setInviteEmail('');
  }, [inviteEmail, inviteRole]);

  const handleRemoveCollaborator = useCallback((id: string) => {
    setCollaborators(prev => prev.filter(c => c.id !== id));
  }, []);

  const handleSendMessage = useCallback(() => {
    if (!chatMessage.trim()) return;
    
    setChatMessages(prev => [...prev, {
      user: 'You',
      message: chatMessage,
      timestamp: new Date(),
    }]);
    setChatMessage('');
  }, [chatMessage]);

  const formatTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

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
            className="bg-gray-900 border border-green-500/30 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-green-500/20 bg-gradient-to-r from-green-500/10 to-transparent">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-green-400">Collaboration</h2>
                  <p className="text-sm text-gray-500 mt-1 truncate max-w-md">{paperTitle}</p>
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

              {/* Tabs */}
              <div className="flex items-center gap-1 mt-4">
                {(['team', 'activity', 'chat'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === tab
                        ? 'bg-green-500/20 text-green-400'
                        : 'text-gray-400 hover:bg-gray-800'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    {tab === 'team' && (
                      <span className="ml-1.5 px-1.5 py-0.5 bg-gray-700 rounded text-xs">
                        {collaborators.length}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* Team Tab */}
              {activeTab === 'team' && (
                <div className="space-y-4">
                  {/* Invite form */}
                  <div className="bg-gray-800/50 rounded-xl p-4">
                    <h3 className="text-sm font-medium text-gray-300 mb-3">Invite Collaborator</h3>
                    <div className="flex gap-2">
                      <input
                        type="email"
                        value={inviteEmail}
                        onChange={e => setInviteEmail(e.target.value)}
                        placeholder="Enter email address"
                        className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-200 focus:outline-none focus:border-green-500/50"
                      />
                      <select
                        value={inviteRole}
                        onChange={e => setInviteRole(e.target.value as typeof inviteRole)}
                        className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-300 focus:outline-none focus:border-green-500/50"
                      >
                        <option value="viewer">Viewer</option>
                        <option value="reviewer">Reviewer</option>
                        <option value="editor">Editor</option>
                      </select>
                      <button
                        onClick={handleInvite}
                        disabled={!inviteEmail.trim()}
                        className="px-4 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm font-medium hover:bg-green-500/30 disabled:opacity-50"
                      >
                        Invite
                      </button>
                    </div>
                  </div>

                  {/* Collaborators list */}
                  <div className="space-y-2">
                    {collaborators.map(collaborator => (
                      <motion.div
                        key={collaborator.id}
                        className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition-colors"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
                              ROLE_CONFIG[collaborator.role].color === 'purple' ? 'bg-purple-500/20 text-purple-400' :
                              ROLE_CONFIG[collaborator.role].color === 'green' ? 'bg-green-500/20 text-green-400' :
                              ROLE_CONFIG[collaborator.role].color === 'blue' ? 'bg-blue-500/20 text-blue-400' :
                              'bg-gray-500/20 text-gray-400'
                            }`}>
                              {collaborator.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <span className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-gray-900 ${
                              collaborator.status === 'active' ? 'bg-green-500' :
                              collaborator.status === 'pending' ? 'bg-yellow-500' :
                              'bg-gray-500'
                            }`} />
                          </div>
                          <div>
                            <p className="text-sm font-medium text-gray-200">{collaborator.name}</p>
                            <p className="text-xs text-gray-500">{collaborator.email}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            ROLE_CONFIG[collaborator.role].color === 'purple' ? 'bg-purple-500/10 text-purple-400' :
                            ROLE_CONFIG[collaborator.role].color === 'green' ? 'bg-green-500/10 text-green-400' :
                            ROLE_CONFIG[collaborator.role].color === 'blue' ? 'bg-blue-500/10 text-blue-400' :
                            'bg-gray-500/10 text-gray-400'
                          }`}>
                            {ROLE_CONFIG[collaborator.role].label}
                          </span>
                          {collaborator.role !== 'owner' && (
                            <button
                              onClick={() => handleRemoveCollaborator(collaborator.id)}
                              className="p-1.5 rounded-lg hover:bg-red-500/10 text-gray-500 hover:text-red-400 transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* Activity Tab */}
              {activeTab === 'activity' && (
                <div className="space-y-3">
                  {activities.map(activity => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-3 p-3 bg-gray-800/30 rounded-lg"
                    >
                      <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-xs font-medium text-green-400">
                        {activity.user.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-300">
                          <span className="font-medium">{activity.user}</span>
                          {' '}<span className="text-gray-500">{activity.action}</span>{' '}
                          <span className="text-green-400">{activity.target}</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{formatTimeAgo(activity.timestamp)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Chat Tab */}
              {activeTab === 'chat' && (
                <div className="flex flex-col h-[400px]">
                  <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                    {chatMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`flex ${msg.user === 'You' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[80%] rounded-xl px-4 py-2 ${
                          msg.user === 'You'
                            ? 'bg-green-500/20 text-green-100'
                            : 'bg-gray-800 text-gray-200'
                        }`}>
                          {msg.user !== 'You' && (
                            <p className="text-xs font-medium text-green-400 mb-1">{msg.user}</p>
                          )}
                          <p className="text-sm">{msg.message}</p>
                          <p className="text-xs text-gray-500 mt-1">{formatTimeAgo(msg.timestamp)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={chatMessage}
                      onChange={e => setChatMessage(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type a message..."
                      className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-green-500/50"
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!chatMessage.trim()}
                      className="p-2.5 bg-green-500/20 text-green-400 rounded-lg hover:bg-green-500/30 disabled:opacity-50"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
