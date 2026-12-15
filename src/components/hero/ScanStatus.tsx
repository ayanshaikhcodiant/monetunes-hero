import { AnimatePresence, motion } from "motion/react";
import type { Scan } from "../../hooks/useScan";

export function ScanStatus({ scan }: { scan: Scan }) {
  return (
    <div role="status" className="mt-5 min-h-12 max-w-xl text-sm leading-relaxed text-ink-muted">
      <AnimatePresence mode="wait">
        {scan.status !== "idle" && (
          <motion.p
            key={scan.status}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {scan.status === "scanning" ? (
              <>Showing how a scan for <QueryLabel text={scan.label} /> works</>
            ) : (
              <>
                This is a design demo, so <QueryLabel text={scan.label} /> wasn’t really searched.
              </>
            )}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function QueryLabel({ text }: { text: string }) {
  return <span className="inline-block max-w-40 truncate align-bottom font-medium text-ink">{text}</span>;
}
