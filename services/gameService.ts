import { SessionData, Player, Answer } from '../types';

/**
 * MOCK BACKEND SERVICE
 * 
 * In a real app, this would wrap Firebase Realtime Database calls.
 * For this demo, we use localStorage + storage events to simulate 
 * real-time updates across tabs in the same browser.
 */

const STORAGE_KEY = 'singles_game_session';

export class GameService {
  private subscribers: Array<(data: SessionData | null) => void> = [];

  constructor() {
    // Listen for changes from other tabs
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) {
        this.notify();
      }
    });
  }

  // --- Helpers ---

  private getSession(): SessionData | null {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  private saveSession(data: SessionData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    this.notify();
  }

  private notify() {
    const data = this.getSession();
    this.subscribers.forEach(cb => cb(data));
  }

  // --- Public API ---

  subscribe(callback: (data: SessionData | null) => void): () => void {
    this.subscribers.push(callback);
    // Initial call
    callback(this.getSession());
    return () => {
      this.subscribers = this.subscribers.filter(cb => cb !== callback);
    };
  }

  createSession(): string {
    const code = Math.floor(1000 + Math.random() * 9000).toString();
    const newSession: SessionData = {
      code,
      createdAt: Date.now(),
      players: {},
      currentQuestionId: null,
      answers: {}
    };
    this.saveSession(newSession);
    return code;
  }

  joinSession(code: string, player: Omit<Player, 'id' | 'joinedAt'>): Promise<string> {
    const session = this.getSession();
    
    // Simulate network delay
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!session) {
            reject(new Error("No active session found."));
            return;
        }
        if (session.code !== code) {
            reject(new Error("Invalid session code."));
            return;
        }

        const newPlayerId = Math.random().toString(36).substr(2, 9);
        const newPlayer: Player = {
            ...player,
            id: newPlayerId,
            joinedAt: Date.now()
        };

        session.players[newPlayerId] = newPlayer;
        this.saveSession(session);
        resolve(newPlayerId);
      }, 500);
    });
  }

  setQuestion(questionId: string) {
    const session = this.getSession();
    if (!session) return;
    session.currentQuestionId = questionId;
    this.saveSession(session);
  }

  submitAnswer(playerId: string, questionId: string, choiceId: string) {
    const session = this.getSession();
    if (!session) return;

    if (!session.answers[playerId]) {
      session.answers[playerId] = {};
    }

    session.answers[playerId][questionId] = {
      questionId,
      choiceId,
      answeredAt: Date.now()
    };
    
    this.saveSession(session);
  }
}

export const gameService = new GameService();
