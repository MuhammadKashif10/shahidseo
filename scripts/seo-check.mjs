/**
 * Entry point for the SEO check. Needs Node >= 22.18 (native TypeScript type
 * stripping). On older Node it skips with a warning instead of failing the
 * build, because the checks are a guard, not a build step.
 */
import { spawnSync } from "node:child_process";

const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 18)) {
  console.warn(
    `seo-check skipped: Node ${process.versions.node} cannot run TypeScript directly (needs >= 22.18).`,
  );
  process.exit(0);
}
const r = spawnSync(
  process.execPath,
  ["--import", "./scripts/lib/ts-alias-hooks.mjs", "scripts/seo-check.ts"],
  {
    stdio: "inherit",
  },
);
process.exit(r.status ?? 1);
