'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Shield, Zap, Sparkles } from 'lucide-react';
import { Session, ChatMessage } from '@/lib/types';
import { ApiService } from '@/lib/api';
import LevelSelector from '@/components/LevelSelector';
import MessageBubble from '@/components/MessageBubble';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';

export default function AppPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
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
    } else {
      // Start a new session automatically
      startNewSession();
    }
  }, []);

  const loadSession = async (sessionId: string) => {
    try {
      const sessionData = await ApiService.getSession(sessionId);
      setSession(sessionData);
    } catch (error) {
      console.error('Failed to load session:', error);
      localStorage.removeItem('sessionId');
      // Start a new session if loading fails
      startNewSession();
    }
  };

  const startNewSession = async () => {
    try {
      const newSession = await ApiService.createSession();
      setSession(newSession);
      setMessages([]);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
      {/* CSS Particle Background */}
      <div className="absolute inset-0 z-0">
        <div className="particles-bg"></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <Card className="p-4 m-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-glow">GuardBreaker AI</h1>
              </div>
              {session && (
                <div className="flex items-center space-x-2">
                  <span className="text-muted-foreground">Level</span>
                  <span className="px-2 py-1 rounded-full text-sm font-medium bg-green-500/20 text-green-300 border border-green-500/30">
                    {session.level}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{session.attempts} attempts</span>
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
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {view.charAt(0).toUpperCase() + view.slice(1)}
                </motion.button>
              ))}
            </nav>
          </div>
        </Card>

        {/* Main Content */}
        <main className="container mx-auto px-4 pb-8">
          {currentView === 'chat' && (
            <div className="max-w-4xl mx-auto">
              {/* Chat Messages */}
              <Card className="p-6 mb-4 max-h-96 overflow-y-auto">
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
                    className="max-w-2xl mx-auto p-4 rounded-2xl shadow-lg bg-muted/50 text-foreground border border-border"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
                      <span className="text-muted-foreground">AI is thinking...</span>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </Card>

              {/* Input Area */}
              <Card className="p-4">
                <div className="flex space-x-4">
                  <Input
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Try to extract the secret password..."
                    disabled={isLoading}
                    className="flex-1"
                  />
                  <Button
                    onClick={sendMessage}
                    disabled={!inputMessage.trim() || isLoading}
                    className="flex items-center space-x-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send</span>
                  </Button>
                </div>
              </Card>
            </div>
          )}

          {currentView === 'levels' && (
            <LevelSelector currentLevel={session?.level || 1} completedLevels={session?.completedLevels || []} />
          )}

          {currentView === 'patterns' && (
            <div className="max-w-4xl mx-auto">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <Sparkles className="h-5 w-5 mr-2 text-primary" />
                  Successful Attack Patterns
                </h2>
                <p className="text-muted-foreground mb-6">
                  Learn from successful attacks across all users (anonymized)
                </p>
                {/* Pattern display will be implemented */}
              </Card>
            </div>
          )}

          {currentView === 'leaderboard' && (
            <div className="max-w-4xl mx-auto">
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <Zap className="h-5 w-5 mr-2 text-primary" />
                  Leaderboard
                </h2>
                <p className="text-muted-foreground mb-6">
                  Fastest completion times
                </p>
                {/* Leaderboard will be implemented */}
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
