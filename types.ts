export interface Choice {
  id: string;
  label: string;
  tags: string[];
}

export interface Question {
  id: string;
  text: string;
  choices: Choice[];
}

export interface Player {
  id: string;
  name: string;
  ageRange: string;
  wantsStage: boolean;
  wantsMatch: boolean;
  joinedAt: number;
}

export interface Answer {
  questionId: string;
  choiceId: string;
  answeredAt: number;
}

// Maps playerId -> { questionId -> Answer }
export type AnswersMap = Record<string, Record<string, Answer>>;

export interface SessionData {
  code: string;
  createdAt: number;
  players: Record<string, Player>;
  currentQuestionId: string | null;
  answers: AnswersMap;
}

export type Role = 'host' | 'player' | null;

export interface MatchSuggestion {
  couple: string;
  reason: string;
  score: number;
}
