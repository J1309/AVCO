"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowsLeftRight,
  FilmStrip,
  Info,
  Pause,
  Play,
} from "@phosphor-icons/react";
import { CommercialPoster } from "@/components/CommercialPoster";
import { COMMERCIALS, FEATURED_COMMERCIALS, type CommercialSpot } from "@/data/commercials";

interface PictureRailGalleryProps {
  onPlaySpot: (spot: CommercialSpot) => void;
  onOpenArchive: () => void;
}

interface RailPhysicsNode {
  x: number;
  vx: number;
  angle: number;
  va: number;
  wireLength: number;
  baseCenter: number;
  dragging: boolean;
}

const WIRE_LENGTHS = [72, 112, 84, 124, 78, 104];

/**
 * Picture Rail Gallery recreated for showcasing aivideos.co commercials one by one:
 * - Horizontal architectural picture rail with steel suspension wires and hooks
 * - Real pendulum physics (longer wires swing slower) driven via rAF on DOM refs
 * - Hover picture-lamp illumination + subtle wall dimming + 3D pointer tilt
 * - Drag any frame along the rail to bump neighboring frames into a gentle sway
 * - Click to play in CinemaLightbox, or flip the frame to inspect broadcast specs on the back
 */
export function PictureRailGallery({ onPlaySpot, onOpenArchive }: PictureRailGalleryProps) {
  const spots = FEATURED_COMMERCIALS;
  const railTrackRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wireRefs = useRef<(HTMLDivElement | null)[]>([]);
  const physicsRef = useRef<RailPhysicsNode[]>(
    spots.map((_, i) => ({
      x: 0,
      vx: 0,
      angle: 0,
      va: 0,
      wireLength: WIRE_LENGTHS[i % WIRE_LENGTHS.length],
      baseCenter: 0,
      dragging: false,
    }))
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [tilt, setTilt] = useState<{ idx: number; rx: number; ry: number } | null>(null);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const cardSlotRefs = useRef<(HTMLDivElement | null)[]>([]);

  const dragStateRef = useRef<{
    idx: number;
    startX: number;
    originX: number;
    lastX: number;
    moved: boolean;
  } | null>(null);

  const activeSpot = spots[activeIndex];
  const litIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;
  const anyLit = hoveredIndex !== null;

  // Track visibility of the Picture Rail section so auto-stepping runs only when in view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pure horizontal centering on the rail track (never touches vertical page scroll)
  const centerCardOnRail = (index: number, instant = false) => {
    const track = railTrackRef.current;
    const slot = cardSlotRefs.current[index];
    if (!track || !slot) return;
    const targetLeft = slot.offsetLeft - (track.clientWidth - slot.clientWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: instant ? "auto" : "smooth",
    });
  };

  // Auto-step one commercial into center, dwell for 2 seconds, then glide to the next
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !autoPlay || !isVisible || hoveredIndex !== null || flippedId !== null) {
      return;
    }

    const timer = window.setInterval(() => {
      if (dragStateRef.current) return;
      setActiveIndex((prev) => {
        const next = (prev + 1) % spots.length;
        centerCardOnRail(next);
        const node = physicsRef.current[next];
        if (node) {
          node.va += -0.017;
        }
        return next;
      });
    }, 2000);

    return () => window.clearInterval(timer);
  }, [autoPlay, isVisible, hoveredIndex, flippedId, spots.length]);

  // Center the initial spot once when first entering view
  useEffect(() => {
    if (!isVisible) return;
    centerCardOnRail(activeIndex, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible]);

  // Real-time pendulum + neighbor collision physics loop (runs only while visible)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const track = railTrackRef.current;
    if (!track) return;

    let raf = 0;
    let visible = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(track);

    const step = () => {
      if (visible) {
        const nodes = physicsRef.current;

        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];

          // Pendulum restoring torque proportional to 1 / wireLength (longer wire = slower swing)
          const omegaSq = 12.5 / Math.max(50, n.wireLength);
          n.va += -omegaSq * n.angle;
          n.va *= 0.945;
          n.angle += n.va;

          // Gentle spring returning dragged frames cleanly toward resting spacing on rail
          if (!n.dragging) {
            n.vx += -n.x * 0.032;
            n.vx *= 0.86;
            n.x += n.vx;
            n.va += -n.vx * 0.0045;
          }

          // Clamp tiny values to zero so frames rest completely still
          if (Math.abs(n.angle) < 0.0004 && Math.abs(n.va) < 0.0004) {
            n.angle = 0;
            n.va = 0;
          }
          if (!n.dragging && Math.abs(n.x) < 0.08 && Math.abs(n.vx) < 0.08) {
            n.x = 0;
            n.vx = 0;
          }
        }

        // Neighboring bump collisions along the picture rail
        for (let i = 0; i < nodes.length - 1; i += 1) {
          const left = nodes[i];
          const right = nodes[i + 1];
          const overlap = left.x - right.x - 24;
          if (overlap > 0) {
            const impulse = overlap * 0.14;
            if (!left.dragging) left.vx -= impulse;
            if (!right.dragging) right.vx += impulse;
            left.va += impulse * 0.018;
            right.va -= impulse * 0.018;
          }
        }

        // Apply GPU transforms directly to DOM refs
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          const deg = Math.max(-9, Math.min(9, n.angle * (180 / Math.PI)));
          const wireEl = wireRefs.current[i];
          const frameEl = frameRefs.current[i];
          if (wireEl) {
            wireEl.style.transform = `translate3d(${n.x.toFixed(2)}px, 0, 0)`;
          }
          if (frameEl) {
            frameEl.style.transform = `translate3d(${n.x.toFixed(2)}px, 0, 0) rotate(${deg.toFixed(2)}deg)`;
          }
        }
      }

      raf = window.requestAnimationFrame(step);
    };

    raf = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const focusSpot = (nextIndex: number) => {
    const wrapped = (nextIndex + spots.length) % spots.length;
    setActiveIndex(wrapped);
    const node = physicsRef.current[wrapped];
    if (node) {
      node.va += (wrapped % 2 === 0 ? 1 : -1) * 0.016;
    }
    centerCardOnRail(wrapped);
  };

  const handlePointerDown = (idx: number, event: React.PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    const node = physicsRef.current[idx];
    if (!node) return;
    node.dragging = true;
    dragStateRef.current = {
      idx,
      startX: event.clientX,
      originX: node.x,
      lastX: event.clientX,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (idx: number, event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (drag && drag.idx === idx) {
      const dx = event.clientX - drag.startX;
      const stepDx = event.clientX - drag.lastX;
      drag.lastX = event.clientX;
      if (Math.abs(dx) > 8) drag.moved = true;

      const node = physicsRef.current[idx];
      if (node && drag.moved) {
        node.x = Math.max(-72, Math.min(72, drag.originX + dx));
        node.va += Math.max(-0.025, Math.min(0.025, -stepDx * 0.0022));
      }
      return;
    }

    // Subtle 3D tilt toward pointer on hover
    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const relY = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setTilt({ idx, rx: -relY * 6, ry: relX * 7 });
  };

  const handlePointerUp = (
    idx: number,
    event: React.PointerEvent<HTMLDivElement>,
    canceled = false
  ) => {
    const drag = dragStateRef.current;
    if (!drag || drag.idx !== idx) return;
    const wasClick = !canceled && !drag.moved;
    const node = physicsRef.current[idx];
    if (node) node.dragging = false;
    dragStateRef.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const spot = spots[idx];
    if (wasClick && spot && flippedId !== spot.id) {
      onPlaySpot(spot);
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative section-spacing border-t overflow-hidden rail-section"
      style={{ borderColor: "var(--tokens--border)" }}
    >
      {/* Subtle gallery wall dimming when a picture lamp is lit on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(12, 12, 10, 0.06) 0%, rgba(12, 12, 10, 0.38) 100%)",
          opacity: anyLit ? 1 : 0,
        }}
      />

      {/* Editorial header */}
      <div className="lumenis-container relative z-20 mb-10">
        <div className="grid-title">
          <div className="grid-title-container">
            <div className="paragraph-title">selected commercial reels</div>
            <h2 className="h4-style split-scrub">
              Hung on the gallery rail.
              <br />
              Built to air this week.
            </h2>
          </div>

          <div className="flex flex-col gap-3 max-w-[46ch] lg:justify-self-end lg:items-end lg:text-right">
            <p className="m-0">
              Drag any framed commercial along the rail to bump its neighbors, flip a frame to
              read broadcast specs on the back, or click to watch the full spot.
            </p>
            <div
              className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.1em]"
              style={{ color: "var(--tokens--text-tertiary)" }}
            >
              <ArrowsLeftRight size={14} weight="bold" aria-hidden="true" />
              <span>Drag frames along rail / Click to watch</span>
            </div>
          </div>
        </div>
      </div>

      {/* Physical Architectural Picture Rail Bar */}
      <div className="relative z-20 w-full">
        <div
          aria-hidden="true"
          className="relative w-full h-[14px] border-y border-black"
          style={{
            background:
              "linear-gradient(180deg, #2c2c28 0%, #141412 52%, #0a0a08 100%)",
            boxShadow: "0 6px 18px rgba(0, 0, 0, 0.16)",
          }}
        >
          <div
            className="absolute inset-x-0 top-[2px] h-[1px]"
            style={{ backgroundColor: "rgba(255, 250, 141, 0.28)" }}
          />
        </div>

        {/* Hanging Frames Track */}
        <div
          ref={railTrackRef}
          role="region"
          aria-label="Commercial video picture rail gallery"
          className="relative flex items-start gap-7 sm:gap-10 overflow-x-auto px-[18vw] sm:px-[28vw] pb-12 pt-0 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {spots.map((spot, idx) => {
            const wireLength = WIRE_LENGTHS[idx % WIRE_LENGTHS.length];
            const isHovered = hoveredIndex === idx;
            const isActive = activeIndex === idx;
            const isLit = litIndex === idx;
            const isFlipped = flippedId === spot.id;
            const cardTilt = tilt && tilt.idx === idx ? tilt : null;

            return (
              <div
                key={spot.id}
                ref={(el) => {
                  cardSlotRefs.current[idx] = el;
                }}
                className="relative flex-none snap-center flex flex-col items-center"
                style={{ width: "clamp(285px, 28vw, 370px)" }}
              >
                {/* Sliding Rail Hook & Twin Steel Suspension Wires */}
                <div
                  ref={(el) => {
                    wireRefs.current[idx] = el;
                  }}
                  aria-hidden="true"
                  className="relative w-full flex justify-between px-12 will-change-transform"
                  style={{ height: `${wireLength}px` }}
                >
                  {/* Left hook + steel wire */}
                  <div className="relative flex flex-col items-center">
                    <span className="w-[10px] h-[10px] -mt-[6px] rounded-b-full bg-[#141412] border border-[#fffa8d]/50" />
                    <span
                      className="w-[1px] flex-1"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(20,20,20,0.65) 0%, rgba(20,20,20,0.28) 100%)",
                      }}
                    />
                  </div>
                  {/* Right hook + steel wire */}
                  <div className="relative flex flex-col items-center">
                    <span className="w-[10px] h-[10px] -mt-[6px] rounded-b-full bg-[#141412] border border-[#fffa8d]/50" />
                    <span
                      className="w-[1px] flex-1"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(20,20,20,0.65) 0%, rgba(20,20,20,0.28) 100%)",
                      }}
                    />
                  </div>
                </div>

                {/* Swinging Framed Print Container */}
                <div
                  ref={(el) => {
                    frameRefs.current[idx] = el;
                  }}
                  onMouseEnter={() => {
                    setHoveredIndex(idx);
                    setActiveIndex(idx);
                    const node = physicsRef.current[idx];
                    if (node) node.va += (idx % 2 === 0 ? 1 : -1) * 0.008;
                  }}
                  onMouseLeave={() => {
                    setHoveredIndex((prev) => (prev === idx ? null : prev));
                    setTilt((prev) => (prev?.idx === idx ? null : prev));
                  }}
                  onPointerDown={(e) => handlePointerDown(idx, e)}
                  onPointerMove={(e) => handlePointerMove(idx, e)}
                  onPointerUp={(e) => handlePointerUp(idx, e, false)}
                  onPointerCancel={(e) => handlePointerUp(idx, e, true)}
                  className="relative w-full origin-top cursor-grab active:cursor-grabbing select-none will-change-transform"
                  style={{
                    zIndex: isHovered ? 30 : isActive ? 20 : 10,
                    opacity: anyLit ? (isHovered ? 1 : 0.62) : isActive ? 1 : 0.78,
                    transition: "opacity 320ms ease",
                  }}
                >
                  {/* Warm Overhead Museum Picture Lamp (illuminates on active center dwell or hover) */}
                  <div
                    aria-hidden="true"
                    className="relative mx-auto flex flex-col items-center mb-1.5"
                  >
                    <div
                      className="w-24 h-[5px] rounded-full transition-colors duration-300"
                      style={{
                        backgroundColor: isLit ? "#141412" : "#555550",
                        boxShadow: isLit
                          ? "0 10px 36px 8px rgba(255, 250, 141, 0.58)"
                          : "none",
                      }}
                    />
                    <div
                      className="pointer-events-none absolute top-[5px] w-[92%] h-[120px] transition-opacity duration-400"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(255, 250, 141, 0.32) 0%, rgba(255, 250, 141, 0) 100%)",
                        opacity: isLit ? 1 : 0,
                      }}
                    />
                  </div>

                  {/* 3D Flip + Tilt Gallery Frame */}
                  <div style={{ perspective: "1200px" }}>
                    <div
                      className="relative w-full transition-transform duration-500"
                      style={{
                        transformStyle: "preserve-3d",
                        transform: isFlipped
                          ? "rotateY(180deg)"
                          : cardTilt
                          ? `rotateX(${cardTilt.rx.toFixed(2)}deg) rotateY(${cardTilt.ry.toFixed(2)}deg)`
                          : "rotateX(0deg) rotateY(0deg)",
                      }}
                    >
                      {/* FRONT OF GALLERY FRAME */}
                      <div
                        className="relative w-full bg-[#141412] p-[10px] border border-black"
                        style={{
                          backfaceVisibility: "hidden",
                          boxShadow: isHovered
                            ? "0 30px 60px -18px rgba(0, 0, 0, 0.42)"
                            : "0 16px 34px -14px rgba(0, 0, 0, 0.24)",
                        }}
                      >
                        {/* Museum Matting */}
                        <div className="rail-mat p-3.5 sm:p-4">
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-black border border-black/15">
                            <CommercialPoster
                              youtubeId={spot.youtubeId}
                              posterUrl={spot.posterUrl}
                              alt={`${spot.client}: ${spot.title}`}
                              sizes="(max-width: 768px) 84vw, 340px"
                              className="object-cover transition-transform duration-700"
                            />
                            <button
                              type="button"
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                onPlaySpot(spot);
                              }}
                              aria-label={`Play commercial: ${spot.client} - ${spot.title}`}
                              className="group absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/40 transition-colors cursor-pointer"
                            >
                              <span
                                className="w-12 h-12 rounded-full flex items-center justify-center border border-black transition-transform duration-300 group-hover:scale-110"
                                style={{
                                  backgroundColor: isHovered ? "#fffa8d" : "#ffffff",
                                  color: "#000000",
                                }}
                              >
                                <Play
                                  size={18}
                                  weight="fill"
                                  className="translate-x-[1px]"
                                  aria-hidden="true"
                                />
                              </span>
                            </button>
                          </div>

                          {/* Gallery Placard Underneath Image */}
                          <div className="mt-3.5 flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p
                                className="m-0 text-[11px] font-semibold uppercase tracking-[0.12em]"
                                style={{
                                  fontFamily: "var(--font-heading)",
                                  color: "var(--tokens--text-tertiary)",
                                }}
                              >
                                ( {spot.categoryLabel} ) · {spot.duration}
                              </p>
                              <h3
                                className="mt-1 mb-0 text-[17px] font-semibold leading-snug truncate"
                                style={{
                                  fontFamily: "var(--font-heading)",
                                  color: "var(--tokens--text-primary)",
                                }}
                              >
                                {spot.client}
                              </h3>
                              <p
                                className="mt-0.5 mb-0 text-[13px] truncate"
                                style={{ color: "var(--tokens--text-secondary)" }}
                              >
                                {spot.title}
                              </p>
                            </div>

                            <button
                              type="button"
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={(e) => {
                                e.stopPropagation();
                                setFlippedId(spot.id);
                              }}
                              aria-label={`Inspect broadcast specs for ${spot.client}`}
                              title="Flip frame for broadcast specs"
                              className="rail-icon-btn shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
                            >
                              <Info size={15} weight="bold" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* BACK OF GALLERY FRAME (Museum Label & Broadcast Spec Sheet) */}
                      <div
                        className="absolute inset-0 bg-[#141412] p-[10px] border border-black"
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                      >
                        <div className="rail-mat h-full p-5 flex flex-col justify-between">
                          <div>
                            <div
                              className="flex items-center justify-between gap-2 pb-3 border-b"
                              style={{ borderColor: "var(--tokens--border)" }}
                            >
                              <span
                                className="text-[11px] font-bold uppercase tracking-[0.14em]"
                                style={{ color: "var(--tokens--text-primary)" }}
                              >
                                Production Label
                              </span>
                              <span
                                className="text-[11px] font-semibold uppercase"
                                style={{ color: "var(--tokens--text-tertiary)" }}
                              >
                                {spot.duration}
                              </span>
                            </div>

                            <h4
                              className="mt-3 mb-1 text-[18px] font-semibold"
                              style={{
                                fontFamily: "var(--font-heading)",
                                color: "var(--tokens--text-primary)",
                              }}
                            >
                              {spot.client}: {spot.title}
                            </h4>
                            <p
                              className="mt-2 mb-0 text-[13.5px] leading-relaxed"
                              style={{ color: "var(--tokens--text-secondary)" }}
                            >
                              {spot.summary}
                            </p>

                            <div
                              className="mt-4 pt-3 border-t"
                              style={{ borderColor: "var(--tokens--border)" }}
                            >
                              <span
                                className="block text-[10.5px] font-bold uppercase tracking-[0.14em]"
                                style={{ color: "var(--tokens--text-tertiary)" }}
                              >
                                Deliverables
                              </span>
                              <span
                                className="mt-1 block text-[13px] font-semibold"
                                style={{ color: "var(--tokens--text-primary)" }}
                              >
                                {spot.deliverables}
                              </span>
                            </div>
                          </div>

                          <div
                            className="flex items-center justify-between gap-2 pt-3 border-t"
                            style={{ borderColor: "var(--tokens--border)" }}
                          >
                            <button
                              type="button"
                              onClick={() => onPlaySpot(spot)}
                              className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full bg-[#fffa8d] text-black border border-black text-[12px] font-semibold uppercase tracking-wide cursor-pointer hover:opacity-90"
                            >
                              <Play size={12} weight="fill" aria-hidden="true" />
                              <span>Watch Spot</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setFlippedId(null)}
                              className="text-[12px] font-semibold uppercase underline underline-offset-4 bg-transparent border-0 cursor-pointer"
                              style={{ color: "var(--tokens--text-primary)" }}
                            >
                              Flip Front
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom One-by-One Gallery Bench Controls */}
      <div className="lumenis-container relative z-20 pt-2">
        <div
          className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t"
          style={{ borderColor: "var(--tokens--border)" }}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => focusSpot(activeIndex - 1)}
              aria-label="Previous commercial"
              className="rail-icon-btn w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft size={16} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => focusSpot(activeIndex + 1)}
              aria-label="Next commercial"
              className="rail-icon-btn w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowRight size={16} weight="bold" />
            </button>
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-label={autoPlay ? "Pause automatic gallery rail" : "Resume automatic gallery rail"}
              className="rail-icon-btn w-10 h-10 rounded-full border flex items-center justify-center transition-colors cursor-pointer"
              title={autoPlay ? "Pause auto-rail (2s dwell)" : "Resume auto-rail"}
            >
              {autoPlay ? <Pause size={15} weight="bold" /> : <Play size={15} weight="fill" />}
            </button>
            <div className="ml-2">
              <p
                className="m-0 text-[12px] font-bold uppercase tracking-[0.1em]"
                style={{ color: "var(--tokens--text-primary)" }}
              >
                {String(activeIndex + 1).padStart(2, "0")} / {String(spots.length).padStart(2, "0")} ·{" "}
                {activeSpot.client}
              </p>
              <p className="m-0 text-[13px]" style={{ color: "var(--tokens--text-secondary)" }}>
                {activeSpot.title}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenArchive}
            className="lumenis-btn accent-yellow"
          >
            <span className="button-text-holder">
              <span className="button-text">Browse All {COMMERCIALS.length} Spots</span>
              <span className="button-text" aria-hidden="true">
                Browse All {COMMERCIALS.length} Spots
              </span>
            </span>
            <FilmStrip size={17} weight="bold" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
