import {
  Clock,
  MapPin,
  Compass,
  Wrench,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import { CtaLink } from "@/components/integrations/cta-link";
import type { HeroProps } from "./types";

const ICONS: Record<string, LucideIcon> = {
  compass: Compass,
  wrench: Wrench,
  gauge: Gauge,
};

export function HeroSplit({ content, business, services, tier }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,color-mix(in_oklab,var(--color-primary)_14%,transparent),transparent_60%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-28">
        <div className="lg:col-span-7">
          <p className="font-heading text-xs font-medium uppercase tracking-[0.22em] text-primary">
            {business.tagline}
          </p>
          <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            {content.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {content.subhead}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaLink
              href={content.ctaPrimary.href}
              label={content.ctaPrimary.label}
              tier={tier}
              size="lg"
            />
            <CtaLink
              href={content.ctaSecondary.href}
              label={content.ctaSecondary.label}
              tier={tier}
              variant="outline"
              size="lg"
            />
          </div>

          <dl className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6 text-sm">
            <div className="flex items-center gap-2 text-foreground/80">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              <dt className="sr-only">Location</dt>
              <dd>{business.address}</dd>
            </div>
            <div className="flex items-center gap-2 text-foreground/80">
              <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
              <dt className="sr-only">Hours</dt>
              <dd>{business.hours}</dd>
            </div>
            <div className="hidden items-center gap-2 text-foreground/80 sm:flex">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
              />
              <dt className="sr-only">Availability</dt>
              <dd>Booking new clients this quarter</dd>
            </div>
          </dl>
        </div>

        <div className="relative hidden lg:col-span-5 lg:block">
          <div
            aria-hidden="true"
            className="absolute inset-0 -m-6 rounded-3xl bg-gradient-to-br from-primary/15 via-primary/5 to-transparent"
          />
          <div className="relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-[0_30px_80px_-20px_color-mix(in_oklab,var(--color-primary)_30%,transparent)]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,color-mix(in_oklab,var(--color-primary)_28%,transparent),transparent_55%),radial-gradient(circle_at_85%_85%,color-mix(in_oklab,var(--color-primary)_18%,transparent),transparent_60%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--color-border)_60%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--color-border)_60%,transparent)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30"
            />

            <div className="relative flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                What you get
              </p>
              <div className="rounded-full border border-border/70 bg-background/80 px-2.5 py-1 text-[11px] font-medium text-foreground/80 backdrop-blur">
                One system
              </div>
            </div>

            <ul className="relative mt-6 flex flex-col gap-3">
              {services.map((service, idx) => {
                const Icon = ICONS[service.icon] ?? Compass;
                return (
                  <li
                    key={service.name}
                    className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/85 p-3 backdrop-blur transition-colors hover:bg-background"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-sm font-semibold text-foreground">
                        {String(idx + 1).padStart(2, "0")} · {service.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">
                        {service.shortDesc}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="relative mt-auto flex items-end justify-between gap-4 pt-6">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {business.address}
                </p>
                <p className="mt-1 font-heading text-sm font-semibold text-foreground">
                  {business.tagline}
                </p>
              </div>
              <div className="rounded-full border border-border/70 bg-background/80 px-3 py-1 text-xs font-medium text-foreground/80 backdrop-blur">
                Est. {new Date().getFullYear()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
