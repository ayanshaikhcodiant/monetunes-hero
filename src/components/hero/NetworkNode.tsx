import type { CSSProperties } from "react";
import { motion } from "motion/react";
import type { SocietyNode } from "../../data/societies";
import { introDelay, NODE_SIZE, percent, pulseTiming, VIEW } from "./networkLayout";

type Props = {
  node: SocietyNode;
  index: number;
  idle: boolean;
  lit: boolean;
  onActivate: () => void;
  onLeave: () => void;
};

export function NetworkNode({ node, index, idle, lit, onActivate, onLeave }: Props) {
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
