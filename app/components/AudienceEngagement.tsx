'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  section: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface AudienceEngagementProps {
  questions?: Question[];
  currentSection?: string;
  onComplete?: (score: number, total: number) => void;
}

// Default questions based on the paper
const DEFAULT_QUESTIONS: Question[] = [
  {
    id: 'q1',
    question: 'What percentage of pregnant women in developing countries are affected by iron deficiency?',
    options: ['25%', '35%', 'Over 50%', '75%'],
    correctAnswer: 2,
    explanation: 'According to the paper, iron deficiency is the most prevalent micronutrient deficiency in the world, affecting over 50% of pregnant women in developing countries.',
    section: 'problem',
    difficulty: 'easy',
  },
  {
    id: 'q2',
    question: 'What does "Metina" phenotype refer to?',
    options: [
      'Metal toxicity',
      'Iron deficiency tolerance',
      'Metal tolerance AND iron accumulation',
      'Increased root growth',
    ],
    correctAnswer: 2,
    explanation: 'Metina = Metal tolerance + Iron accumulation. This phenotype describes plants that can both tolerate heavy metals AND accumulate higher iron.',
    section: 'discovery',
    difficulty: 'medium',
  },
  {
    id: 'q3',
    question: 'How many times higher Fe does the idt1 mutant accumulate compared to wild type?',
    options: ['2-3 times', '4-7 times', '8-10 times', '10-15 times'],
    correctAnswer: 1,
    explanation: 'The idt1 mutant accumulates 4-7 times higher amounts of Fe than wild type in roots, shoots, and seeds.',
    section: 'results',
    difficulty: 'easy',
  },
  {
    id: 'q4',
    question: 'Which mutation causes the constitutive activation of Fe regulatory pathway?',
    options: ['IDT1A320F', 'IDT1A320V', 'IDT1V320A', 'bHLH34Δ'],
    correctAnswer: 1,
    explanation: 'The IDT1A320V mutation (alanine to valine substitution at position 320) in bHLH34 causes constitutive activation of the Fe regulatory pathway.',
    section: 'approach',
    difficulty: 'medium',
  },
  {
    id: 'q5',
    question: 'Which plant species was used to demonstrate cross-species applicability?',
    options: ['Rice (Oryza sativa)', 'Tobacco (Nicotiana tabacum)', 'Wheat (Triticum)', 'Maize (Zea mays)'],
    correctAnswer: 1,
    explanation: 'The researchers demonstrated that the IDT1A320V mutation works in both Arabidopsis and tobacco (Nicotiana tabacum), suggesting cross-species applicability.',
    section: 'results',
    difficulty: 'medium',
  },
  {
    id: 'q6',
    question: 'What are the three practical applications of this research?',
    options: [
      'Herbicide resistance, drought tolerance, pest resistance',
      'Iron biofortification, green manuring, phytoremediation',
      'Faster growth, higher yield, disease resistance',
      'Salt tolerance, cold resistance, UV protection',
    ],
    correctAnswer: 1,
    explanation: 'The research offers a 3-in-1 solution: Fe-biofortification to combat iron deficiency, green manuring with Fe-laden plants, and phytoremediation of heavy metal contaminated soils.',
    section: 'impact',
    difficulty: 'hard',
  },
];

