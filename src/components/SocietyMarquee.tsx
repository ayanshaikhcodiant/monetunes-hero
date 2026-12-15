import { MARQUEE_LOGOS } from "../data/societies";

type Props = { paused: boolean; onTogglePause: () => void };

export function SocietyMarquee({ paused, onTogglePause }: Props) {
  return (
    <div className="border-t border-ink/10 pt-6 pb-8 md:pb-10">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-sm text-ink-muted">We reconcile across 200+ societies</h2>
        <button
          type="button"
          onClick={onTogglePause}
          aria-label={paused ? "Play animations" : "Pause animations"}
          className="-mr-2 grid size-9 place-items-center rounded-sm text-ink-muted transition-colors hover:text-ink"
        >
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 fill-current">
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
          </svg>
        </button>
      </div>

      <div className="mt-3 overflow-hidden mask-x-from-85%">
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          <LogoRow />
          <LogoRow duplicate />
        </div>
      </div>
    </div>
  );
}

function LogoRow({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul aria-hidden={duplicate || undefined} className="flex">
      {MARQUEE_LOGOS.map((logo) => (
        <li key={logo.name} className="flex h-16 w-36 items-center justify-center md:h-20 md:w-44">
          <img
            src={logo.src}
            alt={duplicate ? "" : logo.name}
            decoding="async"
            className="max-h-full max-w-full object-contain opacity-70 brightness-0 invert"
          />
        </li>
      ))}
    </ul>
  );
}
