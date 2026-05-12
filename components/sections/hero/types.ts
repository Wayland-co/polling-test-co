import type { Content, Tier } from "@/lib/content";

export type BentoTile = {
  label: string;
  description?: string;
  icon?: string;
};

export type HeroProps = {
  content: Content["hero"];
  business: Content["business"];
  services: Content["services"];
  tier: Tier;
  bento?: readonly BentoTile[];
};
