"use client";

import { Check, Home, Minus, RotateCcw, Trophy, X } from "lucide-react";
import Confetti from "./Confetti";
import { MODE_INFO, type QuizResult } from "@/lib/types";

type Props = {
  result: QuizResult;
  onRetry: () => void;
  onBack: () => void;
};

/** しょうくんモード：どんな結果でもやさしく褒める */
function easyComment(score: number, total: number) {
  const r = score / total;
  if (r === 1) return { emoji: "🏆", text: "ぜんもん正解！しょうくんはディズニーはかせだね！ほんとうにすごい！" };
  if (r >= 0.8) return { emoji: "🌟", text: "すごーい！ほとんど正解！キャラクターのこと、だいすきなんだね！" };
  if (r >= 0.5) return { emoji: "😊", text: "よくがんばったね！もう一回やったら、もっとわかるかも！" };
  return { emoji: "🌈", text: "チャレンジしてえらい！あたらしいおともだちをたくさん知れたね！" };
}

/** はなちゃんモード：正解数に応じて称号を授与 */
function hardTitle(score: number) {
  if (score >= 10) return { emoji: "👑", title: "ディズニー・レジェンド", text: "全問正解…！もはや生ける百科事典。夢の国の殿堂入りです。" };
  if (score >= 8) return { emoji: "🧙", title: "魔法の国の大賢者", text: "サブキャラまで完璧に把握。その知識、まさに魔法級。" };
  if (score >= 6) return { emoji: "😈", title: "ヴィランズも認めるガチ勢", text: "手下の名前まで知っているとは。相当やりこんでいますね。" };
  if (score >= 4) return { emoji: "🎠", title: "夢の国の常連さん", text: "なかなかの知識量！あと少しでガチ勢の仲間入り。" };
  if (score >= 2) return { emoji: "🪄", title: "見習い魔法使い", text: "激ムズモードで正解できるだけで立派！作品を見返して再挑戦だ。" };
  return { emoji: "🥚", title: "魔法のたまご", text: "ここからが冒険の始まり。ヒントを使ってもう一度挑んでみよう！" };
}

export default function ResultScreen({ result, onRetry, onBack }: Props) {
  const { mode, score, total, records, isNewRecord } = result;
  const accuracy = Math.round((score / total) * 100);
  const easy = mode === "easy" ? easyComment(score, total) : null;
  const hard = mode === "hard" ? hardTitle(score) : null;
  const celebrate = accuracy >= 60 || isNewRecord;

  return (
    <div className="flex flex-1 flex-col items-center gap-5 py-2">
      {celebrate && <Confetti count={90} />}

      <p className="rounded-full bg-black/20 px-4 py-1 text-sm font-bold text-gold-300">
        {MODE_INFO[mode].name} の結果
      </p>

      <section className="w-full animate-pop-in rounded-3xl bg-white p-6 text-center text-royal-900 shadow-2xl shadow-black/40">
        <div className="animate-float text-7xl">{easy?.emoji ?? hard?.emoji}</div>

        {hard && (
          <div className="mt-2">
            <p className="text-xs font-bold text-royal-700/70">あなたの称号は…</p>
            <p className="bg-linear-to-r from-violet-600 via-fuchsia-500 to-amber-500 bg-clip-text text-3xl font-black text-transparent">
              「{hard.title}」
            </p>
          </div>
        )}

        <div className="mt-4 flex items-end justify-center gap-1">
          <span className="text-6xl font-black text-royal-700">{score}</span>
          <span className="mb-2 text-xl font-bold text-royal-900/60">/ {total} 問正解</span>
        </div>

        <div className="mx-auto mt-3 max-w-xs">
          <div className="mb-1 flex justify-between text-xs font-bold text-royal-900/60">
            <span>正答率</span>
            <span>{accuracy}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-royal-700/10">
            <div
              className="h-full rounded-full bg-linear-to-r from-sky-400 via-pink-400 to-gold-400 transition-all duration-1000"
              style={{ width: `${accuracy}%` }}
            />
          </div>
        </div>

        {isNewRecord && (
          <p className="mx-auto mt-4 inline-flex animate-pop-in items-center gap-1 rounded-full bg-linear-to-r from-gold-300 to-gold-500 px-4 py-1.5 text-sm font-black text-royal-900 shadow">
            <Trophy className="size-4" /> ハイスコア更新！
          </p>
        )}

        <p className="mt-4 text-base font-bold leading-relaxed">{easy?.text ?? hard?.text}</p>
      </section>

      {/* ふりかえり */}
      <details className="glass w-full rounded-3xl p-4 text-sm">
        <summary className="cursor-pointer font-bold">📜 ふりかえり（答えを確認する）</summary>
        <ol className="mt-3 space-y-2">
          {records.map((r, i) => (
            <li key={i} className="flex items-start gap-2 rounded-2xl bg-white/10 p-3">
              <span
                className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${
                  r.correct ? "bg-emerald-400" : r.passed ? "bg-slate-400" : "bg-rose-400"
                }`}
              >
                {r.correct ? <Check className="size-4" /> : r.passed ? <Minus className="size-4" /> : <X className="size-4" />}
              </span>
              <div className="min-w-0">
                <p className="font-black">
                  Q{i + 1}. {r.answer}
                </p>
                {!r.correct && r.userAnswer && <p className="text-xs text-white/70">あなたの答え：{r.userAnswer}</p>}
                {r.hintsUsed > 0 && <p className="text-xs text-gold-300">ヒント {r.hintsUsed} 回使用</p>}
              </div>
            </li>
          ))}
        </ol>
      </details>

      <div className="grid w-full gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onRetry}
          autoFocus
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-linear-to-br from-gold-300 to-gold-500 px-5 py-4 text-lg font-black text-royal-900 shadow-lg shadow-black/30 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-white active:scale-[0.98]"
        >
          <RotateCcw className="size-5" /> もう一度遊ぶ
        </button>
        <button
          type="button"
          onClick={onBack}
          className="glass inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-4 text-lg font-black transition hover:bg-white/20 active:scale-[0.98]"
        >
          <Home className="size-5" /> モード選択に戻る
        </button>
      </div>
    </div>
  );
}
