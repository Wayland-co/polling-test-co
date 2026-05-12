import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortfolioGallery } from "@/components/sections/portfolio";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: "Portfolio",
  description: `Selected work from ${content.business.name}.`,
};

export default function PortfolioPage() {
  if (content.portfolio.length === 0) {
    notFound();
  }

  return <PortfolioGallery items={content.portfolio} />;
}
