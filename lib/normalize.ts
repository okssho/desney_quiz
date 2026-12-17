/**
 * 記述式の答え合わせ用ユーティリティ
 * 表記ゆれ（ひらがな/カタカナ、全角/半角、中黒、スペース、＆と「と」、ヴ/ブ など）を吸収します。
 */

const STRIP_CHARS = /[\s・･·.。、,，!！?？\-－‐―〜~=＝「」『』()（）\[\]【】"'`’“”]/g;

export function normalizeAnswer(input: string): string {
  let s = input.normalize("NFKC").toLowerCase().trim();
  // カタカナ → ひらがな（ァ〜ヶ）
  s = s.replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  // 「＆」「&」「and」は「と」として扱う
  s = s.replace(/&/g, "と").replace(/\band\b/g, "と");
  // ヴ系の音はバ行に寄せる
  s = s
    .replace(/ゔぁ/g, "ば")
    .replace(/ゔぃ/g, "び")
    .replace(/ゔぇ/g, "べ")
    .replace(/ゔぉ/g, "ぼ")
    .replace(/ゔ/g, "ぶ");
  // 記号・スペースを除去
  s = s.replace(STRIP_CHARS, "");
  return s;
}

/** 長音「ー」も無視したゆるい比較用キー */
function looseKey(s: string): string {
  return normalizeAnswer(s).replace(/ー/g, "");
}

export function isCorrectAnswer(input: string, accepted: string[]): boolean {
  const n = normalizeAnswer(input);
  if (!n) return false;
  const l = looseKey(input);
  return accepted.some((a) => normalizeAnswer(a) === n || looseKey(a) === l);
}

function levenshtein(a: string, b: string): number {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
  }
  return dp[a.length][b.length];
}

/** 正解ではないが「おしい！」と言える近さか（1文字ちがい程度） */
export function isCloseAnswer(input: string, accepted: string[]): boolean {
  const l = looseKey(input);
  if (l.length < 2) return false;
  return accepted.some((a) => {
    const k = looseKey(a);
    const d = levenshtein(l, k);
    return d > 0 && d <= (k.length >= 6 ? 2 : 1);
  });
}
