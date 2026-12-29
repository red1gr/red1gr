const USER_ID = "146007196617015296";
const BANNER = "https://raw.githubusercontent.com/red1gr/red1gr/main/assets/profile-v10.svg";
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

// Drawn under the banner, which is 260 px tall.
function card(title, line1, line2, art, playing, times) {
  const cover = art
    ? `<clipPath id="cover"><rect x="40" y="28" width="68" height="68" rx="8"/></clipPath>
<image x="40" y="28" width="68" height="68" href="${art}" clip-path="url(#cover)"/>`
    : `<rect x="40" y="28" width="68" height="68" rx="8" fill="#141414"/>
<path d="M66 74V52l20-4v22" fill="none" stroke="#666" stroke-width="3" stroke-linejoin="round"/>
<circle cx="61" cy="74" r="5" fill="#666"/><circle cx="81" cy="70" r="5" fill="#666"/>`;
  const bars = playing
    ? [0, 1, 2, 3].map((i) =>
        `<rect x="${762 + i * 10}" y="40" width="5" height="24" rx="2" fill="#1db954">` +
        `<animate attributeName="height" values="6;24;11;19;6" dur="${0.9 + i * 0.2}s" repeatCount="indefinite"/>` +
        `<animate attributeName="y" values="58;40;53;45;58" dur="${0.9 + i * 0.2}s" repeatCount="indefinite"/></rect>`
      ).join("")
    : "";
  return `<g transform="translate(0,260)" font-family="${FONT}">
<path d="M40 0H800" stroke="#333"/>
${cover}
<text x="124" y="42" font-size="12" letter-spacing="1" fill="${playing ? "#1db954" : "#888"}">${esc(title)}</text>
<text x="124" y="66" font-size="18" font-weight="700" fill="#fff">${esc(line1)}</text>
<text x="124" y="85" font-size="14" fill="#b3b3b3">${esc(line2)}</text>
${bars}
${playing ? progress(times) : ""}
</g>`;
}

function combine(banner, section) {
  return banner
    .replace('height="260" viewBox="0 0 840 260"', 'height="380" viewBox="0 0 840 380"')
    .replace('<rect width="840" height="260"', '<rect width="840" height="380"')
    .replace(/aria-label="([^"]*)"/, 'aria-label="$1. Spotify status below."')
    .replace(/<\/svg>\s*$/, () => `${section}</svg>`);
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

export default {
  async fetch(request) {
    if (new URL(request.url).pathname === "/video") return videoCard();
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
    return new Response(combine(await banner.text(), svg), {
      headers: {
        "content-type": "image/svg+xml; charset=utf-8",
        "cache-control": "no-cache, no-store, max-age=0, must-revalidate",
      },
    });
  },
};
