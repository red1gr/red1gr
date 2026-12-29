# Development

The profile banner is an SVG rendered by a Cloudflare Worker. The README shows it in pieces, so that each piece has its own link.

## Layout

| Path | Contents |
| --- | --- |
| `src/index.js` | Routing |
| `src/render/` | SVG sections and the cropped parts |
| `src/services/` | GitHub and Lanyard (Spotify) clients |
| `src/theme.js` | Light and dark palettes |
| `src/config.js` | Accounts, timeouts and caching |

## Routes

| Route | Response |
| --- | --- |
| `/` | Full banner |
| `/?part=<name>` | One region, see `PARTS` in `src/render/profile.js` |
| `/?theme=dark` | Black variant (white is the default) |
| `/repo/<1-4>` | Redirect to the repository in that slot |

## Commands

```bash
npm test
npm run dev
npm run deploy
```

Set the optional `GITHUB_TOKEN` secret with `npx wrangler secret put GITHUB_TOKEN` to raise the GitHub API rate limit.
