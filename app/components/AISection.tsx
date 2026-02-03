'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AISectionProps {
  paperTitle: string;
  paperContext?: string;
  onClose?: () => void;
}

const QUICK_QUESTIONS = [
  "What is the main finding of this paper?",
  "Explain the methodology used",
  "What are the limitations?",
  "How can this be applied practically?",
  "Summarize in simple terms",
];

// Simulated AI responses based on paper context
const generateResponse = (question: string, paperTitle: string): string => {
  const q = question.toLowerCase();
  
  if (q.includes('main finding') || q.includes('key result')) {
    return `The main finding of "${paperTitle}" is the identification of a dominant mutation (IDT1A320V) in Arabidopsis that confers dual benefits: enhanced iron biofortification (4-7× higher Fe in seeds) and heavy metal tolerance/phytoremediation capabilities. This "Metina" phenotype (Metal tolerance + Iron accumulation) was successfully transferred to tobacco, demonstrating cross-species applicability.`;
  }
  
  if (q.includes('method') || q.includes('approach')) {
    return `The study employed forward genetics through EMS mutagenesis screening of 30,500 M2 seeds using a PIRT1:LUC reporter line. The causative mutation was identified via MutMap genetic mapping and Illumina sequencing. Key techniques included:\n\n• ICP-OES/ICP-MS for metal quantification\n• Perl staining for Fe visualization\n• CHX protein stability assays\n• Transgenic overexpression in both Arabidopsis and tobacco`;
  }
  
  if (q.includes('limitation')) {
    return `The authors acknowledge several limitations:\n\n1. Fe homeostasis regulation may differ in monocots\n2. Further investigation needed for other plant systems\n3. Long-term field studies required for practical applications\n4. Some supplementary data (S1-S6) referenced but not fully detailed`;
  }
  
  if (q.includes('appl') || q.includes('practical')) {
    return `This research offers three practical applications:\n\n1. **Iron Biofortification**: Engineering crops with higher Fe content to combat iron deficiency affecting 50% of pregnant women in developing countries\n\n2. **Green Manuring**: Using Fe-laden plants as soil amendments\n\n3. **Phytoremediation**: Cleaning heavy metal-contaminated soils using plants that accumulate Cd, Zn, and Ni`;
  }
  
  if (q.includes('simple') || q.includes('summarize') || q.includes('eli5')) {
    return `**In Simple Terms:**\n\nScientists found a special plant mutation that does two amazing things at once:\n\n🌱 **Supercharges iron absorption** - The mutant plants pack 4-7× more iron into their seeds, which could help fight iron deficiency in humans\n\n🛡️ **Tolerates toxic metals** - Instead of dying from heavy metal pollution, these plants absorb the metals and stay healthy\n\nThink of it like creating a plant that's both a super-nutritious food source AND a living vacuum cleaner for soil pollution!`;
  }
  
  return `Based on the paper "${paperTitle}", I can help explain various aspects. The IDT1A320V mutation in bHLH34 causes constitutive activation of the iron regulatory pathway, leading to enhanced iron accumulation and metal tolerance. Would you like me to elaborate on any specific aspect?`;
};

export default function AISection({ paperTitle, paperContext, onClose }: AISectionProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `👋 Hi! I'm your AI research assistant. I can help you understand this paper better. Ask me anything about:\n\n• Key findings and methodology\n• Implications and applications\n• Technical terms and concepts\n• Limitations and future directions`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback(async (questionText?: string) => {
    const text = questionText || input.trim();
    if (!text) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));

    const response = generateResponse(text, paperTitle);
    const assistantMessage: Message = {
      id: `assistant-${Date.now()}`,
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages(prev => [...prev, assistantMessage]);
  }, [input, paperTitle]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <motion.div
      className="fixed bottom-4 right-4 w-96 h-[500px] bg-gray-900/95 border border-green-500/30 rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 backdrop-blur-sm"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-green-500/20 bg-gradient-to-r from-green-500/10 to-transparent">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-green-400">AI Research Assistant</h3>
            <p className="text-xs text-gray-500">Ask anything about this paper</p>
          </div>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-gray-200 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {messages.map((message) => (
          <motion.div
            key={message.id}
            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                message.role === 'user'
                  ? 'bg-green-500/20 text-green-100 rounded-br-md'
                  : 'bg-gray-800 text-gray-200 rounded-bl-md'
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <span className="text-xs text-gray-500 mt-1 block">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </motion.div>
        ))}
        
        {/* Typing indicator */}
        {isTyping && (
          <motion.div
            className="flex justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="bg-gray-800 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 bg-green-400 rounded-full"
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 0.6,
                      repeat: Infinity,
                      delay: i * 0.15,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick questions */}
      <div className="px-4 py-2 border-t border-green-500/10 overflow-x-auto">
        <div className="flex gap-2 pb-1">
          {QUICK_QUESTIONS.map((question, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(question)}
              className="flex-shrink-0 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs rounded-full transition-colors whitespace-nowrap"
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-green-500/20 bg-gray-900/50">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question..."
            className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-2.5 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-green-500/50 transition-colors"
          />
          <motion.button
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
            className="p-2.5 bg-green-500/20 text-green-400 rounded-xl hover:bg-green-500/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
