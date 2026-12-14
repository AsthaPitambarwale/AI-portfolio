/**
 * One place for the settings you may want to change.
 */

export const GITHUB_USERNAME = "AsthaPitambarwale";
export const EMAIL = "asthapitambarwale21@gmail.com";

// Backend URL (chatbot + admin page + project selection).
//  - Local dev falls back to http://127.0.0.1:8000
//  - On production (Vercel/Netlify) set VITE_API_URL to your deployed backend, e.g. https://my-api.onrender.com
export const API_URL: string = (
  (import.meta.env.VITE_API_URL as string | undefined) ||
  (import.meta.env.DEV ? "http://127.0.0.1:8000" : "")
).replace(/\/$/, "");

export const GITHUB_SYNC = {
  enabled: true,
  /**
   * "approved" (default) -> a GitHub repo appears ONLY after you tick "Show on portfolio" for it in /#admin
   *                         (or give it the GitHub topic "portfolio", or it matches FEATURED_REPOS below).
   * "all"                -> every public repo appears automatically; hide the ones you don't want in /#admin.
   */
  mode: "approved" as "approved" | "all",
  ignoreRepos: ["asthapitambarwale", "ai-portfolio"], // never offered (lowercase names)
  includeForks: false,
  cacheMinutes: 30,
};

/**
 * Repos that are shown automatically and filed under the given category.
 * `match` is tested against the repo name (dashes/underscores = spaces) and its description.
 * Edit or add lines here if a repo is named differently.
 */
export const FEATURED_REPOS: { match: RegExp; categories: ("AI/ML" | "Full Stack" | "Frontend" | "Backend")[] }[] = [
  { match: /music.{0,3}cluster|cluster.{0,3}music/i, categories: ["AI/ML"] }, // Music Clustering (ML)
  { match: /adverse.{0,3}outcome|outcome.{0,3}hospital/i, categories: ["AI/ML"] }, // Adverse Outcome Hospital (data analysis)
];

// Preview images for projects without a screenshot are taken from the LIVE website (top of the page).
// Order tried: your own image -> live-site screenshot -> GitHub social card -> letter placeholder.
export const SCREENSHOT = {
  enabled: true,
  width: 1000,
  height: 640,
};

// Social links used by the Contact section
export const LINKEDIN_URL = "https://www.linkedin.com/in/astha-pitambarwale-a32028316/";
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
export const INSTAGRAM_URL = "https://www.instagram.com/pitamberwale.astha/";
export const LOCATION = "Ahmednagar, Maharashtra, India";

export const CV_URL = "https://drive.google.com/file/d/1Jl3WdEbiEqgoGmdGUMoAMZrOirLkeanT/view?usp=drive_link";

/**
 * Where the admin page saves your project choices PERMANENTLY.
 * It commits this JSON file to your GitHub repo; Vercel then redeploys automatically and the live site reads it.
 * (Repo names are guesses from your zip/Vercel names - change them here or in the admin "Settings" if different.)
 */
export const CONFIG_FILE = {
  repo: "AsthaPitambarwale/AI-portfolio",
  branch: "main",
  path: "frontend/public/portfolio-config.json",
};
