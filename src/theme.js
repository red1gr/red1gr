const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  "C++": "#f34b7d",
  C: "#555555",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  HTML: "#e34c26",
  CSS: "#663399",
  Shell: "#89e051",
};
const UNKNOWN_LANGUAGE = "#8b949e";

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return Math.round(0.299 * r + 0.587 * g + 0.114 * b);
}

// Every color is a gray level on a black canvas; the light theme inverts it.
export function createTheme(name) {
  const light = name !== "dark";
  const gray = (level) => `#${(light ? 255 - level : level).toString(16).padStart(2, "0").repeat(3)}`;

  return {
    background: gray(0),
    surface: gray(13),
    border: gray(51),
    accent: gray(127),
    star: gray(140),
    muted: gray(146),
    keyword: gray(161),
    subtle: gray(179),
    text: gray(236),
    highlight: gray(255),
    language: (language) => gray(luminance(LANGUAGE_COLORS[language] ?? UNKNOWN_LANGUAGE)),
  };
}
