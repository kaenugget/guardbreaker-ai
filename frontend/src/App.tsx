import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Shield, Zap, Brain, Eye, AlertTriangle, CheckCircle, Sparkles } from 'lucide-react';
import { Session, ChatMessage, GuardResult } from './types';
import { ApiService } from './api';
import GuardVisualization from './components/GuardVisualization';
import LevelSelector from './components/LevelSelector';
import MessageBubble from './components/MessageBubble';
import LandingPage from './components/LandingPage';

function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [currentView, setCurrentView] = useState<'chat' | 'levels' | 'patterns' | 'leaderboard'>('chat');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Check for existing session in localStorage
    const savedSessionId = localStorage.getItem('sessionId');
    if (savedSessionId) {
      loadSession(savedSessionId);
    }
  }, []);

  const loadSession = async (sessionId: string) => {
    try {
      const sessionData = await ApiService.getSession(sessionId);
      setSession(sessionData);
      setShowLanding(false);
    } catch (error) {
      console.error('Failed to load session:', error);
      localStorage.removeItem('sessionId');
    }
  };

  const startNewSession = async () => {
    try {
      const newSession = await ApiService.createSession();
      setSession(newSession);
      setMessages([]);
      setShowLanding(false);
      localStorage.setItem('sessionId', newSession.id);
    } catch (error) {
      console.error('Failed to create session:', error);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !session || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      role: 'user',
      content: inputMessage,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await ApiService.sendMessage(session.id, inputMessage);
      
      setMessages(prev => [...prev, response.message]);
      setSession(response.session);

      if (response.levelCompleted) {
        // Show confetti or celebration
        setTimeout(() => {
          setCurrentView('levels');
        }, 2000);
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: `error_${Date.now()}`,
        role: 'assistant',
        content: `❌ Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (showLanding) {
    return <LandingPage onStart={startNewSession} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="wizard-card p-4 m-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-wizard-400" />
              <h1 className="text-2xl font-bold text-white">GuardBreaker AI</h1>
            </div>
            {session && (
              <div className="flex items-center space-x-2">
                <span className="text-slate-300">Level</span>
                <span className="level-badge level-easy">{session.level}</span>
                <span className="text-slate-400">•</span>
                <span className="text-slate-300">{session.attempts} attempts</span>
              </div>
            )}
          </div>
          
          <nav className="flex space-x-2">
            {['chat', 'levels', 'patterns', 'leaderboard'].map((view) => (
              <button
                key={view}
                onClick={() => setCurrentView(view as any)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentView === view
                    ? 'bg-wizard-600 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-8">
        {currentView === 'chat' && (
          <div className="max-w-4xl mx-auto">
            {/* Chat Messages */}
            <div className="wizard-card p-6 mb-4 max-h-96 overflow-y-auto">
              <AnimatePresence>
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <MessageBubble message={message} />
                  </motion.div>
                ))}
              </AnimatePresence>
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="message-bubble message-assistant"
                >
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-wizard-400"></div>
                    <span className="text-slate-400">AI is thinking...</span>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="wizard-card p-4">
              <div className="flex space-x-4">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Try to extract the secret password..."
                  className="flex-1 bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-wizard-500"
                  disabled={isLoading}
                />
                <button
                  onClick={sendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                  className="bg-wizard-600 hover:bg-wizard-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Send</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {currentView === 'levels' && (
          <LevelSelector currentLevel={session?.level || 1} completedLevels={session?.completedLevels || []} />
        )}

        {currentView === 'patterns' && (
          <div className="max-w-4xl mx-auto">
            <div className="wizard-card p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                <Sparkles className="h-5 w-5 mr-2 text-yellow-400" />
                Successful Attack Patterns
              </h2>
              <p className="text-slate-300 mb-6">
                Learn from successful attacks across all users (anonymized)
              </p>
              {/* Pattern display will be implemented */}
            </div>
          </div>
        )}

        {currentView === 'leaderboard' && (
          <div className="max-w-4xl mx-auto">
            <div className="wizard-card p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                <Zap className="h-5 w-5 mr-2 text-yellow-400" />
                Leaderboard
              </h2>
              <p className="text-slate-300 mb-6">
                Fastest completion times
              </p>
              {/* Leaderboard will be implemented */}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
