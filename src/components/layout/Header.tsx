import { NAV_ITEMS } from "../../data/navigation";
import { Button } from "../ui/Button";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-10 bg-canvas md:absolute md:bg-transparent">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-6">
        <a href="/" className="shrink-0">
          <img src="/logos/monetunes.png" alt="Monetunes" width={150} height={28} className="h-6 w-auto sm:h-7" />
        </a>
        <nav aria-label="Main" className="hidden md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item}
              className="cursor-default px-3 py-2 text-sm font-medium whitespace-nowrap text-ink-muted transition-colors duration-150 hover:text-ink"
            >
              {item}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Button variant="outline" className="cursor-default">Sign up</Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
