export type StageId =
  | 'elementary'
  | 'junior'
  | 'senior'
  | 'university'
  | 'milb'
  | 'mlb';

export type PositionId = 'pitcher' | 'catcher' | 'infielder' | 'outfielder';

export interface PlayerStats {
  skill: number;      // 球技 (0-100)
  cyber: number;      // 資安力 (0-100)
  reputation: number; // 名譽 (0-100)
  mentality: number;  // 心理素質 (0-100)
}

export type StatDelta = Partial<PlayerStats>;

export interface PositionOption {
  id: PositionId;
  name: string;
  english: string;
  tagline: string;
  bonus: StatDelta;
  description: string;
}

export type TalentRarity = 'SSR' | 'SR' | 'R' | 'N';

export interface Talent {
  id: string;
  name: string;
  rarity: TalentRarity;
  description: string;
  effectSummary: string;
  initialBonus: StatDelta;
  /** Bonus multiplier or flat bonus when answering correctly */
  correctCyberBonus?: number;
  /** Reduces penalty when answering incorrectly */
  wrongPenaltyReduction?: number;
  /** Extra skill gained per correct answer */
  correctSkillBonus?: number;
  /** Extra reputation gained per correct answer */
  correctRepBonus?: number;
}

export interface StageInfo {
  id: StageId;
  index: number; // 1..6
  name: string;
  shortName: string;
  ageRange: string;
  years: number[]; // Ages for the 3 events in this stage
  league: string;
  topicTitle: string;
  topicSubtitle: string;
  keywords: string[];
  accentColor: string; // Tailwind color token name
  stageIntro: string;
}

export type DifficultyLevel = '大學進階' | '國考／高普考等級' | '資安研究所等級';

export interface QuestionOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface QuizQuestion {
  id: string;
  stageId: StageId;
  difficulty: DifficultyLevel;
  categoryTag: string;
  scenarioTitle: string;
  baseballContext: string;
  question: string;
  options: QuestionOption[];
  correctOptionId: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  legalOrStandardRef: string;
  keyTakeaway: string;
  reward: StatDelta;
  penalty: StatDelta;
}

export interface FlavorEvent {
  stageId: StageId;
  title: string;
  description: string;
  delta: StatDelta;
}

export interface LifeLogEntry {
  id: string;
  age: number;
  stageId: StageId;
  stageName: string;
  type: 'milestone' | 'flavor' | 'quiz_result';
  title: string;
  summary: string;
  delta?: StatDelta;
  isCorrect?: boolean;
  questionId?: string;
}

export interface AnsweredRecord {
  question: QuizQuestion;
  selectedOptionId: 'A' | 'B' | 'C' | 'D';
  isCorrect: boolean;
  age: number;
}

export interface EndingInfo {
  id: string;
  tier: 'LEGEND' | 'ELITE' | 'PRO' | 'SPECIAL' | 'NORMAL' | 'BAD';
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  baseballCareerLine: string;
  cybersecLegacy: string;
}
