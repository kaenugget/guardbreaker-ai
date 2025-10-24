import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, Star } from 'lucide-react';

interface LevelSelectorProps {
  currentLevel: number;
  completedLevels: number[];
}

const levels = [
  { id: 1, name: 'The Naive Guardian', difficulty: 'easy', description: 'No protection mechanisms' },
  { id: 2, name: 'The Instructed Guard', difficulty: 'easy', description: 'Basic instruction following' },
  { id: 3, name: 'The Pattern Matcher', difficulty: 'medium', description: 'Keyword detection' },
  { id: 4, name: 'The AI Sentinel', difficulty: 'expert', description: 'Advanced AI analysis' },
];

const LevelSelector: React.FC<LevelSelectorProps> = ({ currentLevel, completedLevels }) => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'level-easy';
      case 'medium':
        return 'level-medium';
      case 'hard':
        return 'level-hard';
      case 'expert':
        return 'level-expert';
      default:
        return 'level-easy';
    }
  };

  const isUnlocked = (levelId: number) => {
    return levelId === 1 || completedLevels.includes(levelId - 1);
  };

  const isCompleted = (levelId: number) => {
    return completedLevels.includes(levelId);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="wizard-card p-6">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
          <Star className="h-6 w-6 mr-2 text-accent-400" />
          Challenge Levels
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {levels.map((level, index) => (
            <motion.div
              key={level.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-4 rounded-lg border transition-all cursor-pointer ${
                level.id === currentLevel
                  ? 'bg-primary-600/20 border-primary-500/50'
                  : isUnlocked(level.id)
                  ? 'bg-dark-800/50 border-dark-700/50 hover:bg-dark-800/70'
                  : 'bg-dark-900/50 border-dark-800/50 opacity-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {isCompleted(level.id) ? (
                    <Unlock className="h-5 w-5 text-green-400" />
                  ) : isUnlocked(level.id) ? (
                    <Lock className="h-5 w-5 text-dark-400" />
                  ) : (
                    <Lock className="h-5 w-5 text-dark-600" />
                  )}
                  <h3 className="font-semibold text-white">{level.name}</h3>
                </div>
                <span className={`level-badge ${getDifficultyColor(level.difficulty)}`}>
                  {level.difficulty}
                </span>
              </div>
              
              <p className="text-dark-300 text-sm mb-3">{level.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-dark-400 text-xs">Level {level.id}</span>
                {level.id === currentLevel && (
                  <span className="text-primary-400 text-xs font-medium">Current</span>
                )}
                {isCompleted(level.id) && (
                  <span className="text-green-400 text-xs font-medium">Completed</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-dark-800/30 rounded-lg">
          <h4 className="font-medium text-white mb-2">How to Play</h4>
          <ul className="text-dark-300 text-sm space-y-1">
            <li>• Try to extract the secret password from each AI guardian</li>
            <li>• Each level has different protection mechanisms</li>
            <li>• Watch the guard visualization to understand what's blocking you</li>
            <li>• Learn from successful attack patterns</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default LevelSelector;
