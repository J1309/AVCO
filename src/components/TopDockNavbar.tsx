"use client";

import { useEffect, useRef } from "react";
import { AnimatedTopDock } from "@designcodeio/threeui/components/AnimatedTopDock";
import "@designcodeio/threeui/style.css";
import { InkSpillThemeSwitch, type ThemeMode } from "@/components/ui/ink-spill-theme-switch";

interface TopDockNavbarProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

const DOCK_TARGETS = ["#top", "#about", "#projects", "#services", "#contact"] as const;
const DOCK_LABELS = ["HOME", "ABOUT", "WORK", "SERVICES", "CONTACT"] as const;

/**
 * Top navigation using the exact <AnimatedTopDock /> (Sable variant) from
 * @designcodeio/threeui, centered in the viewport, while the aivideos.co
 * company logo stays pinned at the far leftmost edge of the page.
 */
export function TopDockNavbar({ theme, onThemeChange }: TopDockNavbarProps) {
  const dockWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = dockWrapRef.current;
    if (!wrap) return;

    const links = Array.from(
      wrap.querySelectorAll<HTMLButtonElement>(".animated-top-dock__link")
    );

    // Map Sable dock link labels cleanly to aivideos.co sections while preserving
    // every icon, button node, and createTopDockController spring physics intact.
    links.forEach((btn, idx) => {
      const labelSpan = btn.querySelector<HTMLSpanElement>("span:last-child");
      if (labelSpan && DOCK_LABELS[idx]) {
        labelSpan.textContent = DOCK_LABELS[idx];
      }
      if (DOCK_TARGETS[idx]) {
        btn.setAttribute("data-nav-target", DOCK_TARGETS[idx]);
      }
    });

    // Re-trigger ResizeObserver / font measurement after label text alignment
    window.dispatchEvent(new Event("resize"));

    const handleClick = (event: MouseEvent) => {
      const button = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>(
        ".animated-top-dock__link"
      );
      if (!button) return;
      const selector = button.getAttribute("data-nav-target");
      if (!selector) return;
      const section = document.querySelector(selector);
      if (section) {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        section.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
      }
    };

    wrap.addEventListener("click", handleClick);
    return () => wrap.removeEventListener("click", handleClick);
  }, []);

  return (
    <header role="banner" className="avco-top-nav-shell">
      {/* Company logo pinned over the far leftmost edge of the website */}
      <a
        href="#top"
        aria-label="aivideos.co home"
        className="avco-edge-brand"
      >
        aivideos.co
      </a>

      {/* Exact ThreeUI AnimatedTopDock (Sable variant) centered independently */}
      <div ref={dockWrapRef} className="avco-dock-center">
        <div className="shader-frame avco-dock-frame">
          <AnimatedTopDock
            variant="sable"
            proximity={122}
            spring={0.19}
            damping={0.70}
            widthGrowth={17}
            heightGrowth={16}
            drop={3.5}
            className="avco-dock-bar"
          />
        </div>
      </div>

      {/* Organic Ink Spill Theme Switch pinned on the far rightmost edge */}
      <InkSpillThemeSwitch theme={theme} onThemeChange={onThemeChange} />
    </header>
  );
}
