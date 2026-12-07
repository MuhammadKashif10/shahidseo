#!/usr/bin/env node
/**
 * Repeatable Lighthouse runs for the five audited templates.
 * Runs each URL N times (default 3) with Lighthouse's default mobile settings
 * and reports the median of each metric.
 *
 * Usage: node scripts/lighthouse-templates.mjs --base http://localhost:3000 --out dir [--runs 3]
 * Requires Chrome (CHROME_PATH) and downloads lighthouse@12 via npx on first use.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const argv = process.argv.slice(2);
const opt = (k, d) => {
  const i = argv.indexOf(`--${k}`);
  return i >= 0 ? argv[i + 1] : d;
};
const BASE = opt("base", "http://localhost:3000").replace(/\/$/, "");
const OUT = opt("out", "lighthouse-results");
const RUNS = Number(opt("runs", "3"));
const PAGES = [
  ["home", "/"],
  ["blog-index", "/blog"],
  ["blog-article", "/blog/how-much-does-junk-removal-cost-in-dubai"],
  ["area", "/areas/dubai-marina"],
  ["service", "/services/junk-removal-dubai"],
];
mkdirSync(OUT, { recursive: true });
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const rows = [];
for (const [name, path] of PAGES) {
  const runs = [];
  for (let r = 1; r <= RUNS; r++) {
    const file = join(OUT, `${name}-${r}.json`);
    execFileSync(
      process.platform === "win32" ? "npx.cmd" : "npx",
      [
        "-y",
        "lighthouse@12",
        BASE + path,
        "--quiet",
        "--chrome-flags=--headless=new",
        "--only-categories=performance,accessibility,best-practices,seo",
        "--output=json",
        `--output-path=${file}`,
      ],
      { stdio: "ignore", shell: process.platform === "win32" },
    );
    const lr = JSON.parse(readFileSync(file, "utf8"));
    const a = lr.audits;
    runs.push({
      perf: lr.categories.performance.score * 100,
      a11y: lr.categories.accessibility.score * 100,
      bp: lr.categories["best-practices"].score * 100,
      seo: lr.categories.seo.score * 100,
      fcp: a["first-contentful-paint"].numericValue,
      lcp: a["largest-contentful-paint"].numericValue,
      tbt: a["total-blocking-time"].numericValue,
      cls: a["cumulative-layout-shift"].numericValue,
      si: a["speed-index"].numericValue,
      bytes: a["total-byte-weight"].numericValue,
      dom: a["dom-size"]?.numericValue ?? null,
    });
  }
  const m = Object.fromEntries(Object.keys(runs[0]).map((k) => [k, median(runs.map((r) => r[k]))]));
  rows.push({ name, path, ...m });
  console.log(
    `${name.padEnd(13)} perf ${m.perf} a11y ${m.a11y} seo ${m.seo} | FCP ${(m.fcp / 1000).toFixed(1)}s LCP ${(m.lcp / 1000).toFixed(1)}s TBT ${Math.round(m.tbt)}ms CLS ${m.cls.toFixed(3)} | ${Math.round(m.bytes / 1024)} KiB DOM ${m.dom}`,
  );
}
writeFileSync(join(OUT, "summary.json"), JSON.stringify(rows, null, 2));
