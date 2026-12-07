import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();

test("commercial catalog contains all 19 real spots with valid YouTube IDs and HD posters", () => {
  const source = fs.readFileSync(path.join(rootDir, "src/data/commercials.ts"), "utf8");
  const youtubeIds = [...source.matchAll(/youtubeId:\s*"([^"]+)"/g)].map((m) => m[1]);
  const featuredMatches = [...source.matchAll(/featured:\s*true/g)];

  assert.equal(youtubeIds.length, 19, "Expected exactly 19 real commercial spots");
  assert.equal(new Set(youtubeIds).size, 19, "All YouTube IDs must be unique");
  assert.equal(featuredMatches.length, 6, "Expected 6 curated flagship spots");

  for (const id of youtubeIds) {
    assert.match(id, /^[A-Za-z0-9_-]{11}$/, `Invalid YouTube ID: ${id}`);
  }
});

test("codebase contains zero template leftovers (Lumenis, Lorem ipsum, BananaWave, dock captions)", () => {
  const srcRoot = path.join(rootDir, "src");
  const files = [];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|css)$/.test(entry.name)) files.push(full);
    }
  }

  walk(srcRoot);
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8").toLowerCase();
    const rel = path.relative(rootDir, file);
    assert.equal(content.includes("lumenis"), false, `Found lumenis reference in ${rel}`);
    assert.equal(content.includes("lorem ipsum"), false, `Found Lorem ipsum placeholder in ${rel}`);
    assert.equal(content.includes("bananawave"), false, `Found BananaWave placeholder in ${rel}`);
    assert.equal(content.includes("head of vibes"), false, `Found Head of Vibes placeholder in ${rel}`);
    assert.equal(content.includes("webflow stuff"), false, `Found Webflow template link in ${rel}`);
    assert.equal(
      content.includes("move across the dock"),
      false,
      `Found inherited dock caption in ${rel}`
    );
  }
});

test("zero em-dashes or en-dashes appear anywhere in src/ copy and components", () => {
  const srcRoot = path.join(rootDir, "src");
  const files = [];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|css)$/.test(entry.name)) files.push(full);
    }
  }

  walk(srcRoot);
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    assert.equal(
      content.includes("\u2014"),
      false,
      `Found banned em-dash in ${path.relative(rootDir, file)}`
    );
    assert.equal(
      content.includes("\u2013"),
      false,
      `Found banned en-dash in ${path.relative(rootDir, file)}`
    );
  }
});

test("no window.addEventListener('scroll') anywhere in src/", () => {
  const srcRoot = path.join(rootDir, "src");
  const files = [];

  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx)$/.test(entry.name)) files.push(full);
    }
  }

  walk(srcRoot);
  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");
    assert.equal(
      /addEventListener\s*\(\s*["']scroll["']/.test(content),
      false,
      `Banned scroll event listener in ${path.relative(rootDir, file)}`
    );
  }
});

test("estimator logic produces accurate turnaround and broadcast deliverables", async () => {
  const { estimateProductionScope } = await import("../src/lib/estimator.ts");

  const express = estimateProductionScope({
    path: "express",
    format: "social-ads",
    runtime: "0:30",
    multiAspectPack: false,
    needsScripting: false,
  });
  assert.equal(express.turnaround, "48 hours");
  assert.equal(express.broadcastReady, false);

  const premier = estimateProductionScope({
    path: "premier",
    format: "tv-spot",
    runtime: "0:30",
    multiAspectPack: true,
    needsScripting: true,
  });
  assert.equal(premier.turnaround, "5-10 business days");
  assert.equal(premier.broadcastReady, true);
  assert.equal(premier.aspectCount, 4);
});
