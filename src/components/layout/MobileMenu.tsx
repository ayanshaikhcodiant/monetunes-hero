import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_ITEMS, USE_CASES } from "../../data/navigation";
import { Button } from "../ui/Button";

const BAR = "absolute left-0 h-0.5 w-6 rounded-full bg-ink transition duration-200";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const main = document.querySelector("main");
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };

    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);

    return () => {
      document.body.style.overflow = "";
      main?.removeAttribute("inert");
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
        className="relative z-30 -mr-2.5 grid size-11 place-items-center rounded-sm"
      >
        <span aria-hidden="true" className="relative block h-4 w-6">
          <span className={`${BAR} top-0 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`${BAR} top-[7px] ${open ? "opacity-0" : ""}`} />
          <span className={`${BAR} top-3.5 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed inset-x-0 top-16 bottom-0 z-20 flex flex-col overflow-y-auto overscroll-contain border-t border-ink/10 bg-canvas px-6 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
          >
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item}>
                  <button type="button" onClick={close} className="w-full py-3 text-left text-xl font-semibold">
                    {item}
                  </button>
                </li>
              ))}
              <li>
                <button type="button" onClick={close} className="w-full py-3 text-left text-xl font-semibold text-brand-text">
                  Free royalty calculator
                </button>
              </li>
            </ul>

            <h2 className="mt-4 border-t border-ink/10 pt-5 text-sm text-ink-muted">Use cases</h2>
            <ul className="mt-1 grid grid-cols-2 gap-x-4">
              {USE_CASES.map((item) => (
                <li key={item}>
                  <button type="button" onClick={close} className="min-h-11 w-full py-2 text-left">
                    {item}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-auto flex gap-3 pt-6">
              <Button size="lg" onClick={close} className="flex-1">Book a demo</Button>
              <Button size="lg" variant="outline" onClick={close} className="flex-1">Sign in</Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
