"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Play, X } from "@phosphor-icons/react";
import { CommercialPoster } from "@/components/CommercialPoster";
import {
  ARCHIVE_FILTERS,
  COMMERCIALS,
  type CommercialSpot,
  type CommercialTag,
} from "@/data/commercials";
import { BROADCAST_FAQS, CONCEPT_NOTES } from "@/data/studio";

export type DrawerKind = "archive" | "disclosure" | "concept" | null;

interface DrawersProps {
  activeDrawer: DrawerKind;
  onClose: () => void;
  onPlaySpot: (spot: CommercialSpot) => void;
}

function DrawerShell({
  open,
  title,
  subtitle,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  subtitle: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex justify-end"
          style={{
            backgroundColor: "rgba(9, 9, 11, 0.72)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[760px] h-full border-l flex flex-col overflow-hidden"
            style={{
              backgroundColor: "var(--bg)",
              borderColor: "var(--border-strong)",
            }}
          >
            <div
              className="px-6 sm:px-8 py-5 border-b flex items-start justify-between gap-4 shrink-0"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <h2
                  className="text-[22px] sm:text-[26px] font-medium tracking-[-0.02em]"
                  style={{ color: "var(--fg-strong)" }}
                >
                  {title}
                </h2>
                <p className="mt-1 text-[14px]" style={{ color: "var(--fg-muted)" }}>
                  {subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="btn-tactile w-10 h-10 rounded-full border flex items-center justify-center shrink-0"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--surface)",
                  color: "var(--fg-strong)",
                }}
              >
                <X size={18} weight="regular" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Drawers({ activeDrawer, onClose, onPlaySpot }: DrawersProps) {
  const [filter, setFilter] = useState<CommercialTag>("all");

  const filteredSpots =
    filter === "all"
      ? COMMERCIALS
      : COMMERCIALS.filter((spot) => spot.tags.includes(filter));

  return (
    <>
      {/* 1. Full 19-Spot Commercial Archive */}
      <DrawerShell
        open={activeDrawer === "archive"}
        title="Complete Commercial Library"
        subtitle="All 19 spots produced by aivideos.co. Filter by industry and select any reel to play."
        onClose={onClose}
      >
        <div className="flex flex-wrap gap-2 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
          {ARCHIVE_FILTERS.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className="btn-tactile px-3.5 h-8 rounded-full border text-[12.5px] font-medium"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border-strong)",
                  backgroundColor: active ? "var(--accent-tint)" : "transparent",
                  color: active ? "var(--accent)" : "var(--fg-muted)",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredSpots.map((spot) => (
            <button
              key={spot.id}
              type="button"
              onClick={() => {
                onClose();
                onPlaySpot(spot);
              }}
              className="group text-left flex flex-col"
            >
              <div
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <CommercialPoster
                  youtubeId={spot.youtubeId}
                  posterUrl={spot.posterUrl}
                  alt={`${spot.client}: ${spot.title}`}
                  sizes="(max-width: 640px) 92vw, 340px"
                  className="cinema-zoom object-cover"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span
                    className="w-11 h-11 rounded-full flex items-center justify-center border"
                    style={{
                      backgroundColor: "rgba(13, 13, 15, 0.78)",
                      borderColor: "var(--accent)",
                      color: "#fcfbf8",
                    }}
                  >
                    <Play size={16} weight="fill" className="translate-x-[1px]" aria-hidden="true" />
                  </span>
                </span>
              </div>
              <div className="mt-2.5 flex items-baseline justify-between gap-2">
                <p className="text-[14.5px] font-medium leading-snug" style={{ color: "var(--fg-strong)" }}>
                  {spot.client}: {spot.title}
                </p>
                <span className="font-mono-meta text-[11px] shrink-0" style={{ color: "var(--accent)" }}>
                  {spot.duration}
                </span>
              </div>
              <p className="mt-1 text-[13px] line-clamp-2" style={{ color: "var(--fg-muted)" }}>
                {spot.summary}
              </p>
            </button>
          ))}
        </div>
      </DrawerShell>

      {/* 2. AI Disclosure & Broadcast FAQ */}
      <DrawerShell
        open={activeDrawer === "disclosure"}
        title="AI Disclosure & Broadcast FAQ"
        subtitle="How aivideos.co handles likeness consent, human direction, and broadcast technical specs."
        onClose={onClose}
      >
        <div
          className="rounded-[10px] border p-5 mb-8"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--surface)",
          }}
        >
          <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em]" style={{ color: "var(--accent)" }}>
            Production Transparency
          </p>
          <p className="mt-2 text-[15px] leading-relaxed" style={{ color: "var(--fg)" }}>
            Every project on aivideos.co uses AI-native visual generation guided by human creative
            directors, scriptwriters, colorists, and audio engineers. Talent likenesses are captured
            only with explicit written authorization, never licensed to third parties, and never used
            for non-consensual or political impersonation.
          </p>
        </div>

        <div className="space-y-6">
          {BROADCAST_FAQS.map((item) => (
            <div
              key={item.question}
              className="pb-6 border-b last:border-b-0"
              style={{ borderColor: "var(--border)" }}
            >
              <h3 className="text-[16.5px] font-medium" style={{ color: "var(--fg-strong)" }}>
                {item.question}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </DrawerShell>

      {/* 3. Discreet Concept Pitch Notes for aivideos.co Founders */}
      <DrawerShell
        open={activeDrawer === "concept"}
        title="Redesign Concept Notes"
        subtitle="Prepared as a live engineering and UI/UX demo for the aivideos.co AI Developer application."
        onClose={onClose}
      >
        <div className="space-y-6">
          {CONCEPT_NOTES.map((note) => (
            <div
              key={note.heading}
              className="rounded-[10px] border p-5"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-elevated)",
              }}
            >
              <h3 className="text-[16.5px] font-medium" style={{ color: "var(--fg-strong)" }}>
                {note.heading}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {note.body}
              </p>
            </div>
          ))}
        </div>
      </DrawerShell>
    </>
  );
}
