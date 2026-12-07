import { siteConfig } from "@/lib/seo";

/**
 * IndexNow (Bing, Yandex and other participating engines; Google does not use
 * it). Enabled only when INDEXNOW_KEY is set: the key is served at
 * /indexnow-key.txt and passed as keyLocation. Failures are reported but never
 * thrown, so publishing is never blocked by a ping.
 */
export const INDEXNOW_KEY_PATH = "/indexnow-key.txt";

export function getIndexNowKey(): string | null {
  const key = process.env.INDEXNOW_KEY?.trim();
  // IndexNow keys: 8–128 characters of a-z, A-Z, 0-9 and "-".
  return key && /^[A-Za-z0-9-]{8,128}$/.test(key) ? key : null;
}

export async function submitToIndexNow(
  paths: string[],
): Promise<{ submitted: number; status?: number; skipped?: string }> {
  const key = getIndexNowKey();
  if (!key) return { submitted: 0, skipped: "INDEXNOW_KEY not set" };
  if (paths.length === 0) return { submitted: 0, skipped: "nothing to submit" };

  const host = new URL(siteConfig.url).host;
  try {
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host,
        key,
        keyLocation: `${siteConfig.url}${INDEXNOW_KEY_PATH}`,
        urlList: paths.map((p) => `${siteConfig.url}${p}`),
      }),
    });
    return { submitted: paths.length, status: res.status };
  } catch {
    return { submitted: 0, skipped: "request failed" };
  }
}
