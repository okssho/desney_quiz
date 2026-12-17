"use client";

import { useEffect, useRef } from "react";
import { BookOpen, ChevronRight, Film } from "lucide-react";
import type { EasyQuiz, HardQuiz } from "@/data/quizzes";
import type { Mode } from "@/lib/types";

type Props = {
  mode: Mode;
  quiz: EasyQuiz | HardQuiz;
  correct: boolean;
  passed: boolean;
  message: string;
  isLast: boolean;
  onNext: () => void;
};

export default function Explanation({ quiz, correct, passed, message, isLast, onNext }: Props) {
  const nextRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  // 次へボタンにフォーカス → Enterキーでテンポよく次の問題へ
  useEffect(() => {
    nextRef.current?.focus({ preventScroll: true });
    boxRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  const headline = correct ? "せいかい！" : passed ? "パス！" : "ざんねん…";
  const headColor = correct
    ? "from-emerald-400 to-teal-400"
    : passed
      ? "from-slate-400 to-slate-500"
      : "from-rose-400 to-pink-500";

  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-live="assertive"
      className="animate-pop-in overflow-hidden rounded-3xl bg-white text-royal-900 shadow-2xl shadow-black/40"
    >
      <div className={`bg-linear-to-r ${headColor} px-5 py-4 text-white`}>
        <p className="text-3xl font-black tracking-wide drop-shadow">
          {correct ? "⭕ " : passed ? "⏭️ " : "❌ "}
          {headline}
        </p>
        <p className="mt-1 font-bold">{message}</p>
      </div>

      <div className="space-y-3 p-5">
        <div>
          <p className="text-xs font-bold text-royal-700/70">正解は…</p>
          <p className="text-2xl font-black">
            {quiz.emoji} {quiz.answer}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-sm text-royal-900/70">
            <Film className="size-4" /> 登場作品：{quiz.work}
          </p>
        </div>
        <div className="rounded-2xl bg-linear-to-br from-yellow-50 to-pink-50 p-4">
          <p className="mb-1 inline-flex items-center gap-1 text-xs font-black text-amber-600">
            <BookOpen className="size-4" /> 豆知識
          </p>
          <p className="text-sm leading-relaxed">{quiz.trivia}</p>
        </div>

        <button
          ref={nextRef}
          type="button"
          onClick={onNext}
          className="flex w-full items-center justify-center gap-1 rounded-2xl bg-linear-to-r from-royal-700 to-royal-500 px-5 py-4 text-lg font-black text-white shadow-lg transition hover:brightness-110 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold-400 active:scale-[0.98]"
        >
          {isLast ? "結果を見る" : "次の問題へ"}
          <ChevronRight className="size-5" />
        </button>
      </div>
    </div>
  );
}
