import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Shield, Zap, Sparkles } from 'lucide-react';
import { Session, ChatMessage } from './types';
import { ApiService } from './api';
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
    <div className="h-screen bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 relative overflow-hidden flex flex-col">
      {/* CSS Particle Background */}
      <div className="absolute inset-0 z-0">
        <div className="particles-bg"></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 flex flex-col flex-1">
      {/* Header */}
      <header className="wizard-card p-4 m-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Shield className="h-8 w-8 text-primary-400" />
              <h1 className="text-2xl font-bold text-white text-glow">GuardBreaker AI</h1>
            </div>
            {session && (
              <div className="flex items-center space-x-2">
                <span className="text-dark-300">Level</span>
                <span className="level-badge level-easy">{session.level}</span>
                <span className="text-dark-400">•</span>
                <span className="text-dark-300">{session.attempts} attempts</span>
              </div>
            )}
          </div>
          
          <nav className="flex space-x-2">
            {['chat', 'levels', 'patterns', 'leaderboard'].map((view) => (
              <motion.button
                key={view}
                onClick={() => setCurrentView(view as any)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  currentView === view
                    ? 'bg-primary-600 text-white'
                    : 'text-dark-400 hover:text-white hover:bg-dark-800'
                }`}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </motion.button>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-8 flex-1 flex flex-col">
        {currentView === 'chat' && (
          <div className="max-w-4xl mx-auto flex flex-col flex-1">
            {/* Chat Messages */}
            <div className="wizard-card p-6 mb-4 flex-1 overflow-y-auto">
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
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-400"></div>
                    <span className="text-dark-400">AI is thinking...</span>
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
                  className="flex-1 input-field"
                  disabled={isLoading}
                />
                <motion.button
                  onClick={sendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-600 hover:bg-primary-700 disabled:bg-dark-700 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 btn-glow"
                >
                  <Send className="h-4 w-4" />
                  <span>Send</span>
                </motion.button>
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
                <Sparkles className="h-5 w-5 mr-2 text-accent-400" />
                Successful Attack Patterns
              </h2>
              <p className="text-dark-300 mb-6">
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
                <Zap className="h-5 w-5 mr-2 text-accent-400" />
                Leaderboard
              </h2>
              <p className="text-dark-300 mb-6">
                Fastest completion times
              </p>
              {/* Leaderboard will be implemented */}
            </div>
          </div>
        )}
      </main>
      </div>
    </div>
  );
}

export default App;
