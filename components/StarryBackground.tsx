/** きらきら星の背景（決定的な配置なのでSSRとクライアントで一致します） */
const STARS = Array.from({ length: 45 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
  return {
    left: `${(r(1) * 100).toFixed(2)}%`,
    top: `${(r(2) * 100).toFixed(2)}%`,
    size: 2 + Math.round(r(3) * 3),
    delay: `${(r(4) * 3).toFixed(2)}s`,
    duration: `${(1.8 + r(5) * 2.5).toFixed(2)}s`,
  };
});

export default function StarryBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {STARS.map((s, i) => (
        <span
          key={i}
          className="absolute animate-twinkle rounded-full bg-white shadow-[0_0_6px_2px_rgba(255,255,255,0.6)]"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 select-none text-[9rem] opacity-[0.07] sm:text-[12rem]">
        🏰
      </div>
    </div>
  );
}
