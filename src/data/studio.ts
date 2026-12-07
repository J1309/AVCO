export interface PipelineStage {
  id: string;
  verb: string;
  headline: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
}

export interface BroadcastPreset {
  id: "broadcast-16-9" | "vertical-9-16" | "paid-4-5" | "square-1-1";
  label: string;
  ratioLabel: string;
  aspectCss: string;
  maxWidthClass: string;
  resolution: string;
  codec: string;
  loudness: string;
  frameRate: string;
  captions: string;
  useCase: string;
  safeActionInset: string;
  safeTitleInset: string;
}

export interface ProductionPath {
  id: "premier" | "express" | "enterprise";
  name: string;
  turnaround: string;
  cadence: string;
  summary: string;
  bullets: string[];
  featured: boolean;
}

export interface ProofMetric {
  id: string;
  target: number;
  prefix?: string;
  suffix: string;
  displayOverride?: string;
  label: string;
  sublabel: string;
}

export interface EthicsPillar {
  title: string;
  contrast: string;
  body: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: "scan",
    verb: "Scan",
    headline: "Capture your likeness in two minutes.",
    description:
      "Record one short baseline session, commission a brand-owned character, or cast a licensed presenter. You never coordinate another shoot day.",
    detail: "Single session / Written likeness consent",
    image: "/images/studio/stage-scan.jpg",
    imageAlt: "Studio portrait lighting setup for a two-minute commercial talent capture session",
  },
  {
    id: "direct",
    verb: "Direct",
    headline: "Human directors shape every script and frame.",
    description:
      "Creative directors write the hook, lock shot composition, and guide performance cadence before a single final frame renders.",
    detail: "Scripting included / Human creative direction",
    image: "/images/studio/stage-direct.jpg",
    imageAlt: "Creative director reviewing commercial framing inside a dark cinema grading suite",
  },
  {
    id: "render",
    verb: "Render",
    headline: "Every location, season, and offer on demand.",
    description:
      "Place your talent inside a showroom, job site, clinic, or neighborhood street without location permits, crew travel, or weather delays.",
    detail: "Multi-scene continuity / Brand-safe assets",
    image: "/images/studio/stage-render.jpg",
    imageAlt: "Warm tungsten studio lighting beams across a dark architectural soundstage",
  },
  {
    id: "deliver",
    verb: "Deliver",
    headline: "Mastered for television and paid social at once.",
    description:
      "Color-graded, mixed to CALM Act broadcast loudness, captioned, and exported across every aspect ratio in 5 to 10 business days.",
    detail: "ProRes 422 HQ / 4K UHD / SCC Captions",
    image: "/images/studio/stage-deliver.jpg",
    imageAlt: "Anodized cinema mastering dials illuminated by warm copper optical flare",
  },
];

