export type SocietyNode = {
  id: string;
  name: string;
  territory: string;
  x: number;
  y: number;
  railStart: [number, number];
  railEnd: [number, number];
  logo?: { src: string; scale: number };
  pulse: number;
};

export const SOCIETY_NODES: SocietyNode[] = [
  { id: "prs", name: "PRS for Music", territory: "United Kingdom", x: 50, y: 50, railStart: [99.1, 76.8], railEnd: [190, 126.5], logo: { src: "/logos/prs.png", scale: 0.4 }, pulse: 2.9 },
  { id: "gema", name: "GEMA", territory: "Germany", x: 50, y: 168, railStart: [106, 168], railEnd: [190, 168], logo: { src: "/logos/gema.png", scale: 0.39 }, pulse: 3.5 },
  { id: "sacem", name: "SACEM", territory: "France", x: 50, y: 286, railStart: [99.1, 259.2], railEnd: [190, 209.5], logo: { src: "/logos/sacem.png", scale: 0.52 }, pulse: 2.6 },
  { id: "ascap", name: "ASCAP", territory: "United States", x: 482, y: 50, railStart: [432.9, 76.8], railEnd: [342, 126.5], logo: { src: "/logos/ascap.png", scale: 0.58 }, pulse: 3.2 },
  { id: "jasrac", name: "JASRAC", territory: "Japan", x: 482, y: 168, railStart: [426, 168], railEnd: [342, 168], logo: { src: "/logos/jasrac.png", scale: 0.58 }, pulse: 2.75 },
  { id: "more", name: "200+", territory: "societies worldwide", x: 482, y: 286, railStart: [432.9, 259.2], railEnd: [342, 209.5], pulse: 3.8 },
];

export const MARQUEE_LOGOS = [
  "AACIMH", "ABRAMUS", "ACAM", "ACDAM", "ACUM", "ADDAF",
  "AEI-GUATEMALA", "AGADU", "AKKA-LAA", "AKM", "ALBAUTOR", "AMAR",
].map((name) => ({ name, src: `/logos/${name.toLowerCase()}.webp` }));
