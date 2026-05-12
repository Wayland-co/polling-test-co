import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Wrench, Gauge, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { content } from "@/lib/content";

const ICONS: Record<string, LucideIcon> = {
  compass: Compass,
  wrench: Wrench,
  gauge: Gauge,
};

export const metadata: Metadata = {
  title: "Services",
  description: `${content.business.name} — services, scope, and how we work.`,
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Services
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {content.business.description}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {content.services.map((service) => {
              const Icon = ICONS[service.icon] ?? Compass;
              return (
                <article
                  key={service.name}
                  className="grid gap-8 border-b border-border pb-16 last:border-0 last:pb-0 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-10"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                      {service.name}
                    </h2>
                    <p className="mt-3 text-base text-muted-foreground sm:text-lg">
                      {service.shortDesc}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-foreground/90">
                      {service.longDesc}
                    </p>
                  </div>
                  <div className="md:pt-2">
                    <Button asChild>
                      <Link href="/contact">Talk about {service.name}</Link>
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
