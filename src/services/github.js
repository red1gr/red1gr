import { config } from "../config.js";

export const profileUrl = `https://github.com/${config.githubUser}?tab=repositories`;

/** Returns the most recently pushed public repositories, or null if GitHub is unavailable. */
export async function fetchLatestRepos(env) {
  const headers = { "user-agent": `${config.githubUser}-profile`, accept: "application/vnd.github+json" };
  if (env?.GITHUB_TOKEN) headers.authorization = `Bearer ${env.GITHUB_TOKEN}`;

  try {
    const response = await fetch(
      `https://api.github.com/users/${config.githubUser}/repos?sort=pushed&per_page=30`,
      {
        headers,
        signal: AbortSignal.timeout(config.timeoutMs),
        cf: { cacheTtlByStatus: { "200-299": config.repoCacheSeconds, "300-599": 0 } },
      },
    );
    if (!response.ok) return null;

    const repos = await response.json();
    return repos
      .filter((repo) => !repo.private && !repo.fork && repo.name.toLowerCase() !== config.profileRepo)
      .slice(0, config.repoCount);
  } catch {
    return null;
  }
}
