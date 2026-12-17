export type Mode = "easy" | "hard";

export type AnswerRecord = {
  question: string;
  answer: string;
  userAnswer: string;
  correct: boolean;
  passed: boolean;
  hintsUsed: number;
};

export type QuizResult = {
  mode: Mode;
  score: number;
  total: number;
  records: AnswerRecord[];
  isNewRecord: boolean;
};

export const MODE_INFO: Record<Mode, { name: string; sub: string }> = {
  easy: { name: "しょうくんモード", sub: "かんたん・4択" },
  hard: { name: "はなちゃんモード", sub: "激ムズ・記述式" },
};
