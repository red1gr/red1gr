import { header, socialLinks } from "./banner.js";
import { playerSection } from "./player.js";
import { reposSection } from "./repos.js";

const WIDTH = 840;
const HEIGHT = 550;
const FONT = "-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif";
const LABEL =
  "R E D 1 (Redouan), software engineer, Casablanca, Morocco. Spotify status and latest repositories below.";

/** Regions of the canvas served as separate images, so that each can have its own link: [x, y, width, height]. */
export const PARTS = {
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

/** Composes the SVG. Sections whose data is omitted are not drawn. */
export function renderProfile({ theme, part, repos, playback }) {
  const [x, y, width, height] = PARTS[part] ?? [0, 0, WIDTH, HEIGHT];

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${x} ${y} ${width} ${height}" role="img" aria-label="${LABEL}" font-family="${FONT}">
<rect width="${WIDTH}" height="${HEIGHT}" rx="6" fill="${theme.background}" stroke="${theme.border}" stroke-width="2"/>
${header(theme)}
<g transform="translate(0,170)">
${socialLinks(theme)}
${playback ? playerSection(playback, theme, FONT) : ""}
</g>
${repos !== undefined ? reposSection(repos, theme, FONT) : ""}
</svg>`;
}
