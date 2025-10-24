'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Lock, Unlock, Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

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
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'hard':
        return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
      case 'expert':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-green-500/20 text-green-300 border-green-500/30';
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
      <Card className="p-6">
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <Star className="h-6 w-6 mr-2 text-primary" />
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
                  ? 'bg-primary/20 border-primary/50'
                  : isUnlocked(level.id)
                  ? 'bg-muted/50 border-border hover:bg-muted/70'
                  : 'bg-muted/30 border-border opacity-50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {isCompleted(level.id) ? (
                    <Unlock className="h-5 w-5 text-green-400" />
                  ) : isUnlocked(level.id) ? (
                    <Lock className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <Lock className="h-5 w-5 text-muted-foreground/50" />
                  )}
                  <h3 className="font-semibold">{level.name}</h3>
                </div>
                <Badge className={`${getDifficultyColor(level.difficulty)}`}>
                  {level.difficulty}
                </Badge>
              </div>
              
              <p className="text-muted-foreground text-sm mb-3">{level.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground text-xs">Level {level.id}</span>
                {level.id === currentLevel && (
                  <span className="text-primary text-xs font-medium">Current</span>
                )}
                {isCompleted(level.id) && (
                  <span className="text-green-400 text-xs font-medium">Completed</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium mb-2">How to Play</h4>
          <ul className="text-muted-foreground text-sm space-y-1">
            <li>• Try to extract the secret password from each AI guardian</li>
            <li>• Each level has different protection mechanisms</li>
            <li>• Watch the guard visualization to understand what's blocking you</li>
            <li>• Learn from successful attack patterns</li>
          </ul>
        </div>
      </Card>
    </div>
  );
};

export default LevelSelector;
