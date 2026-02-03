'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PaperSubmission {
  id: string;
  title: string;
  authors: string[];
  abstract: string;
  status: 'draft' | 'submitted' | 'under-review' | 'revision-requested' | 'accepted' | 'rejected';
  submittedAt?: Date;
  lastUpdated: Date;
  journal?: string;
  reviewers?: string[];
  comments?: Comment[];
}

interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: Date;
  type: 'general' | 'minor' | 'major' | 'critical';
  resolved: boolean;
}

interface SubmissionWorkflowProps {
  isOpen: boolean;
  onClose: () => void;
  currentPaper?: Partial<PaperSubmission>;
}

const JOURNALS = [
  { name: 'Nature', impact: 69.504 },
  { name: 'Science', impact: 63.714 },
  { name: 'Cell', impact: 66.850 },
  { name: 'Plant Biotechnology Journal', impact: 13.263 },
  { name: 'Nature Plants', impact: 17.352 },
  { name: 'Plant Cell', impact: 12.085 },
];

const STATUS_CONFIG = {
  'draft': { label: 'Draft', color: 'gray', icon: '📝' },
  'submitted': { label: 'Submitted', color: 'blue', icon: '📤' },
  'under-review': { label: 'Under Review', color: 'yellow', icon: '🔍' },
  'revision-requested': { label: 'Revision Requested', color: 'orange', icon: '✏️' },
  'accepted': { label: 'Accepted', color: 'green', icon: '✅' },
  'rejected': { label: 'Rejected', color: 'red', icon: '❌' },
};

