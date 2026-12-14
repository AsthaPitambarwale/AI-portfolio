import { SCREENSHOT } from "../config";
import type { Project } from "../types";
import { normalizeUrl } from "./githubProjects";
import { rawImageUrl } from "./portfolioConfig";

const isRealLink = (u: string) => /^https?:\/\//i.test((u || "").trim());

/** Screenshot of the top (hero) of a live website. Free services, no API key. */
export function liveScreenshotUrls(url: string): string[] {
  if (!SCREENSHOT.enabled || !isRealLink(url)) return [];
  const { width, height } = SCREENSHOT;
  return [
    `https://image.thum.io/get/width/${width}/crop/${height}/noanimate/${url.trim()}`,
    `https://s0.wp.com/mshots/v1/${encodeURIComponent(url.trim())}?w=${width}&h=${height}`,
  ];
}

function githubCard(codeLink: string): string[] {
  const m = normalizeUrl(codeLink).match(/github\.com\/([^/]+)\/([^/]+)/);
  return m ? [`https://opengraph.githubassets.com/portfolio/${m[1]}/${m[2]}`] : [];
}

/**
 * Ordered list of image URLs to try for a project; the card moves to the next one when an image fails.
 *   image = "live"  -> force the live-site screenshot first
 *   image = "<url>" -> your own screenshot first
 *   image = ""      -> live-site screenshot, then GitHub card
 */
export function imageCandidates(p: Project): string[] {
  const live = liveScreenshotUrls(p.demoLink);
  // An image uploaded from /#admin lives in your repo: use the site copy, and the direct GitHub copy
  // as a fallback so it already works before Vercel has finished redeploying.
  const custom =
    p.image && p.image !== "live"
      ? p.image.startsWith("/assets/")
        ? [encodeURI(p.image), encodeURI(rawImageUrl(p.image))]
        : [encodeURI(p.image)]
      : [];
  return [...new Set([...custom, ...live, ...githubCard(p.codeLink)])];
}
