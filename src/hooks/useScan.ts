import { useCallback, useEffect, useState } from "react";

export type Scan =
  | { status: "idle" }
  | { status: "scanning"; label: string; step: number }
  | { status: "done"; label: string };

const STEP_MS = 480;

export function useScan(totalSteps: number) {
  const [scan, setScan] = useState<Scan>({ status: "idle" });

  useEffect(() => {
    if (scan.status !== "scanning") return;
    const timer = setTimeout(() => {
      setScan(
        scan.step + 1 < totalSteps
          ? { ...scan, step: scan.step + 1 }
          : { status: "done", label: scan.label },
      );
    }, STEP_MS);
    return () => clearTimeout(timer);
  }, [scan, totalSteps]);

  const start = useCallback(
    (label: string) => setScan({ status: "scanning", label, step: 0 }),
    [],
  );
  const reset = useCallback(() => setScan({ status: "idle" }), []);

  return { scan, start, reset };
}