export const BROADCAST_PRESETS: BroadcastPreset[] = [
  {
    id: "broadcast-16-9",
    label: "Broadcast TV",
    ratioLabel: "16:9",
    aspectCss: "16 / 9",
    maxWidthClass: "max-w-[780px]",
    resolution: "3840 x 2160 UHD",
    codec: "Apple ProRes 422 HQ",
    loudness: "-24 LKFS (CALM Act)",
    frameRate: "23.976 / 29.97 fps",
    captions: "CEA-608 / SCC Sidecar",
    useCase: "Linear TV, CTV, YouTube pre-roll, and hero web films",
    safeActionInset: "5%",
    safeTitleInset: "10%",
  },
  {
    id: "vertical-9-16",
    label: "Vertical Social",
    ratioLabel: "9:16",
    aspectCss: "9 / 16",
    maxWidthClass: "max-w-[290px]",
    resolution: "1080 x 1920 Full HD",
    codec: "H.265 10-bit / ProRes",
    loudness: "-14 LUFS Stereo",
    frameRate: "23.976 / 30 fps",
    captions: "Burned-in + SRT",
    useCase: "Reels, TikTok, YouTube Shorts, and mobile paid social",
    safeActionInset: "7%",
    safeTitleInset: "14%",
  },
  {
    id: "paid-4-5",
    label: "Paid Feed",
    ratioLabel: "4:5",
    aspectCss: "4 / 5",
    maxWidthClass: "max-w-[400px]",
    resolution: "1080 x 1350",
    codec: "H.264 High / 10-bit",
    loudness: "-14 LUFS Stereo",
    frameRate: "23.976 fps",
    captions: "SRT + Styled Lower Third",
    useCase: "Meta and LinkedIn high-retention feed placements",
    safeActionInset: "6%",
    safeTitleInset: "11%",
  },
  {
    id: "square-1-1",
    label: "Square Cut",
    ratioLabel: "1:1",
    aspectCss: "1 / 1",
    maxWidthClass: "max-w-[460px]",
    resolution: "1080 x 1080",
    codec: "H.264 High Profile",
    loudness: "-14 LUFS Stereo",
    frameRate: "23.976 fps",
    captions: "SRT Sidecar",
    useCase: "Retargeting units, carousel ads, and partner embeds",
    safeActionInset: "6%",
    safeTitleInset: "11%",
  },
];

export const PRODUCTION_PATHS: ProductionPath[] = [
  {
    id: "premier",
    name: "Premier Commercial",
    turnaround: "5-10 business days",
    cadence: "Flagship spots & brand films",
    summary:
      "Full-service commercial production built to replace a $25K to $100K traditional shoot without sacrificing broadcast finish.",
    bullets: [
      "Concept development and commercial scripting included",
      "4K UHD ProRes 422 HQ master plus social cutdowns",
      "Broadcast CALM Act audio mix and SCC closed captions",
      "Direct creative review before final color and sound",
    ],
    featured: true,
  },
  {
    id: "express",
    name: "Express Monthly",
    turnaround: "48 hours",
    cadence: "Repeatable social & promo runs",
    summary:
      "Fast-turn recurring video packages powered by your existing talent scan or brand-owned character.",
    bullets: [
      "Seasonal promos, weekly offers, and market updates",
      "Consistent presenter likeness across every drop",
      "Vertical 9:16, 4:5, and 16:9 exports ready to publish",
    ],
    featured: false,
  },
  {
    id: "enterprise",
    name: "Enterprise Scale",
    turnaround: "Custom SLA",
    cadence: "Multi-market & franchise campaigns",
    summary:
      "Dedicated production pipelines for regional brands, dealer groups, and law or trade networks shipping localized variants at volume.",
    bullets: [
      "Localized city, offer, and branch swaps from one master",
      "Dedicated producer and compliance review workflow",
      "Multi-seat partner and agency white-label support",
    ],
    featured: false,
  },
];

export const PROOF_METRICS: ProofMetric[] = [
  {
    id: "scan-time",
    target: 2,
    suffix: " min",
    label: "Single talent capture",
    sublabel: "No repeat studio days",
  },
  {
    id: "express-speed",
    target: 48,
    suffix: " hrs",
    label: "Express turnaround",
    sublabel: "From approved script to cut",
  },
  {
    id: "premier-speed",
    target: 10,
    prefix: "5-",
    suffix: " d",
    label: "Premier broadcast spot",
    sublabel: "Versus 6-8 weeks traditional",
  },
  {
    id: "likeness-ip",
    target: 100,
    suffix: "%",
    label: "Client likeness ownership",
    sublabel: "Your face, your property",
  },
];

