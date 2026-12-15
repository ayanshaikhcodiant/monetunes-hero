import { useState } from "react";
import { motion, type Variants } from "motion/react";
import { SOCIETY_NODES } from "../data/societies";
import { useScan } from "../hooks/useScan";
import { Button } from "./Button";
import { RoyaltySearch } from "./RoyaltySearch";
import { ScanStatus } from "./ScanStatus";
import { SocietyMarquee } from "./SocietyMarquee";
import { SocietyNetwork } from "./SocietyNetwork";
import { SoundWave } from "./SoundWave";

const copy: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.08 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  const { scan, start, reset } = useScan(SOCIETY_NODES.length);
  const [paused, setPaused] = useState(false);

  return (
    <section aria-labelledby="hero-title" data-paused={paused} className="flex min-h-dvh flex-col overflow-hidden pt-16">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6">
        <div className="relative isolate grid flex-1 content-center items-center gap-x-10 gap-y-6 py-12 md:grid-cols-2 md:py-16 xl:gap-x-16">
          <div className="absolute inset-0 -z-10">
            <SoundWave />
          </div>

          <motion.div variants={copy} initial="hidden" animate="shown" className="min-w-0">
            <h1 id="hero-title" className="max-w-2xl text-[clamp(2.25rem,12.3vw,3rem)] leading-[0.98] font-extrabold tracking-tight text-balance lg:text-6xl xl:text-7xl">
              Find royalties you’re <Owed />.
            </h1>
            <motion.p variants={rise} className="mt-6 max-w-[48ch] text-base leading-relaxed text-ink-muted md:mt-7 md:text-lg">
              Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.
            </motion.p>
            <motion.div variants={rise} className="mt-8 max-w-xl">
              <RoyaltySearch scan={scan} onSearch={start} onReset={reset} />
            </motion.div>
            <motion.div variants={rise} className="mt-6 flex flex-wrap items-center gap-3">
              <span className="text-sm text-ink-muted">Label, publisher or manager?</span>
              <Button variant="outline" className="cursor-default">Book a demo</Button>
            </motion.div>
            <ScanStatus scan={scan} />
          </motion.div>

          <SocietyNetwork scan={scan} />
        </div>

        <SocietyMarquee paused={paused} onTogglePause={() => setPaused((value) => !value)} />
      </div>
    </section>
  );
}

function Owed() {
  return (
    <span className="relative inline-block text-brand">
      owed
      <motion.svg
        viewBox="0 0 200 20"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="absolute top-[98%] left-0 h-[0.16em] w-full overflow-visible"
        initial={{ clipPath: "inset(-50% 100% -50% 0%)" }}
        animate={{ clipPath: "inset(-50% -2% -50% 0%)" }}
        transition={{ duration: 0.9, delay: 0.5, ease: "easeInOut" }}
      >
        <path
          d="M2 10 H40 L48 4 L57 16 L66 1 L76 19 L86 3 L95 15 L103 7 L110 10 H198"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </motion.svg>
    </span>
  );
}
