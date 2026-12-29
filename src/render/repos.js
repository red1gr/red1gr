import { escapeXml, timeAgo, truncate } from "../format.js";

const CARD = { width: 372, height: 50, columns: [40, 428], rows: [40, 100] };

function repoCard(repo, index, theme) {
  const x = CARD.columns[index % 2];
  const y = CARD.rows[Math.floor(index / 2)];
  const dot = repo.language
    ? `<circle cx="${x + 19}" cy="${y + 35}" r="5" fill="${theme.language(repo.language)}"/>`
    : "";
  const language = repo.language ? `${repo.language} · ` : "";

  return `<rect x="${x}" y="${y}" width="${CARD.width}" height="${CARD.height}" rx="8" fill="${theme.surface}" stroke="${theme.border}"/>
<text x="${x + 14}" y="${y + 21}" font-size="16" font-weight="600" fill="${theme.text}">${escapeXml(truncate(repo.name, 34))}</text>
${dot}
<text x="${x + (repo.language ? 30 : 14)}" y="${y + 40}" font-size="13" fill="${theme.muted}">${escapeXml(language)}updated ${timeAgo(repo.pushed_at)}</text>`;
}

export function reposSection(repos, theme, font) {
  const cards = (repos ?? []).map((repo, index) => repoCard(repo, index, theme)).join("");
  const notice = repos?.length
    ? ""
    : `<text x="40" y="66" font-size="14" fill="${theme.muted}">${repos ? "No public repos yet" : "Repos unavailable"}</text>`;

  return `<g transform="translate(0,204)" font-family="${font}">
<path d="M40 0H800" stroke="${theme.border}"/>
<text x="40" y="26" font-size="12" letter-spacing="1" fill="${theme.muted}">LAST UPDATED REPOS</text>
${cards}${notice}
</g>`;
}
