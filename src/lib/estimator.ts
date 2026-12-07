export type EstimatorPath = "premier" | "express" | "enterprise";
export type EstimatorFormat = "tv-spot" | "social-ads" | "brand-film" | "explainer";
export type EstimatorRuntime = "0:15" | "0:30" | "0:60" | "90s+";

export interface ScopeInput {
  path: EstimatorPath;
  format: EstimatorFormat;
  runtime: EstimatorRuntime;
  multiAspectPack: boolean;
  needsScripting: boolean;
}

export interface ScopeEstimate {
  recommendedPath: string;
  turnaround: string;
  traditionalTimeline: string;
  aspectCount: number;
  deliverables: string[];
  broadcastReady: boolean;
  summaryLine: string;
}

export function estimateProductionScope(input: ScopeInput): ScopeEstimate {
  const broadcastReady =
    input.path !== "express" || input.format === "tv-spot" || input.format === "brand-film";

  const pathLabels: Record<EstimatorPath, string> = {
    premier: "Premier Commercial",
    express: "Express Monthly",
    enterprise: "Enterprise Scale",
  };

  const formatLabels: Record<EstimatorFormat, string> = {
    "tv-spot": "Broadcast TV Spot",
    "social-ads": "Paid Social Suite",
    "brand-film": "Narrative Brand Film",
    explainer: "Product Explainer",
  };

  let turnaround = "5-10 business days";
  if (input.path === "express") {
    turnaround = input.runtime === "90s+" ? "3-4 business days" : "48 hours";
  } else if (input.path === "enterprise") {
    turnaround = "7-12 business days (multi-market batch)";
  } else if (input.runtime === "90s+") {
    turnaround = "8-12 business days";
  }

  const traditionalTimeline =
    input.path === "express" ? "3-4 weeks traditional" : "6-8 weeks traditional";

  const aspectCount = input.multiAspectPack ? 4 : 1;

  const deliverables: string[] = [];
  if (broadcastReady) {
    deliverables.push("4K UHD Apple ProRes 422 HQ master");
    deliverables.push("CALM Act -24 LKFS broadcast audio mix");
    deliverables.push("CEA-608 / SCC closed captions");
  } else {
    deliverables.push("1080p / 4K H.265 10-bit social master");
    deliverables.push("-14 LUFS stereo mix with SRT captions");
  }

  if (input.multiAspectPack) {
    deliverables.push("All 4 aspect crops (16:9, 9:16, 4:5, 1:1)");
  } else {
    deliverables.push(
      input.format === "social-ads" ? "Primary 9:16 vertical master" : "Primary 16:9 widescreen master"
    );
  }

  if (input.needsScripting) {
    deliverables.push("Creative concept & commercial scripting included");
  }

  if (input.path === "enterprise") {
    deliverables.push("Localized market / branch swap variants");
  }

  const summaryLine = `${pathLabels[input.path]} / ${formatLabels[input.format]} (${input.runtime}) / ${aspectCount} ${
    aspectCount === 1 ? "ratio" : "ratios"
  } / Est. ${turnaround}`;

  return {
    recommendedPath: pathLabels[input.path],
    turnaround,
    traditionalTimeline,
    aspectCount,
    deliverables,
    broadcastReady,
    summaryLine,
  };
}
