import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SOCIETY_NODES } from "../../data/societies";
import type { Scan } from "../../hooks/useScan";
import { CentreTile } from "./CentreTile";
import { NetworkNode } from "./NetworkNode";
import { introDelay, pulseTiming, railPath, railPosition, VIEW } from "./networkLayout";

export function SocietyNetwork({ scan }: { scan: Scan }) {
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const idle = scan.status === "idle";
  const scanning = scan.status === "scanning";
  const reached = scanning ? scan.step + 1 : scan.status === "done" ? SOCIETY_NODES.length : 0;
  const current = scanning
    ? SOCIETY_NODES[scan.step]
    : SOCIETY_NODES.find((node) => node.id === focusedId);

  return (
    <div
      role="group"
      aria-label="Collection societies Monetunes collects from"
      className="relative mx-auto aspect-[532/336] w-full max-w-[640px]"
    >
      <svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} fill="none" aria-hidden="true" className="absolute inset-0 size-full">
        {SOCIETY_NODES.map((node, index) => {
          const lit = index < reached || node.id === current?.id;
          return (
            <g key={node.id}>
              <motion.path
                d={railPath(node)}
                strokeWidth={lit ? 2.5 : 1.5}
                strokeLinecap="round"
                className={`transition-[stroke] duration-300 ${lit ? "stroke-brand" : "stroke-ink/25"}`}
                initial={{ pathLength: 0, pathOffset: 1 }}
                animate={{ pathLength: 1, pathOffset: 0 }}
                transition={{ duration: 0.7, delay: introDelay(index), ease: "easeOut" }}
              />
              <motion.path
                d={railPath(node)}
                strokeWidth={3}
                strokeLinecap="round"
                className="stroke-brand"
                initial={{ pathLength: 0, pathOffset: 1, opacity: 0 }}
                animate={{ pathLength: 1, pathOffset: 0, opacity: [0, 1, 1, 0] }}
                transition={{ duration: 0.9, delay: introDelay(index), ease: "easeOut" }}
              />
            </g>
          );
        })}
      </svg>

      {idle && SOCIETY_NODES.map((node, index) => (
        <div
          key={node.id}
          aria-hidden="true"
          className="absolute -mt-px h-0.5 origin-left sm:-mt-[1.5px] sm:h-[3px] overflow-hidden rounded-full"
          style={{ ...railPosition(node), ...pulseTiming(node, index) }}
        >
          <div className="h-full w-[38%] animate-comet bg-linear-to-r from-transparent to-brand" />
        </div>
      ))}

      <CentreTile progress={reached / SOCIETY_NODES.length} idle={idle} />

      {SOCIETY_NODES.map((node, index) => (
        <NetworkNode
          key={node.id}
          node={node}
          index={index}
          idle={idle}
          lit={index < reached || node.id === current?.id}
          onActivate={() => setFocusedId(node.id)}
          onLeave={() => setFocusedId((id) => (id === node.id ? null : id))}
        />
      ))}

      <div className="absolute bottom-0 left-1/2 flex h-[24%] w-[56%] -translate-x-1/2 items-center justify-center text-center text-xs leading-snug sm:text-sm md:text-xs lg:text-sm">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={current?.id ?? scan.status}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.12 }}
            className="text-balance text-ink-muted"
          >
            {current ? (
              <>
                <span className="block font-semibold text-ink">{current.name}</span>
                {current.territory}
              </>
            ) : scan.status === "done" ? (
              "Every society, one place"
            ) : (
              "Pick a society to see where it’s based"
            )}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
