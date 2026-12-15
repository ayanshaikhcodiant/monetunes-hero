import { useRef, useState, type FormEvent } from "react";
import type { Scan } from "../../hooks/useScan";
import { parseArtistQuery } from "../../lib/parseArtistQuery";
import { Button } from "../ui/Button";

type Props = {
  scan: Scan;
  onSearch: (label: string) => void;
  onReset: () => void;
};

export function RoyaltySearch({ scan, onSearch, onReset }: Props) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scanning = scan.status === "scanning";

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (scanning) return;
    const query = parseArtistQuery(value);
    if (!query.ok) {
      setError(query.error);
      onReset();
      inputRef.current?.focus();
      return;
    }
    setError(null);
    onSearch(query.label);
  }

  function handleChange(next: string) {
    setValue(next);
    if (error && parseArtistQuery(next).ok) setError(null);
    if (scan.status !== "idle") onReset();
  }

  return (
    <form role="search" noValidate onSubmit={handleSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
        <div className="relative flex-1">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 fill-none stroke-ink-muted stroke-2">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(event) => handleChange(event.target.value)}
            placeholder="Artist name or Spotify link"
            aria-label="Artist name or Spotify link"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "search-error" : undefined}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
            maxLength={300}
            className={`h-12 w-full rounded-sm border bg-surface pr-4 pl-11 text-ink transition-colors placeholder:text-ink-muted ${error ? "border-brand-text" : "border-ink/40 hover:border-ink/60"}`}
          />
        </div>
        <Button type="submit" size="lg" aria-disabled={scanning} className="min-w-44">
          {scanning ? "Scanning…" : "Find my royalties"}
        </Button>
      </div>

      {error && (
        <p id="search-error" role="alert" className="mt-3 text-sm leading-relaxed text-brand-text">{error}</p>
      )}
    </form>
  );
}