export default function AudienceEngagement({
  questions = DEFAULT_QUESTIONS,
  currentSection,
  onComplete,
}: AudienceEngagementProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [answers, setAnswers] = useState<{ questionId: string; correct: boolean }[]>([]);

  // Filter questions by current section if specified
  const filteredQuestions = currentSection
    ? questions.filter(q => q.section === currentSection)
    : questions;

  const currentQuestion = filteredQuestions[currentQuestionIndex];

  const handleAnswer = useCallback((answerIndex: number) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(answerIndex);
    setHasAnswered(true);
    
    const isCorrect = answerIndex === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    setAnswers(prev => [...prev, { questionId: currentQuestion.id, correct: isCorrect }]);
  }, [hasAnswered, currentQuestion]);

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < filteredQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setHasAnswered(false);
    } else {
      setShowResults(true);
      onComplete?.(score + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0), filteredQuestions.length);
    }
  }, [currentQuestionIndex, filteredQuestions.length, score, selectedAnswer, currentQuestion, onComplete]);

  const resetQuiz = useCallback(() => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setScore(0);
    setShowResults(false);
    setAnswers([]);
  }, []);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400 bg-green-400/10';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10';
      case 'hard': return 'text-red-400 bg-red-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-24 z-40 p-3 bg-purple-500/20 border border-purple-500/40 text-purple-400 rounded-full shadow-lg hover:bg-purple-500/30 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title="Knowledge Check"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </motion.button>

      {/* Quiz panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-20 right-4 w-96 bg-gray-900/95 border border-purple-500/30 rounded-2xl shadow-2xl z-50 backdrop-blur-sm overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-transparent flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <h3 className="text-sm font-semibold text-purple-400">Knowledge Check</h3>
              </div>
              <div className="flex items-center gap-2">
                {!showResults && (
                  <span className="text-xs text-gray-500">
                    {currentQuestionIndex + 1} / {filteredQuestions.length}
                  </span>
                )}
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded hover:bg-gray-800 text-gray-400"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              {!showResults && currentQuestion ? (
                <div className="space-y-4">
                  {/* Difficulty badge */}
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${getDifficultyColor(currentQuestion.difficulty)}`}>
                      {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
                    </span>
                    <span className="text-xs text-gray-500">
                      Score: {score} / {currentQuestionIndex + (hasAnswered ? 1 : 0)}
                    </span>
                  </div>

                  {/* Question */}
                  <p className="text-sm text-gray-200 font-medium">{currentQuestion.question}</p>

                  {/* Options */}
                  <div className="space-y-2">
                    {currentQuestion.options.map((option, idx) => {
                      const isSelected = selectedAnswer === idx;
                      const isCorrect = idx === currentQuestion.correctAnswer;
                      const showCorrect = hasAnswered && isCorrect;
                      const showWrong = hasAnswered && isSelected && !isCorrect;

                      return (
                        <motion.button
                          key={idx}
                          onClick={() => handleAnswer(idx)}
                          disabled={hasAnswered}
                          className={`w-full text-left p-3 rounded-lg border transition-all ${
                            showCorrect
                              ? 'bg-green-500/20 border-green-500/40 text-green-300'
                              : showWrong
                              ? 'bg-red-500/20 border-red-500/40 text-red-300'
                              : isSelected
                              ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                              : 'bg-gray-800/50 border-gray-700 text-gray-300 hover:border-purple-500/40'
                          } ${hasAnswered ? 'cursor-default' : 'cursor-pointer'}`}
                          whileHover={!hasAnswered ? { scale: 1.02 } : {}}
                          whileTap={!hasAnswered ? { scale: 0.98 } : {}}
                        >
                          <div className="flex items-center gap-3">
                            <span className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-medium ${
                              showCorrect
                                ? 'bg-green-500/30'
                                : showWrong
                                ? 'bg-red-500/30'
                                : isSelected
                                ? 'bg-purple-500/30'
                                : 'bg-gray-700'
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span className="text-sm">{option}</span>
                            {showCorrect && (
                              <svg className="w-5 h-5 text-green-400 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                            {showWrong && (
                              <svg className="w-5 h-5 text-red-400 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Explanation */}
                  <AnimatePresence>
                    {hasAnswered && (
                      <motion.div
                        className="bg-gray-800/50 rounded-lg p-3"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                      >
                        <p className="text-xs text-gray-400">
                          <span className="text-purple-400 font-medium">Explanation: </span>
                          {currentQuestion.explanation}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Next button */}
                  {hasAnswered && (
                    <motion.button
                      onClick={handleNext}
                      className="w-full py-2.5 bg-purple-500/20 text-purple-400 rounded-lg font-medium hover:bg-purple-500/30 transition-colors"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {currentQuestionIndex < filteredQuestions.length - 1 ? 'Next Question' : 'See Results'}
                    </motion.button>
                  )}
                </div>
              ) : showResults ? (
                <div className="space-y-4 text-center py-4">
                  <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${
                    score / filteredQuestions.length >= 0.7
                      ? 'bg-green-500/20'
                      : score / filteredQuestions.length >= 0.4
                      ? 'bg-yellow-500/20'
                      : 'bg-red-500/20'
                  }`}>
                    <span className={`text-3xl font-bold ${
                      score / filteredQuestions.length >= 0.7
                        ? 'text-green-400'
                        : score / filteredQuestions.length >= 0.4
                        ? 'text-yellow-400'
                        : 'text-red-400'
                    }`}>
                      {Math.round((score / filteredQuestions.length) * 100)}%
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-200">
                      {score / filteredQuestions.length >= 0.7
                        ? '🎉 Excellent!'
                        : score / filteredQuestions.length >= 0.4
                        ? '👍 Good effort!'
                        : '📚 Keep learning!'}
                    </h4>
                    <p className="text-sm text-gray-400 mt-1">
                      You got {score} out of {filteredQuestions.length} questions correct
                    </p>
                  </div>
                  <button
                    onClick={resetQuiz}
                    className="w-full py-2.5 bg-purple-500/20 text-purple-400 rounded-lg font-medium hover:bg-purple-500/30 transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <p className="text-sm text-gray-400 text-center py-4">
                  No questions available for this section.
                </p>
              )}
            </div>

            {/* Progress bar */}
            {!showResults && (
              <div className="h-1 bg-gray-800">
                <motion.div
                  className="h-full bg-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestionIndex + (hasAnswered ? 1 : 0)) / filteredQuestions.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
