export type CommercialTag =
  | "all"
  | "brand"
  | "trades"
  | "real-estate"
  | "legal"
  | "automotive"
  | "animated";

export interface CommercialSpot {
  id: string;
  client: string;
  title: string;
  categoryLabel: string;
  duration: string;
  tags: Exclude<CommercialTag, "all">[];
  youtubeId: string;
  posterUrl: string;
  summary: string;
  featured: boolean;
  deliverables: string;
}

const posterFor = (youtubeId: string) =>
  `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;

export const COMMERCIALS: CommercialSpot[] = [
  {
    id: "aivideos-brand",
    client: "aivideos.co",
    title: "Replacing a $25K commercial budget",
    categoryLabel: "Brand Film",
    duration: "1:10",
    tags: ["brand"],
    youtubeId: "aC-d1Qg1BGQ",
    posterUrl: posterFor("aC-d1Qg1BGQ"),
    summary:
      "One 2-minute talent scan carried through kitchen, dealership, clinic, and retail broadcast sets.",
    featured: true,
    deliverables: "4K ProRes 422 HQ / 16:9 + 9:16",
  },
  {
    id: "forte-law",
    client: "Forte Law Firm",
    title: "Insurance Pays Attention",
    categoryLabel: "Legal",
    duration: "0:34",
    tags: ["legal"],
    youtubeId: "knPUehpOBVI",
    posterUrl: posterFor("knPUehpOBVI"),
    summary:
      "Trial-ready personal-injury broadcast commercial crafted for regional TV and streaming.",
    featured: true,
    deliverables: "Broadcast TV / CALM Act -24 LKFS",
  },
  {
    id: "vt-walking-tour",
    client: "VT Real Estate",
    title: "Full property tour without the agent on site",
    categoryLabel: "Real Estate",
    duration: "1:05",
    tags: ["real-estate"],
    youtubeId: "lw5dMgX82i8",
    posterUrl: posterFor("lw5dMgX82i8"),
    summary:
      "Agent moves room to room narrating architectural details without ever visiting the listing.",
    featured: true,
    deliverables: "4K Listing Film / Social Cutdowns",
  },
  {
    id: "plumbing-flood",
    client: "Rapid Response Plumbing",
    title: "Neighborhood flood emergency response",
    categoryLabel: "Trades",
    duration: "0:18",
    tags: ["trades"],
    youtubeId: "DLjRCc1ZLYA",
    posterUrl: posterFor("DLjRCc1ZLYA"),
    summary:
      "High-drama suburban water-main break with tactical service crew arrival in 18 seconds.",
    featured: true,
    deliverables: "Broadcast + Paid Social Pack",
  },
  {
    id: "car-dealer-pitch",
    client: "Automotive Showcase",
    title: "Multi-location dealership pitch reel",
    categoryLabel: "Automotive",
    duration: "0:48",
    tags: ["automotive"],
    youtubeId: "zFdFUwbBJJg",
    posterUrl: posterFor("zFdFUwbBJJg"),
    summary:
      "Showroom, sales floor, finance desk, and lot scenes rendered from a single capture session.",
    featured: true,
    deliverables: "Regional CTV / Multi-Market Variants",
  },
  {
    id: "premier-installations",
    client: "Premier Installations",
    title: "Family-owned cabinet brand spot",
    categoryLabel: "Animated",
    duration: "0:42",
    tags: ["trades", "animated"],
    youtubeId: "0zQCImB0BUA",
    posterUrl: posterFor("0zQCImB0BUA"),
    summary:
      "Central Texas cabinetmakers blending a brand-owned animated host with real before-and-after installs.",
    featured: true,
    deliverables: "Brand Character / Web + Social",
  },
  {
    id: "drain-scope",
    client: "Drain Scope Solutions",
    title: "$99 camera-inspection promo",
    categoryLabel: "Trades",
    duration: "0:31",
    tags: ["trades", "animated"],
    youtubeId: "BhLia4bMvOs",
    posterUrl: posterFor("BhLia4bMvOs"),
    summary:
      "Short-form animated promo featuring a custom owner character for local service leads.",
    featured: false,
    deliverables: "9:16 + 16:9 Local Ad Run",
  },
  {
    id: "hvac-ice-cream",
    client: "HVAC Rescue",
    title: "Melting ice-cream heatwave emergency",
    categoryLabel: "Trades",
    duration: "0:23",
    tags: ["trades"],
    youtubeId: "e19W8S4x6H4",
    posterUrl: posterFor("e19W8S4x6H4"),
    summary:
      "92 degree thermostat, melting ice cream on marble counter, and fast technician rescue.",
    featured: false,
    deliverables: "15s + 30s Broadcast Cuts",
  },
  {
    id: "bobs-marine",
    client: "Bob's Marine & RV",
    title: "Detailing services animated spot",
    categoryLabel: "Animated",
    duration: "0:36",
    tags: ["trades", "animated"],
    youtubeId: "Rj-0GpSqWEY",
    posterUrl: posterFor("Rj-0GpSqWEY"),
    summary:
      "Animated character host showcasing yacht, motorboat, and RV restoration services.",
    featured: false,
    deliverables: "Brand Character / Social Suite",
  },
  {
    id: "anastasio-law",
    client: "Anastasio Law",
    title: "Whatever Goes Wrong",
    categoryLabel: "Legal",
    duration: "1:37",
    tags: ["legal"],
    youtubeId: "qYrLu-CS9Z4",
    posterUrl: posterFor("qYrLu-CS9Z4"),
    summary:
      "Comedy-driven brand film built around a father's promise to call Adam if anything goes wrong.",
    featured: false,
    deliverables: "Cinema Brand Film + 30s Cut",
  },
  {
    id: "story-law-firms",
    client: "Legal Practice Film",
    title: "Story-driven brand video for law firms",
    categoryLabel: "Legal",
    duration: "1:10",
    tags: ["legal"],
    youtubeId: "0nq7cMHdTAs",
    posterUrl: posterFor("0nq7cMHdTAs"),
    summary:
      "Narrative storytelling and warmth designed to differentiate attorneys from generic injury ads.",
    featured: false,
    deliverables: "4K Master / YouTube + CTV",
  },
  {
    id: "vt-deal-herland",
    client: "VT Real Estate",
    title: "The Deal (Herland)",
    categoryLabel: "Real Estate",
    duration: "0:58",
    tags: ["real-estate"],
    youtubeId: "p58UZP0ibkI",
    posterUrl: posterFor("p58UZP0ibkI"),
    summary:
      "An agent shakes hands with her own virtual twin inside a single composited commercial frame.",
    featured: false,
    deliverables: "Composited 4K Spot",
  },
  {
    id: "vt-nature-doc",
    client: "VT Real Estate",
    title: "The Nature Documentary",
    categoryLabel: "Real Estate",
    duration: "1:21",
    tags: ["real-estate"],
    youtubeId: "wv0UPspoyoE",
    posterUrl: posterFor("wv0UPspoyoE"),
    summary:
      "Wildlife-documentary narration observing real-estate agents in their natural habitat.",
    featured: false,
    deliverables: "Brand Comedy Film",
  },
  {
    id: "vt-billboards",
    client: "VT Real Estate",
    title: "The Billboards",
    categoryLabel: "Real Estate",
    duration: "0:54",
    tags: ["real-estate"],
    youtubeId: "OHSM1XzA3-Y",
    posterUrl: posterFor("OHSM1XzA3-Y"),
    summary:
      "Multi-character ensemble built around a frozen-billboard visual conceit and micro-motion.",
    featured: false,
    deliverables: "16:9 + 9:16 Campaign",
  },
  {
    id: "vt-bingo",
    client: "VT Real Estate",
    title: "Conference Bingo",
    categoryLabel: "Real Estate",
    duration: "2:07",
    tags: ["real-estate"],
    youtubeId: "RpvW8xtOeL0",
    posterUrl: posterFor("RpvW8xtOeL0"),
    summary:
      "Veteran realtors play conference bingo using real client horror stories.",
    featured: false,
    deliverables: "Long-Form Social Film",
  },
  {
    id: "vt-herland-zillow",
    client: "VT Real Estate",
    title: "Herland x Zillow",
    categoryLabel: "Real Estate",
    duration: "0:47",
    tags: ["real-estate"],
    youtubeId: "NMDXtxG4v0w",
    posterUrl: posterFor("NMDXtxG4v0w"),
    summary:
      "Direct-response spot encouraging agents to own their marketing pipeline instead of renting leads.",
    featured: false,
    deliverables: "Paid Social Suite",
  },
  {
    id: "vt-hair",
    client: "VT Real Estate",
    title: "The Hair",
    categoryLabel: "Real Estate",
    duration: "1:03",
    tags: ["real-estate"],
    youtubeId: "govLjnP4O9c",
    posterUrl: posterFor("govLjnP4O9c"),
    summary:
      "Comedy commercial skewering outdated 1980s realtor glamour-shot headshots.",
    featured: false,
    deliverables: "Social Ad + YouTube Pre-Roll",
  },
  {
    id: "vt-zillow-audit",
    client: "VT Real Estate",
    title: "The Zillow Audit",
    categoryLabel: "Real Estate",
    duration: "1:12",
    tags: ["real-estate"],
    youtubeId: "1r-3dUF6vwY",
    posterUrl: posterFor("1r-3dUF6vwY"),
    summary:
      "A CPA walks through an agent's annual portal lead spend in sharp financial detail.",
    featured: false,
    deliverables: "Explainer Spot",
  },
  {
    id: "zillow-offender",
    client: "VT Real Estate",
    title: "Zillow Offender",
    categoryLabel: "Real Estate",
    duration: "4:22",
    tags: ["real-estate"],
    youtubeId: "tY9KE6o3neM",
    posterUrl: posterFor("tY9KE6o3neM"),
    summary:
      "Long-form mockumentary support group for agents breaking their addiction to rented leads.",
    featured: false,
    deliverables: "4-Minute Editorial Short",
  },
];

export const FEATURED_COMMERCIALS = COMMERCIALS.filter((spot) => spot.featured);

export const ARCHIVE_FILTERS: { id: CommercialTag; label: string }[] = [
  { id: "all", label: "All 19" },
  { id: "brand", label: "Brand" },
  { id: "trades", label: "Trades" },
  { id: "legal", label: "Legal" },
  { id: "real-estate", label: "Real Estate" },
  { id: "automotive", label: "Automotive" },
  { id: "animated", label: "Animated" },
];
