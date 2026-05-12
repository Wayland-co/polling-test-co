import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import type { Tier } from "@/lib/content";
import {
  getCalcomEventType,
  getCalcomUrl,
  getCalcomUsername,
  isCalcomEnabled,
} from "@/lib/integrations/calcom";
import { CalcomButton } from "@/components/integrations/calcom-button";

type ButtonVariant = ComponentProps<typeof Button>["variant"];
type ButtonSize = ComponentProps<typeof Button>["size"];

type CtaLinkProps = {
  href: string;
  label: string;
  tier: Tier;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  linkClassName?: string;
  children?: ReactNode;
};

const CALCOM_SENTINEL = "calcom";

export function CtaLink({
  href,
  label,
  tier,
  variant,
  size,
  className,
  linkClassName,
  children,
}: CtaLinkProps) {
  if (href === CALCOM_SENTINEL) {
    if (!isCalcomEnabled()) {
      return (
        <Button asChild variant={variant} size={size} className={className}>
          <Link href="/contact" className={linkClassName}>
            {children ?? label}
          </Link>
        </Button>
      );
    }
    if (tier !== "foundation") {
      const username = getCalcomUsername();
      const eventType = getCalcomEventType();
      if (username) {
        return (
          <CalcomButton
            username={username}
            eventType={eventType}
            variant={variant}
            size={size}
            className={className}
          >
            {children ?? label}
          </CalcomButton>
        );
      }
    }
    const calUrl = getCalcomUrl();
    return (
      <Button asChild variant={variant} size={size} className={className}>
        <Link href={calUrl ?? "/contact"} className={linkClassName}>
          {children ?? label}
        </Link>
      </Button>
    );
  }

  return (
    <Button asChild variant={variant} size={size} className={className}>
      <Link href={href} className={linkClassName}>
        {children ?? label}
      </Link>
    </Button>
  );
}
