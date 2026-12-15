import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SOCIETY_NODES, type SocietyNode } from "../data/societies";
import type { Scan } from "../hooks/useScan";

const VIEW = { width: 532, height: 336 };
const NODE_SIZE = 96;
const introDelay = (index: number) => 0.45 + index * 0.1;
const pulseTiming = (node: SocietyNode, index: number) =>
  ({ "--pulse": `${node.pulse}s`, "--delay": `${1.5 + index * 0.4}s` }) as CSSProperties;
const percent = (value: number, total: number) => `${(value / total) * 100}%`;

const railPath = ({ railStart, railEnd }: SocietyNode) => `M${railStart.join(" ")} L${railEnd.join(" ")}`;

function railPosition({ railStart: [x1, y1], railEnd: [x2, y2] }: SocietyNode): CSSProperties {
  return {
    left: percent(x1, VIEW.width),
    top: percent(y1, VIEW.height),
    width: percent(Math.hypot(x2 - x1, y2 - y1), VIEW.width),
    rotate: `${Math.atan2(y2 - y1, x2 - x1)}rad`,
  };
}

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
        <Node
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

type NodeProps = {
  node: SocietyNode;
  index: number;
  idle: boolean;
  lit: boolean;
  onActivate: () => void;
  onLeave: () => void;
};

function Node({ node, index, idle, lit, onActivate, onLeave }: NodeProps) {
  return (
    <motion.button
      type="button"
      aria-label={`${node.name}, ${node.territory}`}
      onPointerEnter={onActivate}
      onPointerLeave={(event) => event.pointerType === "mouse" && onLeave()}
      onFocus={onActivate}
      onBlur={onLeave}
      onClick={onActivate}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 22, delay: introDelay(index) + 0.15 }}
      className={`absolute grid aspect-square place-items-center rounded-full border transition-colors duration-300 ${lit ? "border-brand bg-brand/15" : "border-ink/20 bg-surface"}`}
      style={{
        width: percent(NODE_SIZE, VIEW.width),
        left: percent(node.x - NODE_SIZE / 2, VIEW.width),
        top: percent(node.y - NODE_SIZE / 2, VIEW.height),
      }}
    >
      <span
        aria-hidden="true"
        className="absolute -inset-px animate-ignite rounded-full border-2 border-brand bg-brand/30"
        style={{ "--delay": `${introDelay(index) + 0.35}s` } as CSSProperties}
      />
      {idle && (
        <span aria-hidden="true" className="absolute -inset-px animate-depart rounded-full border-2 border-brand bg-brand/10" style={pulseTiming(node, index)} />
      )}
      {node.logo ? (
        <img src={node.logo.src} alt="" width={256} height={256} className="relative h-auto" style={{ width: `${node.logo.scale * 100}%` }} />
      ) : (
        <span className={`relative text-base font-bold tracking-tight transition-colors sm:text-2xl md:text-base lg:text-2xl ${lit ? "text-ink" : "text-brand-text"}`}>{node.name}</span>
      )}
    </motion.button>
  );
}

function CentreTile({ progress, idle }: { progress: number; idle: boolean }) {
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
