const USER_ID = "146007196617015296";
const BANNER = "https://raw.githubusercontent.com/red1gr/red1gr/main/assets/profile-v12.svg";
const VIDEO_ID = "GDEaBvnzSfs";
const FONT = "-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const cut = (s, n) => {
  const a = Array.from(String(s ?? ""));
  return a.length > n ? a.slice(0, n - 1).join("") + "…" : a.join("");
};

async function albumArt(url) {
  // GitHub blocks external images inside an SVG, so the cover is embedded.
  try {
    const r = await fetch(url);
    if (!r.ok) return null;
    const bytes = new Uint8Array(await r.arrayBuffer());
    let bin = "";
    for (const b of bytes) bin += String.fromCharCode(b);
    return `data:${r.headers.get("content-type") || "image/jpeg"};base64,${btoa(bin)}`;
  } catch {
    return null;
  }
}

const clock = (ms) => {
  const t = Math.floor(ms / 1000);
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

// Moves from the current position to the end of the track.
function progress(times) {
  const total = times ? times.end - times.start : 0;
  if (!(total > 0)) return "";
  const done = Math.min(Math.max(Date.now() - times.start, 0), total);
  const from = Math.round((624 * done) / total);
  const left = Math.max((total - done) / 1000, 0.1).toFixed(1);
  return `<rect x="124" y="96" width="624" height="4" rx="2" fill="#333"/>
<rect x="124" y="96" width="${from}" height="4" rx="2" fill="#1db954"><animate attributeName="width" from="${from}" to="624" dur="${left}s" fill="freeze"/></rect>
<text x="800" y="102" text-anchor="end" font-size="12" fill="#b3b3b3">${clock(total)}</text>`;
}

// The 4 public repos with the latest push (forks and this profile repo are skipped).
async function latestRepos(env) {
  try {
    const headers = { "user-agent": "red1gr-profile", accept: "application/vnd.github+json" };
    // Optional secret: avoids GitHub's low limit for requests without a token.
    if (env?.GITHUB_TOKEN) headers.authorization = `Bearer ${env.GITHUB_TOKEN}`;
    const r = await fetch("https://api.github.com/users/red1gr/repos?sort=pushed&per_page=30", {
      headers,
      signal: AbortSignal.timeout(2500),
      cf: { cacheTtlByStatus: { "200-299": 600, "300-599": 0 } },
    });
    if (!r.ok) return null;
    return (await r.json())
      .filter((x) => !x.private && !x.fork && x.name.toLowerCase() !== "red1gr")
      .slice(0, 4);
  } catch {
    return null;
  }
}

const ago = (date) => {
  const d = Math.max(0, Math.floor((Date.now() - Date.parse(date)) / 86400000));
  if (d === 0) return "today";
  if (d === 1) return "yesterday";
  if (d < 30) return `${d} days ago`;
  const m = Math.floor(d / 30);
  if (m < 12) return m === 1 ? "1 month ago" : `${m} months ago`;
  return d < 730 ? "1 year ago" : `${Math.floor(d / 365)} years ago`;
};

// GitHub's language colors.
const LANG = { JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", "C++": "#f34b7d", C: "#555555", Java: "#b07219", Go: "#00ADD8", Rust: "#dea584", HTML: "#e34c26", CSS: "#663399", Shell: "#89e051" };

// Drawn above the social links.
function reposSection(repos) {
  const boxes = (repos ?? []).map((r, i) => {
    const x = i % 2 ? 428 : 40;
    const y = i < 2 ? 40 : 100;
    return `<rect x="${x}" y="${y}" width="372" height="50" rx="8" fill="#161b22" stroke="#30363d"/>
<text x="${x + 14}" y="${y + 21}" font-size="16" font-weight="600" fill="#e6edf3">${esc(cut(r.name, 34))}</text>
${r.language ? `<circle cx="${x + 19}" cy="${y + 35}" r="5" fill="${LANG[r.language] ?? "#8b949e"}"/>` : ""}
<text x="${x + (r.language ? 30 : 14)}" y="${y + 40}" font-size="13" fill="#8b949e">${esc(r.language ? `${r.language} · ` : "")}updated ${ago(r.pushed_at)}</text>`;
  }).join("");
  const note = repos?.length ? "" : `<text x="40" y="66" font-size="14" fill="#8b949e">${repos ? "No public repos yet" : "Repos unavailable"}</text>`;
  return `<g transform="translate(0,204)" font-family="${FONT}">
<path d="M40 0H800" stroke="#30363d"/>
<text x="40" y="26" font-size="12" letter-spacing="1" fill="#8b949e">LAST UPDATED REPOS</text>
${boxes}${note}
</g>`;
}

// Drawn under the banner, which is 260 px tall.
function card(title, line1, line2, art, playing, times) {
  const cover = art
    ? `<clipPath id="cover"><rect x="40" y="28" width="68" height="68" rx="8"/></clipPath>
<image x="40" y="28" width="68" height="68" href="${art}" clip-path="url(#cover)"/>`
    : `<rect x="40" y="28" width="68" height="68" rx="8" fill="#161b22"/>
<path d="M66 74V52l20-4v22" fill="none" stroke="#8b949e" stroke-width="3" stroke-linejoin="round"/>
<circle cx="61" cy="74" r="5" fill="#8b949e"/><circle cx="81" cy="70" r="5" fill="#8b949e"/>`;
  const bars = playing
    ? [0, 1, 2, 3].map((i) =>
        `<rect x="${762 + i * 10}" y="40" width="5" height="24" rx="2" fill="#1db954">` +
        `<animate attributeName="height" values="6;24;11;19;6" dur="${0.9 + i * 0.2}s" repeatCount="indefinite"/>` +
        `<animate attributeName="y" values="58;40;53;45;58" dur="${0.9 + i * 0.2}s" repeatCount="indefinite"/></rect>`
      ).join("")
    : "";
  return `<g transform="translate(0,260)" font-family="${FONT}">
<path d="M40 0H800" stroke="#30363d"/>
${cover}
<text x="124" y="42" font-size="12" letter-spacing="1" fill="${playing ? "#1db954" : "#8b949e"}">${esc(title)}</text>
<text x="124" y="66" font-size="18" font-weight="700" fill="#e6edf3">${esc(line1)}</text>
<text x="124" y="85" font-size="14" fill="#8b949e">${esc(line2)}</text>
${bars}
${playing ? progress(times) : ""}
</g>`;
}

function combine(banner, section, repos) {
  // Move the links row and the Spotify card down 170 px to make room for the repos.
  return banner
    .replace('<path d="M40 204H800"', '<g transform="translate(0,170)"><path d="M40 204H800"')
    .replace('height="260" viewBox="0 0 840 260"', 'height="550" viewBox="0 0 840 550"')
    .replace('<rect width="840" height="260"', '<rect width="840" height="550"')
    .replace(/aria-label="([^"]*)"/, 'aria-label="$1. Spotify status and latest repositories below."')
    .replace(/<\/svg>\s*$/, () => `${section}</g>${repos}</svg>`);
}

// Animated preview of a YouTube video: slow zoom and a pulsing play button.
async function videoCard() {
  const base = `https://img.youtube.com/vi/${VIDEO_ID}`;
  // Not every video has the HD thumbnail.
  const art = (await albumArt(`${base}/maxresdefault.jpg`)) || (await albumArt(`${base}/hqdefault.jpg`));
  if (!art) return new Response("Thumbnail unavailable", { status: 502 });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="472" viewBox="0 0 840 472" role="img" aria-label="Watch the video on YouTube">
<clipPath id="frame"><rect width="840" height="472" rx="6"/></clipPath>
<g clip-path="url(#frame)">
<rect width="840" height="472" fill="#000"/>
<g transform="translate(420,236)"><g>
<animateTransform attributeName="transform" type="scale" values="1;1.12;1" dur="14s" repeatCount="indefinite"/>
<image x="-420" y="-236" width="840" height="472" preserveAspectRatio="xMidYMid slice" href="${art}"/>
</g>
<circle r="44" fill="none" stroke="#fff" stroke-width="3">
<animate attributeName="r" values="44;74" dur="1.8s" repeatCount="indefinite"/>
<animate attributeName="opacity" values="0.8;0" dur="1.8s" repeatCount="indefinite"/>
</circle>
<circle r="44" fill="#000" fill-opacity="0.65"/>
<path d="M-13 -20L23 0L-13 20Z" fill="#fff"/>
</g>
</g>
</svg>`;
  return new Response(svg, {
    headers: { "content-type": "image/svg+xml; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}

// Black and white. White (the dark version inverted) is the default; ?theme=dark gives black.
function monochrome(svg, light) {
  const base = { "#0d1117": 0, "#161b22": 13, "#30363d": 51 };
  return svg
    .replace(/(fill|stroke|stop-color)="#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})"/g, (_, attr, hex) => {
      const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex;
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
      let v = base[`#${full.toLowerCase()}`] ?? Math.round(0.299 * r + 0.587 * g + 0.114 * b);
      // Keep the darker star colors visible on black.
      if (attr !== "fill" && v > 51 && v < 140) v = 140;
      if (light) v = 255 - v;
      return `${attr}="#${v.toString(16).padStart(2, "0").repeat(3)}"`;
    })
    .replace(/<image /g, '<image style="filter:grayscale(1)" ')
    .replace(". Star in the colors of Morocco and Palestine", "");
}

// The banner is shown as pieces so that each one can have its own link: [x, y, width, height].
const PARTS = {
  top: [0, 0, 840, 238],
  repo1: [0, 238, 420, 61],
  repo2: [420, 238, 420, 61],
  repo3: [0, 299, 420, 65],
  repo4: [420, 299, 420, 65],
  website: [0, 364, 300, 68],
  discord: [300, 364, 300, 68],
  x: [600, 364, 240, 68],
  spotify: [0, 432, 840, 118],
};

const crop = (svg, part) => {
  if (!Object.hasOwn(PARTS, part ?? "")) return svg;
  const [x, y, w, h] = PARTS[part];
  return svg.replace('width="840" height="550" viewBox="0 0 840 550"', `width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"`);
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/video") return videoCard();
    // /repo/1 to /repo/4 open the repository shown in that box.
    const slot = url.pathname.match(/^\/repo\/([1-4])$/);
    if (slot) {
      const repo = (await latestRepos(env))?.[slot[1] - 1];
      return new Response(null, {
        status: 302,
        headers: { location: repo?.html_url ?? "https://github.com/red1gr?tab=repositories", "cache-control": "no-store" },
      });
    }
    const banner = await fetch(BANNER);
    if (!banner.ok) return new Response("Banner unavailable", { status: 502 });
    let svg;
    try {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${USER_ID}`);
      const json = await res.json();
      if (!json.success) throw new Error("lanyard");
      const s = json.data.listening_to_spotify ? json.data.spotify : null;
      svg = s
        ? card("LISTENING ON SPOTIFY", cut(s.song, 55), cut(`by ${s.artist}`, 75), await albumArt(s.album_art_url), true, s.timestamps)
        : card("SPOTIFY", "Not playing right now", "Check back later", null, false);
    } catch {
      svg = card("SPOTIFY", "Status unavailable", "", null, false);
    }
    const light = url.searchParams.get("theme") !== "dark";
    const out = combine(await banner.text(), svg, reposSection(await latestRepos(env)));
    return new Response(crop(monochrome(out, light), url.searchParams.get("part")), {
      headers: {
        "content-type": "image/svg+xml; charset=utf-8",
        "cache-control": "no-cache, no-store, max-age=0, must-revalidate",
      },
    });
  },
};
