import { Button } from "./Button";

const NAV_ITEMS = ["Pricing", "Partners", "How it works", "Blog"];

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-10">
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
        <Button variant="outline" className="ml-auto cursor-default">Sign up</Button>
      </div>
    </header>
  );
}
