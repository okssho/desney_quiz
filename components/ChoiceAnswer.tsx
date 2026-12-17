"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import type { EasyQuiz } from "@/data/quizzes";

const LABELS = ["A", "B", "C", "D"];
const LABEL_COLORS = ["bg-sky-400", "bg-pink-400", "bg-amber-400", "bg-emerald-400"];

type Props = {
  quiz: EasyQuiz;
  disabled: boolean;
  onAnswer: (choice: string) => void;
};

export default function ChoiceAnswer({ quiz, disabled, onAnswer }: Props) {
  const [selected, setSelected] = useState<string | null>(null);

  const handleClick = (choice: string) => {
    if (disabled || selected) return;
    setSelected(choice);
    onAnswer(choice);
  };

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {quiz.choices.map((choice, i) => {
        const answered = selected !== null;
        const isAnswer = choice === quiz.answer;
        const isSelected = choice === selected;

        let state = "bg-white/95 text-royal-900 hover:-translate-y-0.5 hover:bg-white hover:shadow-xl";
        if (answered && isAnswer) state = "bg-emerald-400 text-white ring-4 ring-emerald-200 scale-[1.02]";
        else if (answered && isSelected) state = "bg-rose-400 text-white ring-4 ring-rose-200 animate-shake";
        else if (answered) state = "bg-white/40 text-royal-900/50";

        return (
          <button
            key={choice}
            type="button"
            onClick={() => handleClick(choice)}
            disabled={answered}
            style={{ animationDelay: answered ? undefined : `${i * 0.06}s` }}
            className={`${answered ? "" : "animate-slide-up"} flex min-h-16 items-center gap-3 rounded-2xl px-4 py-3 text-left text-lg font-bold shadow-lg shadow-black/20 transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold-300 active:scale-[0.97] ${state}`}
          >
            <span
              className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-base font-black text-white ${
                answered && (isAnswer || isSelected) ? "bg-white/30" : LABEL_COLORS[i]
              }`}
            >
              {answered && isAnswer ? <Check className="size-5" /> : answered && isSelected ? <X className="size-5" /> : LABELS[i]}
            </span>
            <span>{choice}</span>
          </button>
        );
      })}
    </div>
  );
}
