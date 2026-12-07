/**
 * Lets plain Node (>= 22.18, native TypeScript type stripping) import the
 * project's TypeScript data modules from scripts. Resolves the "@/" path alias
 * from tsconfig.json and adds the ".ts" extension to extensionless relative
 * imports. Load with: node --import ./scripts/lib/ts-alias-hooks.mjs <script>
 */
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
import { resolve as resolvePath, dirname } from "node:path";

const ROOT = resolvePath(dirname(fileURLToPath(import.meta.url)), "..", "..");
const EXTENSIONS = [".ts", ".tsx", ".mjs", ".js", "/index.ts"];

function tryFile(base) {
  if (existsSync(base) && !base.endsWith("/") && /\.[cm]?[jt]sx?$/.test(base)) return base;
  for (const ext of EXTENSIONS) if (existsSync(base + ext)) return base + ext;
  return null;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const file = tryFile(resolvePath(ROOT, specifier.slice(2)));
      if (file) return nextResolve(pathToFileURL(file).href, context);
    }
    if (
      (specifier.startsWith("./") || specifier.startsWith("../")) &&
      context.parentURL?.startsWith("file:")
    ) {
      const parent = dirname(fileURLToPath(context.parentURL));
      const file = tryFile(resolvePath(parent, specifier));
      if (file) return nextResolve(pathToFileURL(file).href, context);
    }
    return nextResolve(specifier, context);
  },
});
