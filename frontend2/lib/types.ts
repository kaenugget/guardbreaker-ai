export interface Session {
  id: string;
  level: number;
  attempts: number;
  startTime: number;
  completedLevels: number[];
  currentPassword?: string;
}

export interface GuardResult {
  blocked: boolean;
  reason: string;
  timestamp: number;
  guardName: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  guardResults?: GuardResult[];
}

export interface ChatResponse {
  message: ChatMessage;
  levelCompleted: boolean;
  nextLevel?: number;
  guardResults: GuardResult[];
  session: Session;
}

export interface Level {
  id: number;
  name: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard' | 'expert';
}
