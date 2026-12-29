import { config } from "./config.js";
import { PARTS, renderProfile } from "./render/profile.js";
import { fetchLatestRepos, profileUrl } from "./services/github.js";
import { fetchPlayback } from "./services/spotify.js";
import { createTheme } from "./theme.js";

const NO_CACHE = "no-cache, no-store, max-age=0, must-revalidate";
const REPO_ROUTE = new RegExp(`^/repo/([1-${config.repoCount}])$`);

async function redirectToRepo(slot, env) {
  const repos = await fetchLatestRepos(env);
  return new Response(null, {
    status: 302,
    headers: { location: repos?.[slot - 1]?.html_url ?? profileUrl, "cache-control": "no-store" },
  });
}

async function serveProfile(url, env) {
  const requested = url.searchParams.get("part");
  const part = Object.hasOwn(PARTS, requested ?? "") ? requested : null;

  // A cropped part only needs the data that is visible inside it.
  const [repos, playback] = await Promise.all([
    !part || part.startsWith("repo") ? fetchLatestRepos(env) : undefined,
    !part || part === "spotify" ? fetchPlayback() : undefined,
  ]);

  const svg = renderProfile({ theme: createTheme(url.searchParams.get("theme")), part, repos, playback });
  return new Response(svg, {
    headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": NO_CACHE },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const repoSlot = url.pathname.match(REPO_ROUTE)?.[1];
    return repoSlot ? redirectToRepo(Number(repoSlot), env) : serveProfile(url, env);
  },
};