export const ETHICS_PILLARS: EthicsPillar[] = [
  {
    title: "Consent First",
    contrast: "Written authorization, never scraped likenesses.",
    body: "Every real person appearing in a spot provides documented consent. Your digital model stays strictly isolated to your brand.",
  },
  {
    title: "Human Direction",
    contrast: "AI generates frames. Directors make commercials.",
    body: "Scripting, pacing, sound design, color grading, and final quality control remain in the hands of experienced producers.",
  },
  {
    title: "Broadcast Finish",
    contrast: "Engineered for real traffic desks, not web demos.",
    body: "Deliverables ship ready for local television, CTV, and paid digital in ProRes 422 HQ with CALM Act compliance and captions.",
  },
  {
    title: "Zero Deepfakes",
    contrast: "Hard red lines on public figures and politics.",
    body: "We decline non-consensual likenesses, celebrity impersonations, and political candidate deepfakes, with FTC disclosure guidance included.",
  },
];

export const BROADCAST_FAQS: FaqItem[] = [
  {
    question: "What technical formats do you deliver for broadcast TV?",
    answer:
      "Premier spots ship in Apple ProRes 422 HQ at 1080p or 4K UHD, mixed to CALM Act loudness (-24 LKFS), with CEA-608 / SCC closed-caption files alongside web-optimized 16:9, 9:16, 4:5, and 1:1 exports.",
  },
  {
    question: "How fast is turnaround compared to a traditional shoot?",
    answer:
      "Traditional production houses average 6 to 8 weeks for scripting, casting, location, shoot day, and post. Premier commercial spots deliver in 5 to 10 business days, and Express recurring cuts turn around in 48 hours.",
  },
  {
    question: "Who owns the likeness and finished commercial?",
    answer:
      "You do. Your scan is never licensed to third parties or reused across other clients. Custom brand characters and finished masters transfer under your project agreement.",
  },
  {
    question: "Do I need to show up with a finished script?",
    answer:
      "No. Premier productions include creative concepting, scripting, and storyboard direction. Bring the offer, audience, and deadline, and our team shapes the script with you.",
  },
  {
    question: "What if I do not want to be on camera myself?",
    answer:
      "You have three paths: scan yourself or a team member once, commission an original brand-owned animated character, or cast a retained licensed presenter.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Every campaign is custom-scoped by production path, runtime, and deliverable volume. Submit your brief and we reply within one business day with a clear quote and timeline.",
  },
  {
    question: "How do you handle AI disclosure and compliance?",
    answer:
      "We evaluate C2PA content credentials, enforce strict consent verification, prohibit non-consensual real-person or political likenesses, and help regulated industries (such as legal and real estate) align with FTC and state disclosure guidelines.",
  },
  {
    question: "Do you work with agencies and independent sales operators?",
    answer:
      "Yes. Our operator partner program offers direct commission, price-floor flexibility, Net 30 payouts after client settlement, and perpetual renewal residuals.",
  },
];

export const CONCEPT_NOTES = [
  {
    heading: "Why this redesign exists",
    body: "Built as a live UI/UX and motion engineering concept for the AI Developer application at aivideos.co. Every commercial spot, YouTube reel, broadcast spec, production path, and AI ethics policy comes directly from auditing the live site.",
  },
  {
    heading: "Editorial studio visual language",
    body: "Trades the generic dark sci-fi AI template for a crisp high-contrast white gallery editorial system (Oswald condensed display wordmark, TASA Orbiter headings, Inter body, deep olive-charcoal #33321c sticky service deck, and pale yellow #fffa8d highlights).",
  },
  {
    heading: "GSAP 3.15 motion choreography",
    body: "Powered by GSAP 3.15, SplitText, and ScrollTrigger: shrinking full-bleed cover intro, pointer image trail behind the hero wordmark, scrubbed SplitText word-opacity reveals, sticky full-bleed .diffrence blend commercial cards, a 360vh pinned services deck, and a 4-layer repeating wordmark split.",
  },
  {
    heading: "Real commercial library & scope builder",
    body: "All 19 real aivideos.co commercials play directly inside a keyboard-navigable cinema lightbox, paired with an interactive Premier / Express / Enterprise scope estimator in the footer.",
  },
];
