"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Broadcast,
  Car,
  ClosedCaptioning,
  FilmStrip,
  Gavel,
  HouseLine,
  Waveform,
  Wrench,
} from "@phosphor-icons/react";
import { PROOF_METRICS, type ProofMetric } from "@/data/studio";

type TileGroup = "all" | "specs" | "industries";

interface StudioTile {
  id: string;
  group: Exclude<TileGroup, "all">;
  label: string;
  metric: string;
  note: string;
  icon: typeof Broadcast;
}

const STUDIO_TILES: StudioTile[] = [
  {
    id: "prores",
    group: "specs",
    label: "ProRes 422 HQ",
    metric: "Broadcast master",
    note: "Delivered ready for local television traffic desks, CTV networks, and agency post suites.",
    icon: FilmStrip,
  },
  {
    id: "calm",
    group: "specs",
    label: "CALM Act",
    metric: "-24 LKFS mix",
    note: "Full broadcast loudness compliance and sound design mixed by human audio engineers.",
    icon: Waveform,
  },
  {
    id: "uhd",
    group: "specs",
    label: "4K UHD",
    metric: "23.976 / 29.97 fps",
    note: "Crisp 4K masters plus simultaneous 9:16, 4:5, and 1:1 exports from one capture session.",
    icon: Broadcast,
  },
  {
    id: "captions",
    group: "specs",
    label: "SCC Captions",
    metric: "CEA-608 + SRT",
    note: "Closed-caption sidecars for TV broadcast alongside burned-in social subtitle tracks.",
    icon: ClosedCaptioning,
  },
  {
    id: "legal",
    group: "industries",
    label: "Law Firms",
    metric: "Regional TV & CTV",
    note: "Story-driven personal injury and firm brand films that stand apart from generic injury ads.",
    icon: Gavel,
  },
  {
    id: "realestate",
    group: "industries",
    label: "Real Estate",
    metric: "Off-site tours",
    note: "Room-to-room walkthroughs and listing campaigns without flying the agent to every property.",
    icon: HouseLine,
  },
  {
    id: "trades",
    group: "industries",
    label: "Home Trades",
    metric: "HVAC & Plumbing",
    note: "High-drama emergency spots and brand-owned animated characters built for local lead flow.",
    icon: Wrench,
  },
  {
    id: "auto",
    group: "industries",
    label: "Automotive",
    metric: "Dealer pitch reels",
    note: "Showroom, lot, and finance-office commercial variants swapped per monthly offer in 48 hours.",
    icon: Car,
  },
];

function CountUpStat({ metric, active }: { metric: ProofMetric; active: boolean }) {
  const [val, setVal] = useState(metric.target);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(metric.target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const dur = 1050;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.max(1, Math.round(metric.target * eased)));
      if (p < 1) raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [active, metric.target]);

  return (
    <div className="about-stat-cell">
      <div
        className="text-[34px] sm:text-[44px] font-semibold tracking-[-0.03em] leading-none font-mono-meta"
        style={{ fontFamily: "var(--font-heading)", color: "var(--tokens--text-primary)" }}
      >
        {metric.prefix ?? ""}
        {val}
        <span className="inline-block ml-0.5 px-1.5 py-0.5 text-[18px] sm:text-[22px] bg-[#fffa8d] text-black align-baseline">
          {metric.suffix.trim()}
        </span>
      </div>
      <p
        className="mt-3 mb-0 text-[14px] font-semibold"
        style={{ color: "var(--tokens--text-primary)" }}
      >
        {metric.label}
      </p>
      <p className="mt-0.5 mb-0 text-[13px]" style={{ color: "var(--tokens--text-tertiary)" }}>
        {metric.sublabel}
      </p>
    </div>
  );
}

/**
 * Aesthetic, kinetic redesign of "About the studio":
 * - Live cubic ease-out tabular telemetry strip
 * - Interactive filterable Broadcast Specs & Industries deck with pale-yellow
 *   bottom-up clip-path fill wipes and a live contextual studio note readout
 */
