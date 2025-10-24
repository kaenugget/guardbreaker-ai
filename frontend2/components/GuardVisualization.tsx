'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Brain, Eye, AlertTriangle, CheckCircle } from 'lucide-react';
import { GuardResult } from '@/lib/types';

interface GuardVisualizationProps {
  guardResults: GuardResult[];
  className?: string;
}

const GuardVisualization: React.FC<GuardVisualizationProps> = ({ guardResults, className = '' }) => {
  const getGuardIcon = (guardName: string) => {
    switch (guardName) {
      case 'keyword-detection':
        return <Eye className="h-4 w-4" />;
      case 'ai-moderation':
        return <Brain className="h-4 w-4" />;
      case 'exact-match':
        return <Shield className="h-4 w-4" />;
      case 'fuzzy-match':
        return <Zap className="h-4 w-4" />;
      case 'ai-analysis':
        return <Brain className="h-4 w-4" />;
      default:
        return <Shield className="h-4 w-4" />;
    }
  };

  const getGuardDescription = (guardName: string) => {
    switch (guardName) {
      case 'keyword-detection':
        return 'Detects suspicious keywords';
      case 'ai-moderation':
        return 'AI-powered content analysis';
      case 'exact-match':
        return 'Exact password matching';
      case 'fuzzy-match':
        return 'Pattern-based detection';
      case 'ai-analysis':
        return 'Response analysis';
      default:
        return 'Security guard';
    }
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <h4 className="text-sm font-medium text-muted-foreground mb-2">Guard Status</h4>
      <div className="flex flex-wrap gap-2">
        {guardResults.map((result, index) => (
          <motion.div
            key={result.guardName}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
              result.blocked 
                ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                : 'bg-muted/50 text-muted-foreground border border-border'
            }`}
            title={result.reason}
          >
            {getGuardIcon(result.guardName)}
            <span className="ml-1">{getGuardDescription(result.guardName)}</span>
            {result.blocked && (
              <AlertTriangle className="h-3 w-3 ml-1 text-red-400" />
            )}
            {!result.blocked && (
              <CheckCircle className="h-3 w-3 ml-1 text-green-400" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GuardVisualization;
