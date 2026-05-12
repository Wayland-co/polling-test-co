import type { Metadata } from "next";
import {
  ABOUT_VARIANTS,
  type AboutVariant,
} from "@/components/sections/about";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: `About ${content.business.name}.`,
};

export default function AboutPage() {
  const About =
    ABOUT_VARIANTS[content.componentVariants.about as AboutVariant];

  return (
    <>
      <About
        about={content.about}
        business={content.business}
        sectionCopy={content.sectionCopy.about}
      />

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground">
            Team
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-dashed border-border bg-muted/40 p-6 text-sm text-muted-foreground">
              Team member placeholder. The CLI replaces this with real bios in
              Phase 3.
            </div>
            <div className="rounded-lg border border-dashed border-border bg-muted/40 p-6 text-sm text-muted-foreground">
              Team member placeholder. The CLI replaces this with real bios in
              Phase 3.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