export function AboutStudioSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [group, setGroup] = useState<TileGroup>("all");
  const [activeTileId, setActiveTileId] = useState<string>(STUDIO_TILES[0].id);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStatsVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const visibleTiles =
    group === "all" ? STUDIO_TILES : STUDIO_TILES.filter((t) => t.group === group);

  const activeTile =
    visibleTiles.find((t) => t.id === activeTileId) ?? visibleTiles[0] ?? STUDIO_TILES[0];

  return (
    <section
      id="about"
      className="section-spacing"
      style={{ backgroundColor: "var(--tokens--background-base)" }}
    >
      <div className="lumenis-container">
        <div className="lumenis-line mb-14" />

        <div className="flex flex-col gap-12">
          {/* Header with scrubbed SplitText headline + filter pills */}
          <div className="grid-title">
            <div className="grid-title-container">
              <div className="paragraph-title">About the studio</div>
              <h2 className="h4-style split-scrub">
                Production studio turning one two-minute scan into broadcast commercials at AI
                speed.
              </h2>
            </div>

            <div className="flex flex-col sm:items-end gap-4">
              <p
                className="m-0 text-[15px] sm:text-right max-w-[40ch]"
                style={{ color: "var(--tokens--text-secondary)" }}
              >
                Human directors write, grade, and mix every spot in Rhode Island. AI removes the
                six-week shoot-day bottleneck.
              </p>
              <div
                className="inline-flex p-1 border gap-1"
                style={{
                  borderColor: "var(--tokens--border-strong)",
                  backgroundColor: "var(--tokens--surface)",
                }}
              >
                {(
                  [
                    { id: "all", label: "All" },
                    { id: "specs", label: "Broadcast Specs" },
                    { id: "industries", label: "Industries" },
                  ] as const
                ).map((tab) => {
                  const selected = group === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setGroup(tab.id);
                        const first =
                          tab.id === "all"
                            ? STUDIO_TILES[0]
                            : STUDIO_TILES.find((t) => t.group === tab.id);
                        if (first) setActiveTileId(first.id);
                      }}
                      className="px-3.5 h-8 text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer border-0"
                      style={{
                        backgroundColor: selected ? "var(--tokens--text-primary)" : "transparent",
                        color: selected ? "var(--tokens--text-inverse)" : "var(--tokens--text-primary)",
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Animated Tabular Telemetry Strip */}
          <div
            ref={statsRef}
            className="grid grid-cols-2 lg:grid-cols-4 border-y divide-y lg:divide-y-0 lg:divide-x about-stats-strip"
          >
            {PROOF_METRICS.map((metric) => (
              <CountUpStat key={metric.id} metric={metric} active={statsVisible} />
            ))}
          </div>

          {/* Kinetic Interactive Spec & Industry Grid */}
          <div className="about-kinetic-grid">
            {visibleTiles.map((tile) => {
              const Icon = tile.icon;
              const isActive = tile.id === activeTile.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onMouseEnter={() => setActiveTileId(tile.id)}
                  onFocus={() => setActiveTileId(tile.id)}
                  onClick={() => setActiveTileId(tile.id)}
                  className={`about-kinetic-tile partner-animate ${isActive ? "is-active" : ""}`}
                >
                  <span className="about-tile-fill" aria-hidden="true" />
                  <div className="relative z-10 flex items-center justify-between w-full">
                    <span className="about-tile-icon">
                      <Icon size={20} weight="regular" aria-hidden="true" />
                    </span>
                    <span className="about-tile-arrow" aria-hidden="true">
                      <ArrowUpRight size={15} weight="bold" />
                    </span>
                  </div>

                  <div className="relative z-10 text-left mt-7">
                    <span
                      className="about-tile-label block text-[19px] font-semibold tracking-[-0.02em] leading-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {tile.label}
                    </span>
                    <span className="about-tile-metric mt-1 block text-[12.5px] font-medium uppercase tracking-[0.08em]">
                      {tile.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Contextual Studio Signal Bar */}
          <div
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border"
            style={{
              borderColor: "var(--tokens--border-strong)",
              backgroundColor: "var(--tokens--surface)",
            }}
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="px-2 py-0.5 bg-[#fffa8d] border border-black text-[11px] font-bold uppercase tracking-[0.12em] text-black">
                {activeTile.label}
              </span>
              <p
                className="m-0 text-[14.5px]"
                style={{ color: "var(--tokens--text-primary)" }}
              >
                {activeTile.note}
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 text-[12.5px] font-bold uppercase tracking-[0.1em] underline underline-offset-4 hover:opacity-70 transition-opacity"
              style={{ color: "var(--tokens--text-primary)" }}
            >
              Request spec sheet
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
