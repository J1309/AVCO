"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { AboutStudioSection } from "@/components/AboutStudioSection";
import { CinemaLightbox } from "@/components/CinemaLightbox";
import { Drawers, type DrawerKind } from "@/components/Drawers";
import { PictureRailGallery } from "@/components/PictureRailGallery";
import { StudioFooter } from "@/components/StudioFooter";
import { TopDockNavbar } from "@/components/TopDockNavbar";
import { FluidType } from "@/components/ui/fluid-type";
import type { ThemeMode } from "@/components/ui/ink-spill-theme-switch";
import { COMMERCIALS, type CommercialSpot } from "@/data/commercials";
import { STICKY_SERVICES, STUDIO_PROOF_CARDS } from "@/data/production";

gsap.registerPlugin(ScrollTrigger, SplitText);

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/channel/UCwAPilW-SW69l56bLIk59aA";

export function StudioLanding() {
  const rootRef = useRef<HTMLDivElement>(null);
  const introStageRef = useRef<HTMLDivElement>(null);
  const servicesTrackRef = useRef<HTMLDivElement>(null);

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [reviewPaused, setReviewPaused] = useState(false);
  const [activeSpot, setActiveSpot] = useState<CommercialSpot | null>(null);
  const [activeDrawer, setActiveDrawer] = useState<DrawerKind>(null);
  const [theme, setTheme] = useState<ThemeMode>("light");

  // Auto-advance the boxless review statements one by one
  useEffect(() => {
    if (reviewPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveReviewIdx((prev) => (prev + 1) % STUDIO_PROOF_CARDS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [reviewPaused]);

  // Restore persisted theme preference cleanly after hydration
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("avco-theme");
      if (saved === "dark" || saved === "light") {
        document.documentElement.dataset.theme = saved;
        setTheme(saved);
      } else {
        document.documentElement.dataset.theme = "light";
      }
    } catch {
      document.documentElement.dataset.theme = "light";
    }
  }, []);

  // Main GSAP 3.15 + ScrollTrigger + SplitText choreography
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const splitInstances: SplitText[] = [];

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        if (introStageRef.current) {
          gsap.set(introStageRef.current, { display: "none" });
        }
        gsap.set(".avco-top-nav-shell", { yPercent: 0, opacity: 1 });
        gsap.set(".hero-fluid-stage, .animate-on-load, .partner-animate", {
          opacity: 1,
          y: 0,
        });
        return;
      }

      // 1. Cinematic Preloader: curtain lift -> fitted AIVIDEOS reveal -> dramatic frame shrink -> hero entrance
      const introTl = gsap.timeline({ defaults: { ease: "power4.out" } });

      introTl
        .fromTo(
          ".intro-cover-bar",
          { width: "0%" },
          { width: "100%", duration: 0.8, ease: "power2.inOut" },
          0.08
        )
        .to(
          ".intro-cover-wipe",
          { height: "0px", duration: 0.52, ease: "power4.inOut" },
          0.16
        )
        .fromTo(
          ".intro-preview-word",
          { yPercent: 112, scale: 1.12, opacity: 0 },
          { yPercent: 0, scale: 1, opacity: 1, duration: 0.68, ease: "power4.out" },
          0.3
        )
        .to(
          ".intro-cover-frame",
          { width: "46%", height: "54%", duration: 0.78, ease: "expo.inOut" },
          0.98
        )
        .to(
          ".intro-cover-frame",
          { y: -22, scale: 0.96, duration: 0.44, ease: "power3.inOut" },
          1.66
        )
        .to(
          ".intro-cover-stage",
          {
            opacity: 0,
            duration: 0.44,
            ease: "power2.out",
            onComplete: () => {
              if (introStageRef.current) {
                introStageRef.current.style.display = "none";
              }
            },
          },
          1.68
        )
        .fromTo(
          ".hero-fluid-stage",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68, ease: "power4.out" },
          1.72
        )
        .fromTo(
          ".animate-on-load",
          { y: 48, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68, stagger: 0.05, ease: "power3.out" },
          1.82
        )
        .fromTo(
          ".avco-top-nav-shell",
          { yPercent: -100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.52, ease: "power3.out" },
          1.9
        );

      // 2. Hairline rules draw 0% -> 100% width on scroll
      gsap.utils.toArray<HTMLElement>(".avco-rule").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // 3. Scrubbed SplitText word-fade (opacity 20% -> 100%, linear, staggered)
      gsap.utils.toArray<HTMLElement>(".split-scrub").forEach((el) => {
        const split = SplitText.create(el, { type: "words" });
        splitInstances.push(split);
        gsap.fromTo(
          split.words,
          { opacity: 0.2 },
          {
            opacity: 1,
            stagger: 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              end: "top 34%",
              scrub: true,
            },
          }
        );
      });

      // 4. Kinetic About tiles stagger in smoothly
      gsap.fromTo(
        ".partner-animate",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-kinetic-grid",
            start: "top 86%",
            once: true,
          },
        }
      );

      // 5. Sticky minimal "Why work with us" Services Deck scroll sync
      if (servicesTrackRef.current) {
        ScrollTrigger.create({
          trigger: servicesTrackRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const idx = Math.min(
              STICKY_SERVICES.length - 1,
              Math.max(0, Math.floor(self.progress * STICKY_SERVICES.length * 0.999))
            );
            setActiveServiceIdx(idx);
          },
        });
      }

      // 6. Repeating 4-layer giant wordmark scroll stagger
      gsap.fromTo(
        ".logo-animation-half",
        { y: 40, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          ease: "none",
          scrollTrigger: {
            trigger: ".logo-animation-holder",
            start: "top 85%",
            end: "top 25%",
            scrub: true,
          },
        }
      );
    }, root);

    return () => {
      splitInstances.forEach((s) => s.revert());
      ctx.revert();
    };
  }, []);

  const jumpToService = (index: number) => {
    setActiveServiceIdx(index);
    const track = servicesTrackRef.current;
    if (!track || window.innerWidth <= 991) return;
    const rect = track.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = track.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    window.scrollTo({
      top: top + (scrollable * (index + 0.14)) / STICKY_SERVICES.length,
      behavior: "smooth",
    });
  };

  const handleScopeFromService = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const activeService = STICKY_SERVICES[activeServiceIdx];
  const activeReview = STUDIO_PROOF_CARDS[activeReviewIdx];

  return (
    <div ref={rootRef}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* =======================================================
          PRELOADER: MINIMAL WHITE VIEWFINDER FRAME + FITTED AIVIDEOS
          ======================================================= */}
      <div ref={introStageRef} className="intro-cover-stage" aria-hidden="true">
        <div className="intro-cover-frame intro-preview-card">
          <div className="intro-cover-wipe" />
          {/* 4 architectural corner bracket lines on the edges of the box */}
          <span className="intro-corner tl" />
          <span className="intro-corner tr" />
          <span className="intro-corner bl" />
          <span className="intro-corner br" />
          <div className="intro-preview-body">
            <div className="intro-preview-mask">
              <span className="intro-preview-word">AIVIDEOS</span>
            </div>
          </div>
          <div className="intro-cover-bar" />
        </div>
      </div>

      {/* =======================================================
          NAVBAR: EDGE BRAND + BESPOKE TOP DOCK + INK SPILL SWITCH
          ======================================================= */}
      <TopDockNavbar theme={theme} onThemeChange={setTheme} />

      <main id="main-content">
        {/* =======================================================
            HERO: FLUIDTYPE LIQUID GLASS STAGE
            ======================================================= */}
        <section id="top" className="hero">
          <div className="avco-container flex-1 flex flex-col">
            <div className="hero-text-wrapper">
              <div className="logo-holder">
                {/* Interactive WebGL2 FluidType wordmark with perpetual ambient wave */}
                <div className="hero-fluid-stage">
                  <FluidType
                    lines={["AIVIDEOS.CO"]}
                    surface={theme}
                    outline={
                      theme === "dark" ? "rgba(246,245,240,0.44)" : "rgba(18,18,18,0.65)"
                    }
                    colors={["#0a45ff", "#22d3ee", "#e8321f", "#ff8a1f"]}
                    brushSize={140}
                    aberration={60}
                    spill={0.28}
                    linger={1.4}
                    swirl={1.25}
                    className="font-bold tracking-[-0.03em]"
                  />
                </div>

                <div className="hero-links-holder">
                  <div className="hero-content">
                    <div className="hero-content-holder">
                      <div className="animate-on-load">
                        <div className="small-text">BROADCAST SPOTS</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">BRAND FILMS</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">TALENT SCANS</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">SOCIAL CAMPAIGNS</div>
                      </div>
                    </div>

                    <div className="hero-content-holder">
                      <div className="animate-on-load">
                        <div className="small-text">Studio</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">Rhode Island</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">4K ProRes HQ</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">5-10 Business Days</div>
                      </div>
                    </div>
                  </div>

                  <div className="hero-content no-gird">
                    <div className="hero-content-holder right">
                      <div className="animate-on-load">
                        <a
                          href={YOUTUBE_CHANNEL_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="small-link"
                          aria-label="YouTube channel (opens in new tab)"
                        >
                          <div className="small-text">YouTube ↗</div>
                        </a>
                      </div>
                      <div className="animate-on-load">
                        <button
                          type="button"
                          onClick={() => setActiveDrawer("archive")}
                          className="small-link bg-transparent border-0 p-0 cursor-pointer"
                        >
                          <div className="small-text">All 19 Spots ↗</div>
                        </button>
                      </div>
                      <div className="animate-on-load">
                        <a
                          href="mailto:info@aivideos.co"
                          className="small-link"
                          aria-label="Email info@aivideos.co"
                        >
                          <div className="small-text">Email Us ↗</div>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hero-paragraph-holder grid-hero">
                <div className="hero-holder">
                  <div className="animate-on-load">
                    <h2 className="hero-h5">
                      AI-native studio crafting broadcast-grade commercials for modern brands.
                    </h2>
                  </div>
                </div>

                <div className="hero-paragraph-container">
                  <div className="animate-on-load">
                    <p className="m-0">
                      Scan once in two minutes. We produce 4K television spots, social cutdowns,
                      and multi-market campaigns in days, under human creative direction.
                    </p>
                  </div>

                  <div className="hero-button-holder">
                    <div className="animate-on-load">
                      <a href="#contact" className="avco-btn">
                        <span className="button-text-holder">
                          <span className="button-text">Start a Project</span>
                          <span className="button-text" aria-hidden="true">
                            Start a Project
                          </span>
                        </span>
                        <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="animate-on-load">
                      <button
                        type="button"
                        onClick={() => setActiveSpot(COMMERCIALS[0])}
                        className="avco-btn secondary"
                      >
                        <span className="button-text-holder">
                          <span className="button-text">Watch Flagship Reel</span>
                          <span className="button-text" aria-hidden="true">
                            Watch Flagship Reel
                          </span>
                        </span>
                        <span className="red-circle" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            ABOUT THE STUDIO (KINETIC TELEMETRY + INTERACTIVE DECK)
            ======================================================= */}
        <AboutStudioSection />

        {/* =======================================================
            PROJECTS: AUTO-STEPPING PICTURE RAIL GALLERY (2s DWELL)
            ======================================================= */}
        <PictureRailGallery
          onPlaySpot={setActiveSpot}
          onOpenArchive={() => setActiveDrawer("archive")}
        />

        {/* =======================================================
            SERVICES: MINIMAL ARCHITECTURAL "WHY WORK WITH US" DECK
            ======================================================= */}
        <section id="services" className="section-spacing">
          <div className="avco-container mb-12">
            <div className="grid-title">
              <div className="grid-title-container">
                <div className="paragraph-title">Services we can help</div>
                <h2 className="h4-style split-scrub">
                  We produce story-driven
                  <br />
                  broadcast campaigns in days.
                </h2>
              </div>
              <p className="m-0 max-w-[46ch] lg:justify-self-end lg:text-right">
                Every production combines a single talent capture or brand-owned character with
                human scripting, direction, color grading, and CALM Act broadcast finishing.
              </p>
            </div>
          </div>

          <div ref={servicesTrackRef} className="sticky-services-holder">
            <div className="sticky-services">
              <div className="services-card-minimal">
                <div className="services-minimal-left">
                  <div className="flex items-center justify-between w-full pb-5 border-b border-white/12">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
                      Why work with us
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fffa8d] font-mono-meta">
                      {String(activeServiceIdx + 1).padStart(2, "0")} / 04
                    </span>
                  </div>

                  <div className="my-auto py-6 flex flex-col">
                    {STICKY_SERVICES.map((svc, idx) => {
                      const active = idx === activeServiceIdx;
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          onClick={() => jumpToService(idx)}
                          className={`services-minimal-row ${active ? "is-active" : ""}`}
                        >
                          <div className="flex items-baseline justify-between gap-4 w-full">
                            <div className="flex items-baseline gap-4">
                              <span
                                className="text-[11px] font-mono-meta uppercase tracking-[0.14em]"
                                style={{ color: active ? "#fffa8d" : "rgba(255,255,255,0.34)" }}
                              >
                                0{idx + 1}
                              </span>
                              <span
                                className="text-[24px] sm:text-[32px] font-medium tracking-[-0.02em] leading-tight"
                                style={{
                                  fontFamily: "var(--font-heading)",
                                  color: active ? "#ffffff" : "rgba(255,255,255,0.34)",
                                }}
                              >
                                {svc.title}
                              </span>
                            </div>

                            <span
                              className="text-[11px] uppercase tracking-[0.12em] font-mono-meta shrink-0"
                              style={{ color: active ? "#fffa8d" : "rgba(255,255,255,0.26)" }}
                            >
                              {svc.turnaround}
                            </span>
                          </div>

                          {active && (
                            <p className="mt-2.5 mb-0 pl-8 text-[14.5px] leading-relaxed text-white/75 text-left max-w-[44ch]">
                              {svc.detail}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center px-3 py-1.5 bg-[#fffa8d] text-black text-[11.5px] font-bold uppercase tracking-[0.08em]">
                      {activeService.yellowTag}
                    </span>

                    <button
                      type="button"
                      onClick={handleScopeFromService}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold uppercase tracking-[0.1em] text-white hover:text-[#fffa8d] bg-transparent border-0 cursor-pointer transition-colors"
                    >
                      <span>Scope this path</span>
                      <ArrowRight size={14} weight="bold" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="services-minimal-right">
                  <div className="relative w-full h-full overflow-hidden border border-white/12 bg-[#0d0d0f]">
                    {STICKY_SERVICES.map((svc, idx) => {
                      const active = idx === activeServiceIdx;
                      return (
                        <div
                          key={svc.id}
                          aria-hidden={!active}
                          className="services-image-slide"
                          style={{
                            opacity: active ? 1 : 0,
                            transform: active ? "scale(1)" : "scale(1.04)",
                          }}
                        >
                          <Image
                            src={svc.image}
                            alt={svc.imageAlt}
                            fill
                            sizes="(max-width: 991px) 100vw, 54vw"
                            className="object-cover"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            REPEATING GIANT WORDMARK SPLIT + PROOF / ETHICS GRID
            ======================================================= */}
        <section className="section-spacing">
          <div className="avco-container-wide">
            <div className="text-center">
              <p className="paragraph-title m-0">how it holds up</p>
            </div>

            <div className="logo-animation-holder" aria-hidden="true">
              <div className="logo-animation-half _1">
                <div className="logo-text">aivideos.co</div>
              </div>
              <div className="logo-animation-half _2">
                <div className="logo-text">aivideos.co</div>
              </div>
              <div className="logo-animation-half _3">
                <div className="logo-text">aivideos.co</div>
              </div>
              <div className="logo-animation-full">
                <div className="logo-text">aivideos.co</div>
              </div>
            </div>

            {/* Boxless One-by-One Editorial Review & Proof Ticker */}
            <div
              className="relative z-10 max-w-[960px] mx-auto pt-4 pb-6"
              onMouseEnter={() => setReviewPaused(true)}
              onMouseLeave={() => setReviewPaused(false)}
              onFocusCapture={() => setReviewPaused(true)}
              onBlurCapture={() => setReviewPaused(false)}
            >
              <div className="min-h-[220px] sm:min-h-[200px] flex items-center justify-center text-center">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={activeReview.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full flex flex-col items-center gap-6"
                  >
                    <p
                      className="m-0 font-medium tracking-[-0.02em] leading-[1.32] max-w-[38ch]"
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "clamp(22px, 2.7vw, 36px)",
                        color: "var(--tokens--text-primary)",
                      }}
                    >
                      &ldquo;{activeReview.quote}&rdquo;
                    </p>

                    <div className="inline-flex items-center gap-3.5">
                      <img
                        src={activeReview.thumb}
                        alt={activeReview.thumbAlt}
                        loading="lazy"
                        className="w-11 h-11 rounded-full object-cover border"
                        style={{ borderColor: "var(--tokens--border)" }}
                      />
                      <div className="text-left">
                        <div className="paragraph-title text-[13.5px]">{activeReview.label}</div>
                        <p
                          className="m-0 text-[13px]"
                          style={{ color: "var(--tokens--text-tertiary)" }}
                        >
                          {activeReview.sublabel}
                        </p>
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>

              {/* Minimal borderless stepper controls */}
              <div className="mt-8 flex items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveReviewIdx(
                      (prev) => (prev - 1 + STUDIO_PROOF_CARDS.length) % STUDIO_PROOF_CARDS.length
                    )
                  }
                  aria-label="Previous studio review"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-transparent border cursor-pointer transition-opacity hover:opacity-70"
                  style={{
                    borderColor: "var(--tokens--border)",
                    color: "var(--tokens--text-primary)",
                  }}
                >
                  <ArrowLeft size={15} weight="bold" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2" aria-label="Review progress">
                  {STUDIO_PROOF_CARDS.map((item, idx) => {
                    const active = idx === activeReviewIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveReviewIdx(idx)}
                        aria-label={`Show statement ${idx + 1}: ${item.label}`}
                        className="h-[3px] rounded-full border-0 p-0 cursor-pointer transition-all duration-300"
                        style={{
                          width: active ? "28px" : "8px",
                          backgroundColor: active
                            ? "var(--tokens--text-primary)"
                            : "var(--tokens--border)",
                        }}
                      />
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setActiveReviewIdx((prev) => (prev + 1) % STUDIO_PROOF_CARDS.length)
                  }
                  aria-label="Next studio review"
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-transparent border cursor-pointer transition-opacity hover:opacity-70"
                  style={{
                    borderColor: "var(--tokens--border)",
                    color: "var(--tokens--text-primary)",
                  }}
                >
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setActiveDrawer("disclosure")}
                className="avco-btn secondary"
              >
                <span className="button-text-holder">
                  <span className="button-text">Read AI Disclosure &amp; Broadcast FAQ</span>
                  <span className="button-text" aria-hidden="true">
                    Read AI Disclosure &amp; Broadcast FAQ
                  </span>
                </span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* =======================================================
          INTERACTIVE STICKER STUDIO FOOTER
          ======================================================= */}
      <StudioFooter
        onPlaySpot={setActiveSpot}
        onOpenDrawer={setActiveDrawer}
      />

      <CinemaLightbox
        spot={activeSpot}
        onClose={() => setActiveSpot(null)}
        onSelectSpot={setActiveSpot}
      />

      <Drawers
        activeDrawer={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        onPlaySpot={setActiveSpot}
      />
    </div>
  );
}
