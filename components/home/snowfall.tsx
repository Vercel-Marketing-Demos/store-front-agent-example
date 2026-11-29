// A light, slow snowfall for the winter hero. Positions come from a fixed list so the server and
// client render the same thing. The animation lives in app/globals.css (.snowflake) and stops
// under prefers-reduced-motion.
const FLAKES: [left: number, size: number, duration: number, delay: number][] = [
  [3, 6, 19, 0],
  [9, 4, 23, 7],
  [15, 5, 21, 3],
  [22, 3, 26, 12],
  [28, 6, 18, 5],
  [34, 4, 24, 15],
  [41, 5, 20, 9],
  [47, 3, 27, 2],
  [53, 6, 22, 13],
  [59, 4, 19, 6],
  [64, 5, 25, 1],
  [70, 3, 21, 16],
  [76, 6, 23, 8],
  [82, 4, 20, 11],
  [88, 5, 26, 4],
  [94, 3, 22, 14],
];

export function Snowfall({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none overflow-hidden ${className ?? ""}`}>
      {FLAKES.map(([left, size, duration, delay]) => (
        <span
          key={left}
          className="snowflake absolute top-0 rounded-full bg-frost opacity-80"
          style={{
            left: `${left}%`,
            width: size,
            height: size,
            animationDuration: `${duration}s`,
            animationDelay: `-${delay}s`,
          }}
        />
      ))}
    </div>
  );
}
