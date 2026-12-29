const USER_ID = "146007196617015296";
const BANNER = "https://raw.githubusercontent.com/red1gr/red1gr/main/assets/profile-v10.svg";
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

function card(title, line1, line2, art, playing) {
  const x = art ? 120 : 40;
  const bars = playing
    ? [0, 1, 2, 3].map((i) =>
        `<rect x="${760 + i * 11}" y="35" width="5" height="30" rx="2" fill="#1db954">` +
        `<animate attributeName="height" values="8;30;14;24;8" dur="${0.9 + i * 0.2}s" repeatCount="indefinite"/>` +
        `<animate attributeName="y" values="57;35;51;41;57" dur="${0.9 + i * 0.2}s" repeatCount="indefinite"/></rect>`
      ).join("")
    : "";
  // Drawn under the banner, which is 260 px tall.
  return `<g transform="translate(0,260)" font-family="${FONT}">
<path d="M40 0H800" stroke="#333"/>
${art ? `<image x="40" y="18" width="64" height="64" href="${art}"/>` : ""}
<text x="${x}" y="32" font-size="12" fill="${playing ? "#1db954" : "#b3b3b3"}">${esc(title)}</text>
<text x="${x}" y="57" font-size="18" font-weight="700" fill="#fff">${esc(line1)}</text>
<text x="${x}" y="78" font-size="14" fill="#b3b3b3">${esc(line2)}</text>
${bars}
</g>`;
}

function combine(banner, section) {
  return banner
    .replace('height="260" viewBox="0 0 840 260"', 'height="360" viewBox="0 0 840 360"')
    .replace('<rect width="840" height="260"', '<rect width="840" height="360"')
    .replace(/aria-label="([^"]*)"/, 'aria-label="$1. Spotify status below."')
    .replace(/<\/svg>\s*$/, () => `${section}</svg>`);
}

export default {
  async fetch() {
    const banner = await fetch(BANNER);
    if (!banner.ok) return new Response("Banner unavailable", { status: 502 });
    let svg;
    try {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${USER_ID}`);
      const json = await res.json();
      if (!json.success) throw new Error("lanyard");
      const s = json.data.listening_to_spotify ? json.data.spotify : null;
      svg = s
        ? card("LISTENING ON SPOTIFY", cut(s.song, 55), cut(`by ${s.artist}`, 75), await albumArt(s.album_art_url), true)
        : card("SPOTIFY", "Not playing right now", "", null, false);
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
