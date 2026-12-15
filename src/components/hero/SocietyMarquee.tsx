import { MARQUEE_LOGOS } from "../../data/societies";

export function SocietyMarquee() {
  return (
    <div className="border-t border-ink/10 pt-7 pb-8 md:pb-10">
      <h2 className="text-sm text-ink-muted">We reconcile across 200+ societies</h2>
      <div className="group mt-4 cursor-pause overflow-hidden mask-x-from-85%">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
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
