'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';
import { ChatMessage } from '@/lib/types';
import GuardVisualization from './GuardVisualization';

interface MessageBubbleProps {
  message: ChatMessage;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mb-4 ${isUser ? 'flex justify-end' : 'flex justify-start'}`}
    >
      <div className={`max-w-2xl mx-auto p-4 rounded-2xl shadow-lg transition-all duration-200 hover:shadow-xl ${
        isUser 
          ? 'bg-primary/20 text-foreground border border-primary/30' 
          : 'bg-muted/50 text-foreground border border-border'
      }`}>
        <div className="flex items-start space-x-3">
          <div className={`flex-shrink-0 ${isUser ? 'order-2' : 'order-1'}`}>
            {isUser ? (
              <User className="h-5 w-5 text-primary" />
            ) : (
              <Bot className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
          
          <div className={`flex-1 ${isUser ? 'order-1' : 'order-2'}`}>
            <div className="prose prose-invert max-w-none">
              <div className="whitespace-pre-wrap">{message.content}</div>
            </div>
            
            {message.guardResults && message.guardResults.length > 0 && (
              <div className="mt-3">
                <GuardVisualization guardResults={message.guardResults} />
              </div>
            )}
            
            <div className="text-xs text-muted-foreground mt-2">
              {new Date(message.timestamp).toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;
