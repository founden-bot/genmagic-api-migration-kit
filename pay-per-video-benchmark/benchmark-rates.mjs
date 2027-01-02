#!/usr/bin/env node
/**
 * Live Pay-Per-Video AI API Pricing Benchmark (Veo 3.1, Seedance 2.6, Wan 3.0, Kling 4.5, Muse Video 2, Runway Gen-4.5)
 * Zero dependencies (Node 18+). Queries https://genmagic.co/api/v1/models live and prints per-second and per-clip USD rates.
 *
 * Usage:
 *   node benchmark-rates.mjs
 *   node benchmark-rates.mjs --seconds 5 --json
 */
const args = process.argv.slice(2);
const wantJson = args.includes("--json");
const secIdx = args.indexOf("--seconds");
const seconds = secIdx >= 0 ? Number(args[secIdx + 1]) || 5 : 5;

const FEATURED = [
  "bytedance/seedance-2.0-mini",
  "x-ai/grok-imagine-video-1.5-lite",
  "meta/muse-video-2",
  "alibaba/wan-3.0",
  "pixverse/pixverse-v7",
  "google/veo-3.1-lite",
  "bytedance/seedance-2.5-flash",
  "alibaba/wan-3.0-prime",
  "kwaivgi/kling-v4.5-preview",
  "alibaba/happywan",
  "sand-ai/magi-2",
  "bytedance/seedance-2.6-flash",
  "alibaba/happywan-prime",
  "google/veo-3.1-fast",
  "runway/gen-4.5",
  "kwaivgi/kling-v4.0",
  "bytedance/seedance-2.6",
  "google/veo-3.1",
];

const res = await fetch("https://genmagic.co/api/v1/models");
if (!res.ok) throw new Error(`Catalog returned HTTP ${res.status}`);
const body = await res.json();
const list = Array.isArray(body) ? body : body.data || [];
const byId = new Map(list.map((m) => [m.id, m]));

const rows = [];
for (const id of FEATURED) {
  const m = byId.get(id);
  if (!m) continue;
  const p = m.pricing || {};
  const v = p.video || {};
  const durs = Array.isArray(v.durations_seconds) ? v.durations_seconds : [];
  const dur = durs.includes(seconds) ? seconds : durs[0] || seconds;
  const rates = v.usd_per_second || {};
  const minRes = Object.keys(rates)[0] || "default";
  const minPerSec = rates[minRes] ?? p.usd_per_unit ?? 0;
  const clipUsd = +(minPerSec * dur).toFixed(4);
  rows.push({
    model: id,
    resolutions: (v.resolutions || []).join(", "),
    audio: v.audio_always ? "included" : v.audio_supported ? "optional" : "silent",
    usd_per_sec_min: +Number(minPerSec).toFixed(5),
    sample_duration_s: dur,
    sample_res: minRes,
    sample_clip_usd: clipUsd,
    failed_clip_usd: 0,
  });
}

if (wantJson) {
  console.log(JSON.stringify({ fetched_at: new Date().toISOString(), source: "https://genmagic.co/api/v1/models", models: rows }, null, 2));
} else {
  console.log(`Pay-Per-Video Live Rates (fetched ${new Date().toISOString().slice(0, 16)} UTC, source: https://genmagic.co/api/v1/models)`);
  console.log("No monthly subscription required. Top-ups from $5 (valid 12 months). Failed clips cost $0.\n");
  console.table(rows);
}
