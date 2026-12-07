"use client";

import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react";
import { COMMERCIALS, type CommercialSpot } from "@/data/commercials";

interface CinemaLightboxProps {
  spot: CommercialSpot | null;
  onClose: () => void;
  onSelectSpot: (spot: CommercialSpot) => void;
}

export function CinemaLightbox({ spot, onClose, onSelectSpot }: CinemaLightboxProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!spot) return;

    const currentIdx = COMMERCIALS.findIndex((item) => item.id === spot.id);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        const next = COMMERCIALS[(currentIdx + 1) % COMMERCIALS.length];
        onSelectSpot(next);
      } else if (event.key === "ArrowLeft") {
        const prev = COMMERCIALS[(currentIdx - 1 + COMMERCIALS.length) % COMMERCIALS.length];
        onSelectSpot(prev);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [spot, onClose, onSelectSpot]);

  const currentIdx = spot ? COMMERCIALS.findIndex((item) => item.id === spot.id) : -1;

  const goRelative = (delta: number) => {
    if (currentIdx < 0) return;
    const nextIdx = (currentIdx + delta + COMMERCIALS.length) % COMMERCIALS.length;
    onSelectSpot(COMMERCIALS[nextIdx]);
  };

  return (
    <AnimatePresence>
      {spot && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Playing commercial: ${spot.client} ${spot.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
          style={{
            backgroundColor: "rgba(9, 9, 11, 0.88)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
          }}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1040px] rounded-[12px] border overflow-hidden"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "#0d0d0f",
              boxShadow: "0 32px 96px rgba(0, 0, 0, 0.72)",
            }}
          >
            {/* Top metadata bar */}
            <div
              className="px-5 py-4 border-b flex items-center justify-between gap-4"
              style={{ borderColor: "#26262b" }}
            >
              <div className="min-w-0">
                <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em]" style={{ color: "#d48d4c" }}>
                  {spot.categoryLabel} / {spot.duration}
                </p>
                <p className="mt-0.5 text-[16px] sm:text-[18px] font-medium truncate" style={{ color: "#fcfbf8" }}>
                  {spot.client}: {spot.title}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => goRelative(-1)}
                  aria-label="Previous commercial"
                  className="btn-tactile w-9 h-9 rounded-full border flex items-center justify-center"
                  style={{ borderColor: "#3c3c44", color: "#f4f2ec" }}
                >
                  <ArrowLeft size={16} weight="regular" />
                </button>
                <button
                  type="button"
                  onClick={() => goRelative(1)}
                  aria-label="Next commercial"
                  className="btn-tactile w-9 h-9 rounded-full border flex items-center justify-center"
                  style={{ borderColor: "#3c3c44", color: "#f4f2ec" }}
                >
                  <ArrowRight size={16} weight="regular" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close cinema player"
                  className="btn-tactile w-9 h-9 rounded-full border flex items-center justify-center ml-1"
                  style={{ borderColor: "#3c3c44", color: "#fcfbf8", backgroundColor: "#19191d" }}
                >
                  <X size={16} weight="regular" />
                </button>
              </div>
            </div>

            {/* 16:9 Cinema Frame */}
            <div className="relative aspect-[16/9] w-full bg-black">
              <iframe
                key={spot.youtubeId}
                src={`https://www.youtube.com/embed/${spot.youtubeId}?autoplay=1&playsinline=1&rel=0`}
                title={`${spot.client}: ${spot.title}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>

            {/* Bottom specs bar */}
            <div
              className="px-5 py-3.5 border-t flex flex-wrap items-center justify-between gap-3 text-[13px]"
              style={{ borderColor: "#26262b", color: "#a8a69e" }}
            >
              <p className="m-0 max-w-[60ch]">{spot.summary}</p>
              <div className="flex items-center gap-4 shrink-0">
                <span className="font-mono-meta text-[11.5px]" style={{ color: "#d48d4c" }}>
                  {spot.deliverables}
                </span>
                <a
                  href={`https://www.youtube.com/watch?v=${spot.youtubeId}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11.5px] font-semibold uppercase tracking-[0.08em] text-white underline underline-offset-4 hover:text-[#fffa8d]"
                >
                  YouTube ↗
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
