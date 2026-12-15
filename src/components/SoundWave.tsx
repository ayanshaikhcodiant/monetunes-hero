import type { CSSProperties } from "react";

const BARS = Array.from({ length: 96 }, (_, i) => {
  const swell = 0.55 + 0.45 * Math.sin(i * 0.17 + 0.6);
  const detail = 0.5 + 0.5 * Math.sin(i * 1.9) * Math.cos(i * 0.73);
  return {
    height: 0.16 + 0.84 * swell * detail,
    duration: 1.5 + ((i * 7) % 11) * 0.13,
    rise: Math.abs(i - 47.5) * 0.012,
  };
});

export function SoundWave() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-1/2 flex h-36 w-screen -translate-x-1/2 items-end gap-1 opacity-30 mask-t-from-10% md:h-44 md:gap-1.5"
    >
      {BARS.map((bar, i) => (
        <span
          key={i}
          className={`h-full flex-1 origin-bottom animate-bar-rise ${i % 2 ? "max-sm:hidden" : ""}`}
          style={{ animationDelay: `${0.3 + bar.rise}s` }}
        >
          <span
            className="block h-full origin-bottom animate-bar rounded-t-xs bg-brand"
            style={{ "--bar": bar.height.toFixed(3), animationDuration: `${bar.duration}s`, animationDelay: `${-i * 0.21}s` } as CSSProperties}
          />
        </span>
      ))}
    </div>
  );
}
