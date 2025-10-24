import React from 'react';
import { motion } from 'framer-motion';
import { User, Bot, Shield } from 'lucide-react';
import { ChatMessage } from '../types';
import GuardVisualization from './GuardVisualization';

interface MessageBubbleProps {
  message: ChatMessage;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mb-4 ${isUser ? 'flex justify-end' : 'flex justify-start'}`}
    >
      <div className={`message-bubble ${isUser ? 'message-user' : 'message-assistant'} max-w-2xl`}>
        <div className="flex items-start space-x-3">
          <div className={`flex-shrink-0 ${isUser ? 'order-2' : 'order-1'}`}>
            {isUser ? (
              <User className="h-5 w-5 text-wizard-400" />
            ) : (
              <Bot className="h-5 w-5 text-slate-400" />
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
            
            <div className="text-xs text-slate-400 mt-2">
              {new Date(message.timestamp).toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MessageBubble;
