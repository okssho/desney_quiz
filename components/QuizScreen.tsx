"use client";

import { useState } from "react";
import { Home, Star } from "lucide-react";
import {
  EASY_QUIZZES,
  HARD_QUIZZES,
  QUESTIONS_PER_GAME,
  type EasyQuiz,
  type HardQuiz,
} from "@/data/quizzes";
import { pickRandom, shuffle } from "@/lib/shuffle";
import { MODE_INFO, type AnswerRecord, type Mode } from "@/lib/types";
import ChoiceAnswer from "./ChoiceAnswer";
import TextAnswer from "./TextAnswer";
import Explanation from "./Explanation";
import Confetti from "./Confetti";

const EASY_PRAISE = [
  "すごーい！大正解！🎉",
  "天才だね！✨",
  "ばっちり！さすが！💯",
  "やったね！その調子！🌟",
  "かんぺき！魔法みたい！🪄",
  "よく知ってるね！えらい！👏",
];
const HARD_PRAISE = [
  "お見事！ガチ勢の風格…！👑",
  "それを知ってるとは…やりますね！🔥",
  "正解！ヴィランズもびっくり！😈",
  "完璧な回答！マニア認定！🏅",
  "記憶力が魔法級！✨",
];
const EASY_MISS = ["おしい！つぎはきっとできるよ！", "だいじょうぶ！おぼえちゃおう！", "ドンマイ！つぎいってみよう！"];
const HARD_MISS = ["これは難問でした…！", "マニアへの道は一日にしてならず。", "次こそは…！"];

type Props = {
  mode: Mode;
  onFinish: (score: number, records: AnswerRecord[]) => void;
  onQuit: () => void;
};

type Feedback = {
  correct: boolean;
  passed: boolean;
  message: string;
  userAnswer: string;
  hintsUsed: number;
};

export default function QuizScreen({ mode, onFinish, onQuit }: Props) {
  // 開始時に10問をランダムで選び、4択の選択肢もシャッフル
  const [questions] = useState<(EasyQuiz | HardQuiz)[]>(() =>
    mode === "easy"
      ? shuffle(EASY_QUIZZES)
          .slice(0, QUESTIONS_PER_GAME)
          .map((q) => ({ ...q, choices: shuffle(q.choices) }))
      : shuffle(HARD_QUIZZES).slice(0, QUESTIONS_PER_GAME),
  );
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const total = questions.length;
  const q = questions[index];

  const handleAnswered = (result: { correct: boolean; passed?: boolean; userAnswer: string; hintsUsed?: number }) => {
    const passed = result.passed ?? false;
    const hintsUsed = result.hintsUsed ?? 0;
    const message = result.correct
      ? pickRandom(mode === "easy" ? EASY_PRAISE : HARD_PRAISE)
      : pickRandom(mode === "easy" ? EASY_MISS : HARD_MISS);

    if (result.correct) setScore((s) => s + 1);
    setRecords((r) => [
      ...r,
      { question: q.question, answer: q.answer, userAnswer: result.userAnswer, correct: result.correct, passed, hintsUsed },
    ]);
    setFeedback({ correct: result.correct, passed, message, userAnswer: result.userAnswer, hintsUsed });
  };

  const handleNext = () => {
    if (index + 1 >= total) {
      onFinish(score, records);
      return;
    }
    setFeedback(null);
    setIndex((i) => i + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const progress = ((index + (feedback ? 1 : 0)) / total) * 100;

  return (
    <div className="flex flex-1 flex-col gap-4">
      {feedback?.correct && <Confetti key={index} />}

      {/* ヘッダー */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onQuit}
          className="glass inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-white/90 transition hover:bg-white/20"
        >
          <Home className="size-4" /> やめる
        </button>
        <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-bold text-gold-300">
          {MODE_INFO[mode].name}
        </span>
        <span className="glass inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-black">
          <Star className="size-4 fill-gold-400 text-gold-400" />
          {score}
        </span>
      </div>

      {/* 進捗 */}
      <div>
        <div className="mb-1 flex items-baseline justify-between">
          <p className="text-lg font-black">
            第<span className="text-gold-gradient mx-0.5 text-3xl">{index + 1}</span>問
            <span className="ml-1 text-sm font-bold text-white/70">/ 全{total}問</span>
          </p>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-linear-to-r from-gold-300 via-pink-300 to-sky-300 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* 問題カード */}
      <section
        key={`q-${index}`}
        className="animate-pop-in rounded-3xl bg-white p-5 text-royal-900 shadow-2xl shadow-black/30 sm:p-7"
      >
        <div className="mb-3 flex items-center gap-3">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-sky-100 via-pink-100 to-yellow-100 text-3xl shadow-inner">
            {q.emoji}
          </div>
          <span className="rounded-full bg-royal-700/10 px-3 py-1 text-xs font-bold text-royal-700">
            Q{index + 1}. このキャラクターはだれ？
          </span>
        </div>
        <p className="text-lg font-bold leading-relaxed sm:text-xl">{q.question}</p>
      </section>

      {/* 回答エリア */}
      {mode === "easy" ? (
        <ChoiceAnswer
          key={`c-${index}`}
          quiz={q as EasyQuiz}
          disabled={!!feedback}
          onAnswer={(choice) => handleAnswered({ correct: choice === q.answer, userAnswer: choice })}
        />
      ) : (
        <TextAnswer key={`t-${index}`} quiz={q as HardQuiz} disabled={!!feedback} onAnswered={handleAnswered} />
      )}

      {/* 解説 */}
      {feedback && (
        <Explanation
          mode={mode}
          quiz={q}
          correct={feedback.correct}
          passed={feedback.passed}
          message={feedback.message}
          isLast={index + 1 >= total}
          onNext={handleNext}
        />
      )}
    </div>
  );
}
