# ✨ ディズニーキャラクタークイズ

画像素材なしで遊べる、ポップなキャラクタークイズ Web アプリです。
Next.js (App Router) + TypeScript + Tailwind CSS v4 + Lucide React で作っています。

## モード

| モード | 難易度 | 回答形式 | 問題数 |
| --- | --- | --- | --- |
| 🐭 しょうくんモード | かんたん（超有名キャラ） | 4択ボタン | 全10問（21問からランダム） |
| 👑 はなちゃんモード | 激ムズ（手下・サブキャラ） | テキスト入力（3回まで挑戦可・ヒント2段階・パス） | 全10問（24問からランダム） |

- ハイスコアはモードごとに `localStorage` に保存されます。
- 記述式は表記ゆれを吸収します：ひらがな/カタカナ、全角/半角、中黒・スペース、`＆`/`&`/`と`、ヴ/ブ、長音の有無。1〜2文字違いなら「おしい！」と教えてくれます。

## 起動

```bash
npm install
npm run dev      # http://localhost:3000
```

本番ビルド：

```bash
npm run build && npm run start
```

Vercel にリポジトリをインポートすれば、設定なしでそのままデプロイできます（静的ページとして出力されます）。

## ディレクトリ構成

```
app/
  layout.tsx        共通レイアウト（星空背景）
  page.tsx          画面遷移（タイトル → クイズ → リザルト）
  globals.css       Tailwind テーマ・アニメーション
components/
  TitleScreen.tsx   タイトル・モード選択・ハイスコア
  QuizScreen.tsx    出題・スコア・進捗
  ChoiceAnswer.tsx  4択ボタン
  TextAnswer.tsx    記述式入力・ヒント・パス
  Explanation.tsx   正解/不正解と豆知識
  ResultScreen.tsx  結果・称号・ふりかえり
  Confetti.tsx      紙吹雪エフェクト
  StarryBackground.tsx
data/
  quizzes.ts        ★問題データ（ここを編集して問題を追加）
lib/
  normalize.ts      表記ゆれ吸収・答え合わせ
  storage.ts        ハイスコア保存
  shuffle.ts / types.ts
```

## 問題の追加

`data/quizzes.ts` の `EASY_QUIZZES` / `HARD_QUIZZES` にオブジェクトを足すだけです。
記述式の `acceptableAnswers` には、表記ゆれ以外の別名（愛称・語順違いなど）だけ書けば OK です。
