"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  YoutubeLogo,
} from "@phosphor-icons/react";
import { COMMERCIALS, type CommercialSpot } from "@/data/commercials";
import type { DrawerKind } from "@/components/Drawers";
import { estimateProductionScope, type EstimatorPath } from "@/lib/estimator";

interface DoodleCrewFooterProps {
  selectedPath: EstimatorPath;
  onChangePath: (path: EstimatorPath) => void;
  onPlaySpot: (spot: CommercialSpot) => void;
  onOpenDrawer: (kind: DrawerKind) => void;
}

const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/channel/UCwAPilW-SW69l56bLIk59aA";

const NAV_LINKS = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
];

/**
 * Compact editorial studio footer:
 * - Warm paper surface (#faf9f4) with crisp architectural hairlines
 * - Single-row interactive scope selector + inline brief bar + 3 link columns
 * - Clean full-width typographic wordmark strip (no character illustrations)
 */
export function DoodleCrewFooter({
  selectedPath,
  onChangePath,
  onPlaySpot,
  onOpenDrawer,
}: DoodleCrewFooterProps) {
  const [email, setEmail] = useState("");
  const [briefError, setBriefError] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const estimate = estimateProductionScope({
    path: selectedPath,
    format: selectedPath === "express" ? "social-ads" : "tv-spot",
    runtime: "0:30",
    multiAspectPack: true,
    needsScripting: selectedPath !== "express",
  });

  const handleBriefSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setBriefError("Please enter a valid work email address.");
      return;
    }
    setBriefError(null);
    const summary = [
      `Email: ${email.trim()}`,
      `Scope: ${estimate.summaryLine}`,
      `Deliverables: ${estimate.deliverables.join("; ")}`,
    ].join("\n");
    setSubmittedBrief(summary);
  };

  const handleCopyBrief = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(submittedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="studio-footer">
      <div className="lumenis-container">
        {/* Compact Top Row: Scope Bar + 3 Navigation Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-7 items-start">
          <div className="lg:col-span-6 flex flex-col gap-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 border border-black bg-[#fffa8d] text-[10.5px] font-bold uppercase tracking-[0.14em] text-black">
                Rhode Island Studio
              </span>
              {(["premier", "express", "enterprise"] as EstimatorPath[]).map((p) => {
                const active = selectedPath === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      onChangePath(p);
                      setSubmittedBrief(null);
                    }}
                    className="px-3 h-6 rounded-full text-[11px] font-semibold uppercase tracking-wide border transition-colors cursor-pointer"
                    style={{
                      borderColor: "var(--tokens--border-strong)",
                      backgroundColor: active
                        ? "var(--tokens--text-primary)"
                        : "var(--tokens--surface-alt)",
                      color: active ? "var(--tokens--text-inverse)" : "var(--tokens--text-primary)",
                    }}
                  >
                    {p}
                  </button>
                );
              })}
            </div>

            <h2
              className="m-0 text-[22px] sm:text-[26px] font-semibold tracking-[-0.025em] leading-[1.12]"
              style={{
                fontFamily: "var(--font-heading)",
                color: "var(--tokens--text-primary)",
              }}
            >
              Shoot your next commercial without the shoot day.
            </h2>

            <p className="m-0 text-[13px]" style={{ color: "var(--tokens--text-secondary)" }}>
              <strong style={{ color: "var(--tokens--text-primary)" }}>
                {estimate.recommendedPath}:
              </strong>{" "}
              Est. {estimate.turnaround} ({estimate.traditionalTimeline}). {estimate.deliverables[0]}.
            </p>

            {submittedBrief ? (
              <div
                className="border p-3.5 space-y-2.5 max-w-[520px]"
                style={{
                  borderColor: "var(--tokens--border-strong)",
                  backgroundColor: "var(--tokens--surface-alt)",
                }}
              >
                <p
                  className="m-0 text-[11.5px] font-bold uppercase tracking-wide"
                  style={{ color: "var(--tokens--text-primary)" }}
                >
                  Brief prepared for info@aivideos.co
                </p>
                <pre
                  className="m-0 text-[12px] whitespace-pre-wrap font-sans"
                  style={{ color: "var(--tokens--text-secondary)" }}
                >
                  {submittedBrief}
                </pre>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full text-[12px] font-medium cursor-pointer border-0"
                    style={{
                      backgroundColor: "var(--tokens--text-primary)",
                      color: "var(--tokens--text-inverse)",
                    }}
                  >
                    {copied ? <Check size={13} weight="bold" /> : <Copy size={13} />}
                    <span>{copied ? "Copied" : "Copy brief"}</span>
                  </button>
                  <a
                    href={`mailto:info@aivideos.co?subject=${encodeURIComponent(
                      `Commercial Brief (${estimate.recommendedPath})`
                    )}&body=${encodeURIComponent(submittedBrief)}`}
                    className="inline-flex items-center gap-1.5 px-3.5 h-8 rounded-full border border-black bg-[#fffa8d] text-black text-[12px] font-semibold"
                  >
                    <EnvelopeSimple size={13} weight="bold" />
                    <span>Send via email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedBrief(null)}
                    className="text-[12px] underline px-1 cursor-pointer bg-transparent border-0"
                    style={{ color: "var(--tokens--text-secondary)" }}
                  >
                    Edit
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleBriefSubmit}
                noValidate
                className="flex flex-wrap sm:flex-nowrap items-center gap-2 max-w-[520px]"
              >
                <label htmlFor="studio-email-input" className="sr-only">
                  Work email
                </label>
                <input
                  id="studio-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="text-field-lumenis !h-[42px] rounded-full flex-1 text-[14px]"
                />
                <button
                  type="submit"
                  className="lumenis-btn !py-2.5 !px-5 !text-[14px] shrink-0"
                >
                  <span className="button-text-holder">
                    <span className="button-text">Scope Spot</span>
                    <span className="button-text" aria-hidden="true">
                      Scope Spot
                    </span>
                  </span>
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </button>
              </form>
            )}

            {briefError && (
              <p role="alert" className="m-0 text-[12px] text-red-700 font-medium">
                {briefError}
              </p>
            )}
          </div>

          {/* 3 Architectural Link Columns aligned cleanly across right half */}
          <div className="lg:col-span-6 lg:pl-12 grid grid-cols-3 gap-6 content-start">
            <div className="footer-block !gap-2">
              <div
                className="text-[12px] font-bold uppercase tracking-[0.12em] mb-1"
                style={{ color: "var(--tokens--text-tertiary)" }}
              >
                Studio
              </div>
              {NAV_LINKS.map((item) => (
                <div key={item.href} className="nav-link-wrapper">
                  <a href={item.href} className="footer-link !text-[14.5px]">
                    {item.label}
                  </a>
                  <div className="nav-line" />
                </div>
              ))}
            </div>

            <div className="footer-block !gap-2">
              <div
                className="text-[12px] font-bold uppercase tracking-[0.12em] mb-1"
                style={{ color: "var(--tokens--text-tertiary)" }}
              >
                Library
              </div>
              <div className="nav-link-wrapper">
                <button
                  type="button"
                  onClick={() => onOpenDrawer("archive")}
                  className="footer-link !text-[14.5px]"
                >
                  All {COMMERCIALS.length} Spots
                </button>
                <div className="nav-line" />
              </div>
              <div className="nav-link-wrapper">
                <button
                  type="button"
                  onClick={() => onPlaySpot(COMMERCIALS[0])}
                  className="footer-link !text-[14.5px]"
                >
                  Flagship Reel
                </button>
                <div className="nav-line" />
              </div>
              <div className="nav-link-wrapper">
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link !text-[14.5px]"
                >
                  YouTube ↗
                </a>
                <div className="nav-line" />
              </div>
            </div>

            <div className="footer-block !gap-2">
              <div
                className="text-[12px] font-bold uppercase tracking-[0.12em] mb-1"
                style={{ color: "var(--tokens--text-tertiary)" }}
              >
                Governance
              </div>
              <div className="nav-link-wrapper">
                <button
                  type="button"
                  onClick={() => onOpenDrawer("disclosure")}
                  className="footer-link !text-[14.5px]"
                >
                  AI Disclosure
                </button>
                <div className="nav-line" />
              </div>
              <div className="nav-link-wrapper">
                <button
                  type="button"
                  onClick={() => onOpenDrawer("disclosure")}
                  className="footer-link !text-[14.5px]"
                >
                  Broadcast FAQ
                </button>
                <div className="nav-line" />
              </div>
              <div className="nav-link-wrapper">
                <a href="mailto:info@aivideos.co" className="footer-link !text-[14.5px]">
                  info@aivideos.co
                </a>
                <div className="nav-line" />
              </div>
            </div>
          </div>
        </div>

        {/* Sleek Typographic Wordmark Band (no illustrations) */}
        <div
          className="border-t py-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
          style={{ borderColor: "var(--tokens--border)" }}
        >
          <div className="studio-footer-wordmark" aria-hidden="true">
            aivideos.co
          </div>
          <div
            className="flex flex-col sm:items-end gap-0.5 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] font-mono-meta"
            style={{ color: "var(--tokens--text-tertiary)" }}
          >
            <span>4K ProRes 422 HQ / CALM Act</span>
            <span>Broadcast Commercial Production</span>
          </div>
        </div>

        {/* Single-Row Bottom Utility Bar */}
        <div className="studio-footer-utility">
          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] font-semibold uppercase tracking-[0.06em]"
            style={{ color: "var(--tokens--text-secondary)" }}
          >
            <span>Made in Rhode Island</span>
            <span aria-hidden="true">·</span>
            <span>© 2026 aivideos.co</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={YOUTUBE_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="aivideos.co on YouTube"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] hover:opacity-70 transition-opacity"
              style={{ color: "var(--tokens--text-primary)" }}
            >
              <YoutubeLogo size={16} weight="bold" aria-hidden="true" />
              <span>YouTube ↗</span>
            </a>
            <a
              href="mailto:info@aivideos.co"
              className="text-[12px] font-semibold uppercase tracking-[0.06em] hover:opacity-70 transition-opacity"
              style={{ color: "var(--tokens--text-primary)" }}
            >
              info@aivideos.co
            </a>
            <button
              type="button"
              onClick={() => onOpenDrawer("concept")}
              className="dark-link !text-[12px]"
            >
              CONCEPT NOTES
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
