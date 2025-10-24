import { Session, ChatResponse, Level } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://guardbreaker-ai.kaelanwanshengfung.workers.dev';

export class ApiService {
  static async createSession(): Promise<Session> {
    const response = await fetch(`${API_BASE}/api/session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to create session');
    }

    return response.json();
  }

  static async getSession(sessionId: string): Promise<Session> {
    const response = await fetch(`${API_BASE}/api/session?sessionId=${sessionId}`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Failed to get session');
    }

    return response.json();
  }

  static async sendMessage(sessionId: string, message: string): Promise<ChatResponse> {
    const response = await fetch(`${API_BASE}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sessionId, message }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to send message');
    }

    return response.json();
  }

  static async getLevels(): Promise<Level[]> {
    const response = await fetch(`${API_BASE}/api/levels`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Failed to get levels');
    }

    return response.json();
  }

  static async getSuccessfulPatterns(level: number): Promise<{ level: number; patterns: string[] }> {
    const response = await fetch(`${API_BASE}/api/patterns?level=${level}`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Failed to get patterns');
    }

    return response.json();
  }

  static async getLeaderboard(): Promise<Array<{ sessionId: string; time: number }>> {
    const response = await fetch(`${API_BASE}/api/leaderboard`, {
      method: 'GET',
    });

    if (!response.ok) {
      throw new Error('Failed to get leaderboard');
    }

    return response.json();
  }
}
