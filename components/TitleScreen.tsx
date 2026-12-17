"use client";

import { Crown, Sparkles, Trophy, Wand2 } from "lucide-react";
import type { HighScores } from "@/lib/storage";
import type { Mode } from "@/lib/types";
import { QUESTIONS_PER_GAME } from "@/data/quizzes";

type Props = {
  highScores: HighScores;
  onStart: (mode: Mode) => void;
};

export default function TitleScreen({ highScores, onStart }: Props) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 py-4">
      {/* タイトル */}
      <header className="animate-pop-in text-center">
        <div className="mb-2 animate-float text-6xl sm:text-7xl">🏰</div>
        <p className="mb-1 flex items-center justify-center gap-1 text-sm font-bold tracking-widest text-gold-300">
          <Sparkles className="size-4" /> WELCOME TO THE MAGIC <Sparkles className="size-4" />
        </p>
        <h1 className="text-gold-gradient text-4xl font-black leading-tight drop-shadow-[0_4px_12px_rgba(255,211,77,0.35)] sm:text-6xl">
          ディズニー
          <br />
          キャラクタークイズ
        </h1>
        <p className="mt-3 text-sm text-white/80 sm:text-base">
          夢と魔法の世界のキャラクター、きみは何人わかるかな？
        </p>
      </header>

      {/* モード選択 */}
      <div className="grid w-full gap-4 sm:grid-cols-2">
        <ModeButton
          onClick={() => onStart("easy")}
          gradient="from-sky-300 via-pink-300 to-yellow-200"
          emoji="🐭"
          title="しょうくんモード"
          badge="かんたん・4択"
          description="超有名キャラばかり！タップで答える4択クイズ"
          stars={1}
          highScore={highScores.easy}
          icon={<Wand2 className="size-5" />}
          delay="0.1s"
        />
        <ModeButton
          onClick={() => onStart("hard")}
          gradient="from-violet-500 via-fuchsia-500 to-amber-400"
          emoji="👑"
          title="はなちゃんモード"
          badge="激ムズ・記述式"
          description="ヴィランズの手下にマイナーキャラ…名前を入力して答えよ！"
          stars={5}
          highScore={highScores.hard}
          icon={<Crown className="size-5" />}
          delay="0.2s"
          dark
        />
      </div>

      <p className="text-center text-xs text-white/60">各モード 全{QUESTIONS_PER_GAME}問・ランダム出題</p>
    </div>
  );
}

function ModeButton(props: {
  onClick: () => void;
  gradient: string;
  emoji: string;
  title: string;
  badge: string;
  description: string;
  stars: number;
  highScore: number | null;
  icon: React.ReactNode;
  delay: string;
  dark?: boolean;
}) {
  const textMain = props.dark ? "text-white" : "text-royal-900";
  const textSub = props.dark ? "text-white/85" : "text-royal-900/75";
  return (
    <button
      type="button"
      onClick={props.onClick}
      style={{ animationDelay: props.delay }}
      className={`group relative animate-slide-up overflow-hidden rounded-3xl bg-white/60 p-[3px] text-left shadow-xl shadow-black/30 transition hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-gold-300 active:scale-[0.98]`}
    >
      <div
        className={`relative h-full rounded-[1.35rem] bg-linear-to-br ${props.gradient} p-5`}
      >
        <div className="absolute -right-3 -top-3 text-7xl opacity-30 transition group-hover:rotate-12 group-hover:scale-110">
          {props.emoji}
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
            props.dark ? "bg-black/25 text-gold-300" : "bg-white/70 text-royal-700"
          }`}
        >
          {props.icon}
          {props.badge}
        </span>
        <h2 className={`mt-3 text-2xl font-black ${textMain}`}>{props.title}</h2>
        <p className={`mt-1 text-sm ${textSub}`}>{props.description}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className={`text-sm ${textSub}`} aria-label={`難易度 ${props.stars}`}>
            むずかしさ {"★".repeat(props.stars)}
            <span className="opacity-30">{"★".repeat(5 - props.stars)}</span>
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
              props.dark ? "bg-black/25 text-white" : "bg-white/70 text-royal-900"
            }`}
          >
            <Trophy className="size-3.5 text-gold-500" />
            ハイスコア {props.highScore === null ? "--" : `${props.highScore}/${QUESTIONS_PER_GAME}`}
          </span>
        </div>
      </div>
    </button>
  );
}
