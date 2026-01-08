
export enum Step {
  LAPTOP = 0,
  INTEREST = 1,
  TIME = 2,
  EXPERIENCE = 3,
  GENERATING = 4,
  COMPLETED = 5
}

export enum AppMode {
  LANDING = 'landing',
  SELECTION = 'selection',
  ROADMAP = 'roadmap',
  QNA = 'qna'
}

export interface UserAnswers {
  hasLaptop: string;
  interest: string;
  timeCommitment: string;
  experienceLevel: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  image?: string; // base64
}

export interface RoadmapData {
  studentLevel: string;
  roadmap: string;
  dailyGoal: string;
  practiceTask: string;
  nextStep: string;
}
