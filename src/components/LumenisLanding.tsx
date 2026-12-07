"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { AboutStudioSection } from "@/components/AboutStudioSection";
import { CinemaLightbox } from "@/components/CinemaLightbox";
import { DoodleCrewFooter } from "@/components/DoodleCrewFooter";
import { Drawers, type DrawerKind } from "@/components/Drawers";
import { PictureRailGallery } from "@/components/PictureRailGallery";
import { TopDockNavbar } from "@/components/TopDockNavbar";
import { FluidType } from "@/components/ui/fluid-type";
import type { ThemeMode } from "@/components/ui/ink-spill-theme-switch";
import { COMMERCIALS, type CommercialSpot } from "@/data/commercials";
import { STICKY_SERVICES, STUDIO_PROOF_CARDS } from "@/data/lumenis-studio";
import type { EstimatorPath } from "@/lib/estimator";

gsap.registerPlugin(ScrollTrigger, SplitText);

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/channel/UCwAPilW-SW69l56bLIk59aA";

export function LumenisLanding() {
  const rootRef = useRef<HTMLDivElement>(null);
  const introStageRef = useRef<HTMLDivElement>(null);
  const servicesTrackRef = useRef<HTMLDivElement>(null);

  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [activeSpot, setActiveSpot] = useState<CommercialSpot | null>(null);
  const [activeDrawer, setActiveDrawer] = useState<DrawerKind>(null);
  const [selectedPath, setSelectedPath] = useState<EstimatorPath>("premier");
  const [theme, setTheme] = useState<ThemeMode>("light");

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
        gsap.set(".hero-fluid-stage, .animate-on-load, .partner-animate, .testimonial-item", {
          opacity: 1,
          y: 0,
        });
        return;
      }

      // 1. Preloader shrinking Hero-preview cover timeline + hero reveal
      const introTl = gsap.timeline({ defaults: { ease: "power4.out" } });

      introTl
        .fromTo(
          ".intro-cover-bar",
          { width: "0%" },
          { width: "100%", duration: 0.65, ease: "power2.inOut" },
          0.08
        )
        .to(
          ".intro-cover-wipe",
          { height: "0px", duration: 0.45, ease: "power3.inOut" },
          0.42
        )
        .to(
          ".intro-cover-frame",
          { width: "48%", height: "54%", duration: 0.68, ease: "expo.inOut" },
          0.74
        )
        .to(
          ".intro-cover-stage",
          {
            opacity: 0,
            duration: 0.42,
            ease: "power2.out",
            onComplete: () => {
              if (introStageRef.current) {
                introStageRef.current.style.display = "none";
              }
            },
          },
          1.26
        )
        .fromTo(
          ".hero-fluid-stage",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68, ease: "power4.out" },
          1.3
        )
        .fromTo(
          ".animate-on-load",
          { y: 48, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.68, stagger: 0.05, ease: "power3.out" },
          1.42
        )
        .fromTo(
          ".avco-top-nav-shell",
          { yPercent: -100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.52, ease: "power3.out" },
          1.52
        );

      // 2. Hairline rules draw 0% -> 100% width on scroll
      gsap.utils.toArray<HTMLElement>(".lumenis-line").forEach((line) => {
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

      // 6. Repeating 4-layer giant wordmark scroll stagger + proof cards rise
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

      gsap.fromTo(
        ".testimonial-item",
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".testimonial-holder",
            start: "top 85%",
            once: true,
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

  const handleScopeFromService = (serviceId: (typeof STICKY_SERVICES)[number]["id"]) => {
    const mapped: EstimatorPath =
      serviceId === "express" ? "express" : serviceId === "enterprise" ? "enterprise" : "premier";
    setSelectedPath(mapped);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const activeService = STICKY_SERVICES[activeServiceIdx];

  return (
    <div ref={rootRef}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* =======================================================
          HERO-PREVIEW PRELOADER
          ======================================================= */}
      <div ref={introStageRef} className="intro-cover-stage" aria-hidden="true">
        <div className="intro-cover-frame intro-preview-card">
          <div className="intro-cover-wipe" />
          <div className="intro-preview-body">
            <div className="flex items-center justify-between w-full text-[11px] font-semibold uppercase tracking-[0.14em] text-[#555550]">
              <span>aivideos.co</span>
              <span>Rhode Island · 4K ProRes HQ</span>
            </div>

            <div className="my-auto py-8 text-center">
              <span
                className="block uppercase font-bold tracking-[-0.04em] leading-none"
                style={{
                  fontFamily: "var(--font-logo)",
                  fontSize: "clamp(48px, 11vw, 156px)",
                  color: "transparent",
                  WebkitTextStroke: "1.5px #141414",
                }}
              >
                aivideos.co
              </span>
              <p className="mt-4 mb-0 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#333333]">
                Broadcast commercials · Built at AI speed
              </p>
            </div>

            <div className="flex items-center justify-between w-full text-[11px] font-semibold uppercase tracking-[0.12em] text-[#555550]">
              <span>Broadcast Spots / Brand Films / Talent Scans</span>
              <span>5-10 Business Days</span>
            </div>
          </div>
          <div className="intro-cover-bar" />
        </div>
      </div>

      {/* =======================================================
          NEW NAVBAR: LEFTMOST EDGE LOGO + THREEUI SABLE TOP DOCK + INK SPILL SWITCH
          ======================================================= */}
      <TopDockNavbar theme={theme} onThemeChange={setTheme} />

      <main id="main-content">
        {/* =======================================================
            HERO: WHITE CANVAS + ENLARGED FLUIDTYPE LIQUID GLASS
            ======================================================= */}
        <section id="top" className="hero">
          <div className="lumenis-container flex-1 flex flex-col">
            <div className="hero-text-wrapper">
              <div className="logo-holder">
                {/* Enlarged interactive WebGL2 FluidType wordmark on pure white ground */}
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
                      <a href="#contact" className="lumenis-btn">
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
                        className="lumenis-btn secondary"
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
          <div className="lumenis-container mb-12">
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
                      onClick={() => handleScopeFromService(activeService.id)}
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
          <div className="lumenis-container-wide">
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

            <div className="testimonial-holder">
              {STUDIO_PROOF_CARDS.map((card) => (
                <article key={card.id} className="testimonial-item">
                  <p
                    className="m-0 text-[15.5px] leading-[1.52]"
                    style={{ color: "var(--tokens--text-secondary)" }}
                  >
                    &ldquo;{card.quote}&rdquo;
                  </p>

                  <div className="testimonial-user-holder">
                    <img
                      src={card.thumb}
                      alt={card.thumbAlt}
                      loading="lazy"
                      className="testimonial-user"
                    />
                    <div className="testimonial-content">
                      <div className="paragraph-title text-[14px] text-left">
                        {card.label}
                      </div>
                      <p
                        className="m-0 text-[13.5px]"
                        style={{ color: "var(--tokens--text-tertiary)" }}
                      >
                        {card.sublabel}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setActiveDrawer("disclosure")}
                className="lumenis-btn secondary"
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
          SKETCHBOOK DOODLE CREW FOOTER (21st.dev @kedhareswer)
          ======================================================= */}
      <DoodleCrewFooter
        selectedPath={selectedPath}
        onChangePath={setSelectedPath}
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
