import type { CSSProperties } from "react";
import type { SocietyNode } from "../../data/societies";

export const VIEW = { width: 532, height: 336 };
export const NODE_SIZE = 96;
export const introDelay = (index: number) => 0.45 + index * 0.1;
export const pulseTiming = (node: SocietyNode, index: number) =>
  ({ "--pulse": `${node.pulse}s`, "--delay": `${1.5 + index * 0.4}s` }) as CSSProperties;
export const percent = (value: number, total: number) => `${(value / total) * 100}%`;

export const railPath = ({ railStart, railEnd }: SocietyNode) => `M${railStart.join(" ")} L${railEnd.join(" ")}`;

export function railPosition({ railStart: [x1, y1], railEnd: [x2, y2] }: SocietyNode): CSSProperties {
  return {
    left: percent(x1, VIEW.width),
    top: percent(y1, VIEW.height),
    width: percent(Math.hypot(x2 - x1, y2 - y1), VIEW.width),
    rotate: `${Math.atan2(y2 - y1, x2 - x1)}rad`,
  };
}
