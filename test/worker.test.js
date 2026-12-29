import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { timeAgo, truncate } from "../src/format.js";
import worker from "../src/index.js";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const repo = { name: "demo <repo>", html_url: "https://github.com/red1gr/demo", pushed_at: new Date().toISOString() };
const stub = (body) => {
  globalThis.fetch = async () => new Response(JSON.stringify(body));
};
const get = (path) => worker.fetch(new Request(`https://profile.test${path}`), {});

test("redirects a repository slot", async () => {
  stub([repo]);
  const response = await get("/repo/1");
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("location"), repo.html_url);
});

test("falls back to the profile for an empty slot", async () => {
  stub([repo]);
  const response = await get("/repo/4");
  assert.match(response.headers.get("location"), /tab=repositories$/);
});

test("crops to the requested part and escapes repository names", async () => {
  stub([repo]);
  const svg = await (await get("/?part=repo1")).text();
  assert.match(svg, /viewBox="0 238 420 61"/);
  assert.match(svg, /demo &#60;repo&#62;/);
});

test("still renders when the APIs fail", async () => {
  globalThis.fetch = async () => {
    throw new Error("offline");
  };
  const svg = await (await get("/")).text();
  assert.match(svg, /Repos unavailable/);
  assert.match(svg, /Status unavailable/);
});

test("formats text and dates", () => {
  assert.equal(truncate("abcdef", 4), "abc…");
  assert.equal(timeAgo("2026-01-01T00:00:00Z", Date.parse("2026-01-02T00:00:00Z")), "yesterday");
});
