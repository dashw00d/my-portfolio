export type PlaytestStatus = "live" | "coming-soon";

export interface Playtest {
  schema: number;
  slug: string;
  title: string;
  status?: PlaytestStatus;
  comingSoonNote?: string;
  tagline: string;
  blurb: string;
  genre: string;
  accent: string;
  facts: string[];
  needs: string[];
  hero: string;
  logo?: string;
  og: string;
  shots: string[];
  listed: boolean;
  downloadBase?: string;
  windowsFile?: string;
  linuxFile?: string;
  linuxBin?: string;
}

export const isComingSoon = (item: Playtest): boolean =>
  item.status === "coming-soon" || !item.downloadBase;

const modules = import.meta.glob<{ default?: Playtest } & Partial<Playtest>>(
  "../data/playtests/*.json",
  { eager: true }
);

export const playtests: Playtest[] = Object.values(modules)
  .map((mod) => (mod.default ?? mod) as Playtest)
  .filter((item) => Boolean(item && item.slug))
  .sort((a, b) => a.title.localeCompare(b.title));

export const listedPlaytests: Playtest[] = playtests.filter((item) => item.listed);
