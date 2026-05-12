import { HERO_VARIANTS, type HeroVariant } from "@/components/sections/hero";
import {
  SERVICE_GRID_VARIANTS,
  type ServiceGridVariant,
} from "@/components/sections/service-grid";
import { Testimonials } from "@/components/sections/testimonials/testimonials-default";
import { CTA } from "@/components/sections/cta/cta-default";
import { content } from "@/lib/content";

export default function HomePage() {
  const Hero = HERO_VARIANTS[content.componentVariants.hero as HeroVariant];
  const ServiceGrid =
    SERVICE_GRID_VARIANTS[
      content.componentVariants.serviceGrid as ServiceGridVariant
    ];

  return (
    <>
      <Hero
        content={content.hero}
        business={content.business}
        services={content.services}
        tier={content.tier}
        bento={content.bento}
      />
      <ServiceGrid
        services={content.services}
        sectionCopy={content.sectionCopy.serviceGrid}
      />
      <Testimonials items={content.testimonials} />
      <CTA cta={content.cta} tier={content.tier} />
    </>
  );
}
