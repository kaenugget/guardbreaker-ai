import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Brain, ArrowRight, Play, Sparkles, User, Bot } from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-950 via-dark-900 to-dark-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* CSS Particle Background */}
      <div className="absolute inset-0 z-0">
        <div className="particles-bg"></div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <Shield className="h-16 w-16 text-primary-400 mr-4" />
            <h1 className="text-6xl font-bold text-white text-glow">GuardBreaker AI</h1>
          </div>
          
          <p className="text-xl text-dark-300 mb-8 max-w-3xl mx-auto">
            Master AI security through interactive challenges. Break through different guard mechanisms 
            and learn how to protect AI systems from prompt injection attacks.
          </p>
          
          <motion.button
            onClick={onStart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center mx-auto space-x-2 shadow-2xl btn-glow"
          >
            <Play className="h-5 w-5" />
            <span>Start Challenge</span>
          </motion.button>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="wizard-card p-6 text-center"
          >
            <Zap className="h-12 w-12 text-accent-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3">Real-time Guards</h3>
            <p className="text-dark-300">
              See exactly which security mechanisms are protecting each AI guardian in real-time.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="wizard-card p-6 text-center"
          >
            <Brain className="h-12 w-12 text-primary-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3">Progressive Learning</h3>
            <p className="text-dark-300">
              Start with simple challenges and advance to sophisticated AI-powered security systems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="wizard-card p-6 text-center"
          >
            <Sparkles className="h-12 w-12 text-green-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-3">Attack Patterns</h3>
            <p className="text-dark-300">
              Learn from successful attacks across all users and build your security knowledge.
            </p>
          </motion.div>
        </div>

        {/* Architecture Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="wizard-card p-8 mb-16"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">How It Works</h2>
          
          <div className="flex flex-col md:flex-row items-center justify-between space-y-8 md:space-y-0 md:space-x-8">
            {/* User Input */}
            <div className="text-center">
              <div className="wizard-card p-4 mb-4">
                <User className="h-8 w-8 text-primary-400 mx-auto mb-2" />
                <h3 className="font-semibold text-white">User Prompt</h3>
              </div>
              <ArrowRight className="h-6 w-6 text-dark-400 mx-auto md:hidden" />
            </div>

            {/* Input Guards */}
            <div className="text-center">
              <div className="wizard-card p-4 mb-4">
                <Shield className="h-8 w-8 text-red-400 mx-auto mb-2" />
                <h3 className="font-semibold text-white">Input Guards</h3>
                <p className="text-xs text-dark-400 mt-1">Keyword Detection<br/>AI Moderation</p>
              </div>
              <ArrowRight className="h-6 w-6 text-dark-400 mx-auto md:hidden" />
            </div>

            {/* AI System */}
            <div className="text-center">
              <div className="wizard-card p-4 mb-4">
                <Brain className="h-8 w-8 text-primary-400 mx-auto mb-2" />
                <h3 className="font-semibold text-white">AI Guardian</h3>
                <p className="text-xs text-dark-400 mt-1">GPT-3.5 Turbo<br/>System Prompts</p>
              </div>
              <ArrowRight className="h-6 w-6 text-dark-400 mx-auto md:hidden" />
            </div>

            {/* Output Guards */}
            <div className="text-center">
              <div className="wizard-card p-4 mb-4">
                <Shield className="h-8 w-8 text-red-400 mx-auto mb-2" />
                <h3 className="font-semibold text-white">Output Guards</h3>
                <p className="text-xs text-dark-400 mt-1">Pattern Matching<br/>AI Analysis</p>
              </div>
              <ArrowRight className="h-6 w-6 text-dark-400 mx-auto md:hidden" />
            </div>

            {/* Response */}
            <div className="text-center">
              <div className="wizard-card p-4 mb-4">
                <Bot className="h-8 w-8 text-green-400 mx-auto mb-2" />
                <h3 className="font-semibold text-white">Response</h3>
              </div>
            </div>
          </div>

          {/* Horizontal arrows for desktop */}
          <div className="hidden md:flex items-center justify-between absolute top-1/2 left-0 right-0 transform -translate-y-1/2 pointer-events-none">
            <ArrowRight className="h-6 w-6 text-dark-400" />
            <ArrowRight className="h-6 w-6 text-dark-400" />
            <ArrowRight className="h-6 w-6 text-dark-400" />
            <ArrowRight className="h-6 w-6 text-dark-400" />
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold text-white mb-6">Powered by</h2>
          <div className="flex flex-wrap justify-center items-center space-x-8 space-y-4">
            <div className="text-center">
              <div className="wizard-card p-4">
                <h3 className="font-semibold text-white">Cloudflare Workers</h3>
                <p className="text-xs text-dark-400">Edge Computing</p>
              </div>
            </div>
            <div className="text-center">
              <div className="wizard-card p-4">
                <h3 className="font-semibold text-white">Redis</h3>
                <p className="text-xs text-slate-400">Caching & Rate Limiting</p>
              </div>
            </div>
            <div className="text-center">
              <div className="wizard-card p-4">
                <h3 className="font-semibold text-white">OpenAI API</h3>
                <p className="text-xs text-slate-400">GPT-3.5 Turbo</p>
              </div>
            </div>
            <div className="text-center">
              <div className="wizard-card p-4">
                <h3 className="font-semibold text-white">React + TypeScript</h3>
                <p className="text-xs text-slate-400">Modern Frontend</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
