"use client";

import { useEffect, useState } from "react";
import TitleScreen from "@/components/TitleScreen";
import QuizScreen from "@/components/QuizScreen";
import ResultScreen from "@/components/ResultScreen";
import { loadHighScores, saveHighScore, type HighScores } from "@/lib/storage";
import type { AnswerRecord, Mode, QuizResult } from "@/lib/types";

type Screen = "title" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("title");
  const [mode, setMode] = useState<Mode>("easy");
  const [session, setSession] = useState(0);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [highScores, setHighScores] = useState<HighScores>({ easy: null, hard: null });

  // localStorage はクライアントでのみ読む
  useEffect(() => {
    setHighScores(loadHighScores());
  }, []);

  const start = (m: Mode) => {
    setMode(m);
    setSession((s) => s + 1);
    setResult(null);
    setScreen("quiz");
    window.scrollTo({ top: 0 });
  };

  const finish = (score: number, records: AnswerRecord[]) => {
    const isNewRecord = saveHighScore(mode, score);
    setHighScores(loadHighScores());
    setResult({ mode, score, total: records.length, records, isNewRecord });
    setScreen("result");
    window.scrollTo({ top: 0 });
  };

  const backToTitle = () => {
    setScreen("title");
    window.scrollTo({ top: 0 });
  };

  if (screen === "quiz") {
    return <QuizScreen key={session} mode={mode} onFinish={finish} onQuit={backToTitle} />;
  }
  if (screen === "result" && result) {
    return <ResultScreen result={result} onRetry={() => start(mode)} onBack={backToTitle} />;
  }
  return <TitleScreen highScores={highScores} onStart={start} />;
}
