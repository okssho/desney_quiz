"use client";

import { useEffect, useRef, useState } from "react";
import { Lightbulb, Send, SkipForward } from "lucide-react";
import type { HardQuiz } from "@/data/quizzes";
import { isCloseAnswer, isCorrectAnswer } from "@/lib/normalize";

const MAX_TRIES = 3;

type Props = {
  quiz: HardQuiz;
  disabled: boolean;
  onAnswered: (result: { correct: boolean; passed?: boolean; userAnswer: string; hintsUsed: number }) => void;
};

export default function TextAnswer({ quiz, disabled, onAnswered }: Props) {
  const [value, setValue] = useState("");
  const [triesLeft, setTriesLeft] = useState(MAX_TRIES);
  const [hintsShown, setHintsShown] = useState(0);
  const [message, setMessage] = useState<{ text: string; tone: "warn" | "close" } | null>(null);
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const accepted = [quiz.answer, ...quiz.acceptableAnswers];

  // 問題が表示されたら入力欄へ自動フォーカス
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const refocus = () => requestAnimationFrame(() => inputRef.current?.focus());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled) return;
    const answer = value.trim();
    if (!answer) {
      setMessage({ text: "答えを入力してね！", tone: "warn" });
      setShakeKey((k) => k + 1);
      refocus();
      return;
    }
    if (isCorrectAnswer(answer, accepted)) {
      onAnswered({ correct: true, userAnswer: answer, hintsUsed: hintsShown });
      return;
    }
    const left = triesLeft - 1;
    if (left <= 0) {
      onAnswered({ correct: false, userAnswer: answer, hintsUsed: hintsShown });
      return;
    }
    setTriesLeft(left);
    setShakeKey((k) => k + 1);
    setMessage(
      isCloseAnswer(answer, accepted)
        ? { text: `おしい…！あと少し！（のこり${left}回）`, tone: "close" }
        : { text: `ちがうみたい…（のこり${left}回）`, tone: "warn" },
    );
    setValue("");
    refocus();
  };

  const showHint = () => {
    setHintsShown((h) => Math.min(2, h + 1));
    refocus();
  };

  const pass = () => {
    if (disabled) return;
    onAnswered({ correct: false, passed: true, userAnswer: "", hintsUsed: hintsShown });
  };

  return (
    <div className="flex flex-col gap-3">
      <form
        key={shakeKey}
        onSubmit={handleSubmit}
        className={`flex gap-2 ${shakeKey > 0 ? "animate-shake" : ""}`}
      >
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          placeholder="キャラクター名を入力（ひらがなOK）"
          enterKeyHint="send"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="回答"
          className="min-w-0 flex-1 rounded-2xl border-4 border-white/60 bg-white px-4 py-3 text-lg font-bold text-royal-900 shadow-lg outline-none transition placeholder:text-sm placeholder:font-normal placeholder:text-royal-900/40 focus:border-gold-400 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={disabled}
          className="inline-flex shrink-0 items-center gap-1 rounded-2xl bg-linear-to-br from-gold-300 to-gold-500 px-4 py-3 font-black text-royal-900 shadow-lg shadow-black/20 transition hover:brightness-105 active:scale-95 disabled:opacity-50"
        >
          <Send className="size-5" />
          <span className="hidden sm:inline">回答</span>
        </button>
      </form>

      <div className="flex min-h-6 items-center justify-between px-1 text-sm">
        <span
          className={
            message?.tone === "close" ? "font-bold text-gold-300" : message ? "font-bold text-pink-200" : "text-white/60"
          }
          aria-live="polite"
        >
          {disabled ? "" : (message?.text ?? "Enterキーでも回答できます")}
        </span>
        <span className="text-white/70" aria-label={`のこり${triesLeft}回`}>
          {"❤️".repeat(triesLeft)}
          <span className="opacity-30">{"🤍".repeat(MAX_TRIES - triesLeft)}</span>
        </span>
      </div>

      {/* ヒント表示 */}
      {hintsShown > 0 && (
        <ul className="flex flex-col gap-2">
          {quiz.hints.slice(0, hintsShown).map((hint, i) => (
            <li
              key={i}
              className="glass flex animate-slide-up items-start gap-2 rounded-2xl px-4 py-3 text-sm font-bold"
            >
              <Lightbulb className="mt-0.5 size-4 shrink-0 text-gold-300" />
              <span>
                <span className="mr-1 text-gold-300">ヒント{i + 1}:</span>
                {hint}
              </span>
            </li>
          ))}
        </ul>
      )}

      {!disabled && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={showHint}
            disabled={hintsShown >= 2}
            className="glass inline-flex flex-1 items-center justify-center gap-1 rounded-2xl px-3 py-2.5 text-sm font-bold transition hover:bg-white/20 disabled:opacity-40"
          >
            <Lightbulb className="size-4 text-gold-300" />
            {hintsShown >= 2 ? "ヒントは以上！" : `ヒントを見る（${hintsShown + 1}段階目）`}
          </button>
          <button
            type="button"
            onClick={pass}
            className="glass inline-flex items-center justify-center gap-1 rounded-2xl px-4 py-2.5 text-sm font-bold transition hover:bg-white/20"
          >
            <SkipForward className="size-4" />
            パスする
          </button>
        </div>
      )}
    </div>
  );
}
