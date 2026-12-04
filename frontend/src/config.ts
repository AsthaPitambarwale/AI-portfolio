/**
 * One place for the settings you may want to change.
 */

// Your GitHub username - public repos are pulled in automatically as projects.
export const GITHUB_USERNAME = "AsthaPitambarwale";

// Backend URL (chatbot + admin form + projects added from the form).
//  - Local dev falls back to http://127.0.0.1:8000
//  - On production (Vercel/Netlify) set VITE_API_URL to your deployed backend, e.g. https://my-api.onrender.com
// If it is empty in production the chatbot politely says it is offline instead of calling localhost.
export const API_URL: string = (
  (import.meta.env.VITE_API_URL as string | undefined) ||
  (import.meta.env.DEV ? "http://127.0.0.1:8000" : "")
).replace(/\/$/, "");

export const GITHUB_SYNC = {
  enabled: true,
  // Set to e.g. "portfolio" to show ONLY repos that have that GitHub topic.
  // Leave "" to show every public, non-fork repo.
  requireTopic: "",
  // Repos that should never appear (lowercase names). Adding the GitHub topic "no-portfolio" to a repo also hides it.
  ignoreRepos: ["asthapitambarwale", "ai-portfolio", "portfolio", "test", "demo"],
  includeForks: false,
  // How long to cache the GitHub response in the browser (GitHub allows 60 requests/hour/visitor without a token).
  cacheMinutes: 30,
};