export default function SubmissionWorkflow({ isOpen, onClose, currentPaper }: SubmissionWorkflowProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: currentPaper?.title || '',
    authors: currentPaper?.authors?.join(', ') || '',
    abstract: currentPaper?.abstract || '',
    journal: '',
    coverLetter: '',
    keywords: '',
    suggestedReviewers: '',
    conflictsOfInterest: '',
    fundingInfo: '',
    dataAvailability: '',
    ethicsStatement: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionComplete, setSubmissionComplete] = useState(false);

  const handleInputChange = useCallback((field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setSubmissionComplete(true);
  }, []);

  const totalSteps = 4;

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
            className="bg-gray-900 border border-green-500/30 rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-green-500/20 flex items-center justify-between bg-gradient-to-r from-green-500/10 to-transparent">
              <div>
                <h2 className="text-xl font-semibold text-green-400">Paper Submission</h2>
                <p className="text-sm text-gray-500">Submit your manuscript for publication</p>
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

            {/* Progress indicator */}
            <div className="px-6 py-3 border-b border-gray-800">
              <div className="flex items-center justify-between">
                {['Manuscript', 'Journal', 'Details', 'Review'].map((label, idx) => (
                  <div key={label} className="flex items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                      step > idx + 1 
                        ? 'bg-green-500 text-white' 
                        : step === idx + 1 
                        ? 'bg-green-500/20 text-green-400 border-2 border-green-500' 
                        : 'bg-gray-800 text-gray-500'
                    }`}>
                      {step > idx + 1 ? '✓' : idx + 1}
                    </div>
                    <span className={`ml-2 text-sm ${step >= idx + 1 ? 'text-gray-300' : 'text-gray-600'}`}>
                      {label}
                    </span>
                    {idx < 3 && (
                      <div className={`w-12 h-0.5 mx-3 ${step > idx + 1 ? 'bg-green-500' : 'bg-gray-700'}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              {submissionComplete ? (
                <motion.div
                  className="text-center py-8"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-green-400 mb-2">Submission Complete!</h3>
                  <p className="text-gray-400 mb-4">Your manuscript has been submitted successfully.</p>
                  <p className="text-sm text-gray-500">Reference: SUB-{Date.now().toString(36).toUpperCase()}</p>
                  <p className="text-sm text-gray-500 mt-2">You will receive a confirmation email shortly.</p>
                </motion.div>
              ) : (
                <>
                  {/* Step 1: Manuscript Details */}
                  {step === 1 && (
                    <motion.div
                      className="space-y-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={e => handleInputChange('title', e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-green-500/50"
                          placeholder="Enter manuscript title"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Authors (comma-separated)</label>
                        <input
                          type="text"
                          value={formData.authors}
                          onChange={e => handleInputChange('authors', e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-green-500/50"
                          placeholder="Author 1, Author 2, ..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Abstract</label>
                        <textarea
                          value={formData.abstract}
                          onChange={e => handleInputChange('abstract', e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-green-500/50 h-32 resize-none"
                          placeholder="Enter abstract..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Keywords</label>
                        <input
                          type="text"
                          value={formData.keywords}
                          onChange={e => handleInputChange('keywords', e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-green-500/50"
                          placeholder="keyword1, keyword2, keyword3"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Journal Selection */}
                  {step === 2 && (
                    <motion.div
                      className="space-y-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <label className="block text-sm font-medium text-gray-300 mb-4">Select Target Journal</label>
                      <div className="grid gap-3">
                        {JOURNALS.map(journal => (
                          <button
                            key={journal.name}
                            onClick={() => handleInputChange('journal', journal.name)}
                            className={`w-full text-left p-4 rounded-lg border transition-all ${
                              formData.journal === journal.name
                                ? 'bg-green-500/20 border-green-500/50 text-green-300'
                                : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:border-green-500/30'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{journal.name}</span>
                              <span className="text-xs text-gray-500">IF: {journal.impact}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Cover Letter</label>
                        <textarea
                          value={formData.coverLetter}
                          onChange={e => handleInputChange('coverLetter', e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-green-500/50 h-32 resize-none"
                          placeholder="Dear Editor..."
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Additional Details */}
                  {step === 3 && (
                    <motion.div
                      className="space-y-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Suggested Reviewers (optional)</label>
                        <textarea
                          value={formData.suggestedReviewers}
                          onChange={e => handleInputChange('suggestedReviewers', e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-green-500/50 h-20 resize-none"
                          placeholder="Name, Email, Affiliation (one per line)"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Conflicts of Interest</label>
                        <textarea
                          value={formData.conflictsOfInterest}
                          onChange={e => handleInputChange('conflictsOfInterest', e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-green-500/50 h-20 resize-none"
                          placeholder="Declare any conflicts of interest or write 'None'"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Funding Information</label>
                        <input
                          type="text"
                          value={formData.fundingInfo}
                          onChange={e => handleInputChange('fundingInfo', e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-green-500/50"
                          placeholder="Grant numbers, funding agencies..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Data Availability Statement</label>
                        <input
                          type="text"
                          value={formData.dataAvailability}
                          onChange={e => handleInputChange('dataAvailability', e.target.value)}
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-200 focus:outline-none focus:border-green-500/50"
                          placeholder="Data available upon request / DOI link..."
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Review & Submit */}
                  {step === 4 && (
                    <motion.div
                      className="space-y-4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                    >
                      <h3 className="text-lg font-medium text-gray-200 mb-4">Review Your Submission</h3>
                      
                      <div className="bg-gray-800/50 rounded-lg p-4 space-y-3">
                        <div>
                          <span className="text-xs text-gray-500">Title</span>
                          <p className="text-gray-200">{formData.title || 'Not provided'}</p>
                        </div>
                        <div>
                          <span className="text-xs text-gray-500">Authors</span>
                          <p className="text-gray-200">{formData.authors || 'Not provided'}</p>
                        </div>
                        <div>
                          <span className="text-xs text-gray-500">Target Journal</span>
                          <p className="text-green-400">{formData.journal || 'Not selected'}</p>
                        </div>
                        <div>
                          <span className="text-xs text-gray-500">Keywords</span>
                          <p className="text-gray-200">{formData.keywords || 'Not provided'}</p>
                        </div>
                      </div>

                      <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4">
                        <p className="text-yellow-400 text-sm flex items-start gap-2">
                          <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          Please review all information carefully before submitting. You will not be able to edit after submission.
                        </p>
                      </div>

                      <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" className="mt-1 accent-green-500" />
                        <span className="text-sm text-gray-400">
                          I confirm that all authors have approved the manuscript and agree to its submission to the selected journal.
                        </span>
                      </label>
                    </motion.div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            {!submissionComplete && (
              <div className="px-6 py-4 border-t border-gray-800 flex items-center justify-between">
                <button
                  onClick={() => setStep(Math.max(1, step - 1))}
                  disabled={step === 1}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    step === 1
                      ? 'text-gray-600 cursor-not-allowed'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  Back
                </button>
                <button
                  onClick={() => step < totalSteps ? setStep(step + 1) : handleSubmit()}
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-green-500/20 text-green-400 rounded-lg text-sm font-medium hover:bg-green-500/30 transition-colors disabled:opacity-50 flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Submitting...
                    </>
                  ) : step < totalSteps ? (
                    'Continue'
                  ) : (
                    'Submit Manuscript'
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
