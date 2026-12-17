import type { Mode } from "./types";

const KEY = "disney-quiz-highscores-v1";

export type HighScores = Record<Mode, number | null>;

export function loadHighScores(): HighScores {
  const empty: HighScores = { easy: null, hard: null };
  if (typeof window === "undefined") return empty;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<HighScores>;
    return {
      easy: typeof parsed.easy === "number" ? parsed.easy : null,
      hard: typeof parsed.hard === "number" ? parsed.hard : null,
    };
  } catch {
    return empty;
  }
}

/** ハイスコアを更新した場合 true を返す */
export function saveHighScore(mode: Mode, score: number): boolean {
  const current = loadHighScores();
  const prev = current[mode];
  if (prev !== null && score <= prev) return false;
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...current, [mode]: score }));
  } catch {
    /* プライベートモード等で保存できない場合は無視 */
  }
  // 初回プレイで0点のときは「更新」とは言わない
  return prev !== null || score > 0;
}
