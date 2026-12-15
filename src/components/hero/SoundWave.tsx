const BAR_COUNT = 96;

const BARS = Array.from({ length: BAR_COUNT }, (_, i) => {
  const swell = 0.55 + 0.45 * Math.sin(i * 0.17 + 0.6);
  const detail = 0.5 + 0.5 * Math.sin(i * 1.9) * Math.cos(i * 0.73);
  return { index: i, height: 0.16 + 0.84 * swell * detail };
});

const LAYERS = [1.5, 2.1, 1.7, 2.4, 1.9, 2.7].map((duration, layer, all) => ({
  duration,
  delay: -layer * 0.6,
  bars: BARS.filter((bar) => (bar.index * 5 + Math.floor(bar.index / 6)) % all.length === layer),
}));

export function SoundWave() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-1/2 h-36 w-[200vw] -translate-x-1/2 animate-wave-open sm:w-screen md:h-44"
    >
      {LAYERS.map((layer) => (
        <div
          key={layer.duration}
          className="absolute inset-0 origin-bottom animate-wave will-change-transform"
          style={{ animationDuration: `${layer.duration}s`, animationDelay: `${layer.delay}s` }}
        >
          {layer.bars.map((bar) => (
            <span
              key={bar.index}
              className="absolute bottom-0 w-[0.65%] rounded-t-xs bg-brand/30"
              style={{ left: `${(bar.index / BAR_COUNT) * 100}%`, height: `${bar.height * 100}%` }}
            />
          ))}
        </div>
      ))}
      <div className="absolute inset-0 bg-linear-to-b from-canvas to-transparent to-90%" />
    </div>
  );
}
