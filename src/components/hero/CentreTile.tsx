import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { SOCIETY_NODES } from "../../data/societies";
import { pulseTiming } from "./networkLayout";

export function CentreTile({ progress, idle }: { progress: number; idle: boolean }) {
  return (
    <div aria-hidden="true" className="absolute top-1/2 left-1/2 w-[24.8%] -translate-x-1/2 -translate-y-1/2">
      {[0.15, 0.4, 0.65].map((delay) => (
        <span key={delay} className="absolute inset-0 animate-shockwave rounded-[9%] border border-brand" style={{ "--delay": `${delay}s` } as CSSProperties} />
      ))}
      {idle && SOCIETY_NODES.map((node, index) => (
        <span key={node.id} className="absolute inset-0 animate-land rounded-[9%] border-2 border-brand" style={pulseTiming(node, index)} />
      ))}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative grid aspect-square place-items-center rounded-[9%] bg-brand"
      >
        <img src="/logos/mark.png" alt="" width={512} height={512} className="w-1/2 brightness-0 invert" />
      </motion.div>
      <svg viewBox="0 0 148 148" fill="none" className="absolute -top-[6%] -left-[6%] size-[112%] max-w-none">
        <motion.rect
          x="1.5" y="1.5" width="145" height="145" rx="17"
          strokeWidth="2.5"
          className="stroke-ink"
          initial={false}
          animate={{ pathLength: progress, opacity: progress > 0 ? 1 : 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}
