import { config } from "../config.js";

const request = (url) => fetch(url, { signal: AbortSignal.timeout(config.timeoutMs) });

// GitHub blocks external images inside an SVG, so the cover is embedded as a data URI.
async function fetchCover(url) {
  try {
    const response = await request(url);
    if (!response.ok) return null;
    const bytes = new Uint8Array(await response.arrayBuffer());
    let binary = "";
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return `data:${response.headers.get("content-type") || "image/jpeg"};base64,${btoa(binary)}`;
  } catch {
    return null;
  }
}

/** Reads the current Spotify activity from Lanyard. */
export async function fetchPlayback() {
  try {
    const response = await request(`https://api.lanyard.rest/v1/users/${config.discordUserId}`);
    const { success, data } = await response.json();
    if (!success) return { state: "unavailable" };

    const track = data.listening_to_spotify ? data.spotify : null;
    if (!track) return { state: "idle" };

    return {
      state: "playing",
      song: track.song,
      artist: track.artist,
      cover: await fetchCover(track.album_art_url),
      timestamps: track.timestamps,
    };
  } catch {
    return { state: "unavailable" };
  }
}
