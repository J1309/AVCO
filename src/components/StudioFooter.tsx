"use client";

import FruitStickerFooter from "@/components/ui/fruit-sticker-footer";
import { COMMERCIALS, type CommercialSpot } from "@/data/commercials";
import type { DrawerKind } from "@/components/Drawers";

interface StudioFooterProps {
  onPlaySpot: (spot: CommercialSpot) => void;
  onOpenDrawer: (kind: DrawerKind) => void;
}

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/channel/UCwAPilW-SW69l56bLIk59aA";

export function StudioFooter({ onPlaySpot, onOpenDrawer }: StudioFooterProps) {
  const handleLinkClick = (_label: string, href?: string) => {
    if (href === "#drawer:archive") {
      onOpenDrawer("archive");
    } else if (href === "#drawer:disclosure") {
      onOpenDrawer("disclosure");
    } else if (href === "#drawer:concept") {
      onOpenDrawer("concept");
    } else if (href === "#action:flagship") {
      onPlaySpot(COMMERCIALS[0]);
    }
  };

  return (
    <FruitStickerFooter
      id="contact"
      headline="Let's roll,"
      farewells={["action!", "faster!", "live!", "cut!", "cheers!"]}
      lines={[
        "Scan once in two minutes. Broadcast commercials delivered in 5 to 10 business days.",
        "Rhode Island · 4K ProRes 422 HQ · CALM Act Broadcast Finishing.",
      ]}
      email="info@aivideos.co"
      links={[
        { label: "Watch Flagship Reel", href: "#action:flagship" },
        { label: `All ${COMMERCIALS.length} Spots`, href: "#drawer:archive" },
        { label: "AI Disclosure & FAQ", href: "#drawer:disclosure" },
        { label: "YouTube", href: YOUTUBE_CHANNEL_URL, external: true },
        { label: "Concept Notes", href: "#drawer:concept" },
      ]}
      name="aivideos.co · Rhode Island"
      year={2026}
      accent="var(--tokens--primary)"
      ink="var(--tokens--text-primary)"
      muted="var(--tokens--text-tertiary)"
      background="var(--tokens--surface)"
      fontSans="var(--font-heading)"
      height="84svh"
      stickers={[
        { badge: "clapper", x: 1.5, y: 66, size: 0.9, rotate: -8, color: "#fffa8d" },
        { badge: "camera", x: 10.5, y: 98, size: 0.74, rotate: 10, color: "#eceae0" },
        {
          badge: "reel",
          x: 63,
          y: -28,
          size: 0.66,
          rotate: -9,
          shape: "oval",
          behind: true,
          color: "#e4f2d8",
        },
        { badge: "shield", x: 99, y: 84, size: 0.6, rotate: 6, shape: "oval", color: "#dff3ec" },
      ]}
      brandSlot={
        <a
          href="#top"
          aria-label="aivideos.co home"
          className="inline-flex items-center font-bold uppercase tracking-[-0.02em] text-[17px]"
          style={{ fontFamily: "var(--font-logo)", color: "var(--tokens--text-primary)" }}
        >
          aivideos.co
        </a>
      }
      onLinkClick={handleLinkClick}
    />
  );
}
