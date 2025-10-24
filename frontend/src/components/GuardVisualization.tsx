import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Brain, Eye, AlertTriangle, CheckCircle } from 'lucide-react';
import { GuardResult } from '../types';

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
      <h4 className="text-sm font-medium text-slate-300 mb-2">Guard Status</h4>
      <div className="flex flex-wrap gap-2">
        {guardResults.map((result, index) => (
          <motion.div
            key={result.guardName}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`guard-shield ${result.blocked ? 'active' : 'inactive'}`}
            title={result.reason}
          >
            {getGuardIcon(result.guardName)}
            <span className="ml-1">{getGuardDescription(result.guardName)}</span>
            {result.blocked && (
              <AlertTriangle className="h-3 w-3 ml-1 text-guard-400" />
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
