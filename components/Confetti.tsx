"use client";

import { useMemo } from "react";

const COLORS = ["#ffd34d", "#f472b6", "#60a5fa", "#a78bfa", "#34d399", "#fb923c", "#ffffff"];
const SHAPES = ["⭐", "✨", "💖", "", "", "", ""];

/** 正解時の紙吹雪エフェクト */
export default function Confetti({ count = 60 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        duration: 1.8 + Math.random() * 1.4,
        drift: (Math.random() - 0.5) * 200,
        spin: (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 720),
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
        w: 6 + Math.random() * 8,
        h: 8 + Math.random() * 10,
      })),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 animate-confetti"
          style={
            {
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              "--drift": `${p.drift}px`,
              "--spin": `${p.spin}deg`,
            } as React.CSSProperties
          }
        >
          {p.shape ? (
            <span className="text-xl">{p.shape}</span>
          ) : (
            <span className="block rounded-sm" style={{ width: p.w, height: p.h, background: p.color }} />
          )}
        </span>
      ))}
    </div>
  );
}
