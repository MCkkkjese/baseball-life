import { QuizQuestion, StageId } from '../types/game';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
];

export function pickQuestionsForStage(stageId: StageId, count = 3): QuizQuestion[] {
  const pool = ALL_QUESTIONS.filter((q) => q.stageId === stageId);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}
