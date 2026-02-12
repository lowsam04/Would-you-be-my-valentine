
export enum Scene {
  ENVELOPE = 'ENVELOPE',
  TRANSITION = 'TRANSITION',
  QUIZ = 'QUIZ',
  RESULT = 'RESULT'
}

export interface Question {
  id: number;
  q: string;
  options: string[];
  correct: number;
  image?: string;
}

export interface ResultThresholds {
  score: number;
  title: string;
  description: string;
  image: string;
}
