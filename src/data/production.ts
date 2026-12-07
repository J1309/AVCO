import { COMMERCIALS } from "@/data/commercials";

export interface StickyServiceItem {
  id: "premier" | "express" | "characters" | "enterprise";
  title: string;
  yellowTag: string;
  turnaround: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface ProofCardItem {
  id: string;
  quote: string;
  label: string;
  sublabel: string;
  thumb: string;
  thumbAlt: string;
}

/**
 * 4 sticky-scrolled studio services in the minimal "Why work with us" deck.
 */
export const STICKY_SERVICES: StickyServiceItem[] = [
  {
    id: "premier",
    title: "Premier Spots",
    yellowTag: "5-10 Business Days / 4K ProRes 422 HQ + Scripting",
    turnaround: "5-10 business days",
    detail: "Broadcast television and CTV spots built to replace $25K-$100K traditional shoots.",
    image: "/images/studio/stage-scan.jpg",
    imageAlt: "Two-minute talent capture studio stage",
  },
  {
    id: "express",
    title: "Express 48h",
    yellowTag: "48 Hours / Repeatable Monthly Social & Ad Runs",
    turnaround: "48 hours",
    detail: "Fast-turn seasonal offers and vertical social campaigns rendered from your saved scan.",
    image: "/images/studio/stage-direct.jpg",
    imageAlt: "Creative director color grading suite",
  },
  {
    id: "characters",
    title: "Brand Characters",
    yellowTag: "100% Brand-Owned Animated Hosts & Presenters",
    turnaround: "5-7 business days",
    detail: "Original animated spokespeople or licensed presenters when founders prefer staying off camera.",
    image: "/images/studio/stage-render.jpg",
    imageAlt: "Volumetric tungsten soundstage beams",
  },
  {
    id: "enterprise",
    title: "Enterprise Scale",
    yellowTag: "Multi-Market Localized Batches / Custom SLA",
    turnaround: "Custom SLA",
    detail: "City, branch, and dealer-group commercial variants rendered cleanly from one master session.",
    image: "/images/studio/stage-deliver.jpg",
    imageAlt: "Cinema mastering desk with warm copper flare",
  },
];

/**
 * 8 factual Proof, Broadcast Spec & AI Ethics cards in the 4-column grid.
 */
export const STUDIO_PROOF_CARDS: ProofCardItem[] = [
  {
    id: "turnaround",
    quote:
      "Traditional production houses average 6 to 8 weeks for casting, location permits, shoot days, and post. Premier commercial spots ship in 5 to 10 business days.",
    label: "5-10 Business Days",
    sublabel: "Premier Commercials",
    thumb: "/images/studio/stage-scan.jpg",
    thumbAlt: "Studio talent lighting setup",
  },
  {
    id: "economics",
    quote:
      "Replacing a $25K to $100K shoot day does not mean settling for web demos. Every commercial is scripted, directed, colored, and sound-designed by humans.",
    label: "Human Direction",
    sublabel: "Broadcast Economics",
    thumb: "/images/studio/stage-direct.jpg",
    thumbAlt: "Director monitor suite",
  },
  {
    id: "express-cadence",
    quote:
      "Once your baseline two-minute capture is locked, Express monthly campaigns turn around in 48 hours across 16:9, 9:16, 4:5, and 1:1 aspect crops.",
    label: "48-Hour Express",
    sublabel: "Multi-Format Output",
    thumb: "/images/studio/stage-render.jpg",
    thumbAlt: "Commercial lighting soundstage",
  },
  {
    id: "broadcast-specs",
    quote:
      "Ready for local television and connected TV traffic desks: Apple ProRes 422 HQ, 4K UHD or 1080p, CALM Act -24 LKFS audio loudness, and SCC closed captions.",
    label: "ProRes 422 HQ",
    sublabel: "CALM Act Compliant",
    thumb: "/images/studio/stage-deliver.jpg",
    thumbAlt: "Cinema mastering hardware",
  },
  {
    id: "likeness-ownership",
    quote:
      "Your face stays your property. Every real person on camera signs written likeness authorization, and your digital model is never licensed or shared with third parties.",
    label: "100% Client IP",
    sublabel: "Written Consent Only",
    thumb: COMMERCIALS[0].posterUrl,
    thumbAlt: "Flagship commercial frame",
  },
  {
    id: "zero-deepfakes",
    quote:
      "Hard red lines: zero non-consensual likenesses, zero celebrity impersonations, and zero political candidate deepfakes. FTC disclosure guidance is included on every brief.",
    label: "Zero Deepfakes",
    sublabel: "AI Ethics Policy",
    thumb: COMMERCIALS[1].posterUrl,
    thumbAlt: "Forte Law commercial still",
  },
  {
    id: "multi-scene",
    quote:
      "Put a single founder or agent inside a luxury kitchen, dealership lot, plumbing emergency, or property walkthrough without booking a single location permit.",
    label: "Scan Once",
    sublabel: "Any Set On Demand",
    thumb: COMMERCIALS[2].posterUrl,
    thumbAlt: "Property walkthrough commercial still",
  },
  {
    id: "partner-sales",
    quote:
      "Agencies and commercial sales operators can sell Express, Premier, and Enterprise production under our partner program with Net 30 payouts and perpetual renewals.",
    label: "Net 30 & Perpetual",
    sublabel: "Operator Sales Network",
    thumb: COMMERCIALS[4].posterUrl,
    thumbAlt: "Automotive dealership pitch reel still",
  },
];
