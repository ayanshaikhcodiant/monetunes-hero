export type SocietyNode = {
  id: string;
  name: string;
  territory: string;
  x: number;
  y: number;
  rail: string;
  logo?: { src: string; scale: number };
  pulse: number;
};

export const SOCIETY_NODES: SocietyNode[] = [
  { id: "prs", name: "PRS for Music", territory: "United Kingdom", x: 50, y: 50, rail: "M99.1 76.8 L190 126.5", logo: { src: "/logos/prs.png", scale: 0.4 }, pulse: 2.9 },
  { id: "gema", name: "GEMA", territory: "Germany", x: 50, y: 168, rail: "M106 168 L190 168", logo: { src: "/logos/gema.png", scale: 0.39 }, pulse: 3.5 },
  { id: "sacem", name: "SACEM", territory: "France", x: 50, y: 286, rail: "M99.1 259.2 L190 209.5", logo: { src: "/logos/sacem.png", scale: 0.52 }, pulse: 2.6 },
  { id: "ascap", name: "ASCAP", territory: "United States", x: 482, y: 50, rail: "M432.9 76.8 L342 126.5", logo: { src: "/logos/ascap.png", scale: 0.58 }, pulse: 3.2 },
  { id: "jasrac", name: "JASRAC", territory: "Japan", x: 482, y: 168, rail: "M426 168 L342 168", logo: { src: "/logos/jasrac.png", scale: 0.58 }, pulse: 2.75 },
  { id: "more", name: "200+", territory: "societies worldwide", x: 482, y: 286, rail: "M432.9 259.2 L342 209.5", pulse: 3.8 },
];

export const MARQUEE_LOGOS = [
  "AACIMH", "ABRAMUS", "ACAM", "ACDAM", "ACUM", "ADDAF",
  "AEI-GUATEMALA", "AGADU", "AKKA-LAA", "AKM", "ALBAUTOR", "AMAR",
].map((name) => ({ name, src: `/logos/${name.toLowerCase()}.webp` }));
