import { duration, escapeXml, truncate } from "../format.js";

const TRACK_WIDTH = 624;

function cover(art, theme) {
  if (art) {
    return `<clipPath id="cover"><rect x="40" y="28" width="68" height="68" rx="8"/></clipPath>
<image style="filter:grayscale(1)" x="40" y="28" width="68" height="68" href="${art}" clip-path="url(#cover)"/>`;
  }
  return `<rect x="40" y="28" width="68" height="68" rx="8" fill="${theme.surface}"/>
<path d="M66 74V52l20-4v22" fill="none" stroke="${theme.muted}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="61" cy="74" r="5" fill="${theme.muted}"/><circle cx="81" cy="70" r="5" fill="${theme.muted}"/>`;
}

const equalizer = (theme) =>
  [0, 1, 2, 3]
    .map((i) => {
      const speed = `dur="${0.9 + i * 0.2}s" repeatCount="indefinite"`;
      return `<rect x="${762 + i * 10}" y="40" width="5" height="24" rx="2" fill="${theme.accent}">
<animate attributeName="height" values="6;24;11;19;6" ${speed}/>
<animate attributeName="y" values="58;40;53;45;58" ${speed}/></rect>`;
    })
    .join("");

// Animates from the current position to the end of the track.
function progressBar(timestamps, theme) {
  const total = timestamps ? timestamps.end - timestamps.start : 0;
  if (!(total > 0)) return "";

  const elapsed = Math.min(Math.max(Date.now() - timestamps.start, 0), total);
  const from = Math.round((TRACK_WIDTH * elapsed) / total);
  const remaining = Math.max((total - elapsed) / 1000, 0.1).toFixed(1);

  return `<rect x="124" y="96" width="${TRACK_WIDTH}" height="4" rx="2" fill="${theme.border}"/>
<rect x="124" y="96" width="${from}" height="4" rx="2" fill="${theme.accent}"><animate attributeName="width" from="${from}" to="${TRACK_WIDTH}" dur="${remaining}s" fill="freeze"/></rect>
<text x="800" y="102" text-anchor="end" font-size="12" fill="${theme.subtle}">${duration(total)}</text>`;
}

function labels(playback) {
  if (playback.state === "playing") {
    return ["LISTENING ON SPOTIFY", truncate(playback.song, 55), truncate(`by ${playback.artist}`, 75)];
  }
  if (playback.state === "idle") return ["SPOTIFY", "Not playing right now", "Check back later"];
  return ["SPOTIFY", "Status unavailable", ""];
}

export function playerSection(playback, theme, font) {
  const playing = playback.state === "playing";
  const [title, line1, line2] = labels(playback);

  return `<g transform="translate(0,260)" font-family="${font}">
<path d="M40 0H800" stroke="${theme.border}"/>
${cover(playback.cover, theme)}
<text x="124" y="42" font-size="12" letter-spacing="1" fill="${playing ? theme.accent : theme.muted}">${title}</text>
<text x="124" y="66" font-size="18" font-weight="700" fill="${theme.text}">${escapeXml(line1)}</text>
<text x="124" y="85" font-size="14" fill="${theme.muted}">${escapeXml(line2)}</text>
${playing ? equalizer(theme) : ""}
${playing ? progressBar(playback.timestamps, theme) : ""}
</g>`;
}
