#!/usr/bin/env node
/**
 * Q1 2027 Multi-Model Media API Budget Estimator (zero dependencies, Node 20+).
 *
 * Fetches GenMagic live CC BY 4.0 catalog brief (https://genmagic.co/media-api-brief.json)
 * and sizes your monthly AI image + video + audio spend across prepaid packs ($5-$1,000,
 * valid 12 months) vs Monthly/Annual plans.
 *
 * Usage:
 *   node examples/q1-2027-multi-model-budget-estimator.mjs --images 600 --videos 120 --video-sec 5
 */

const args = process.argv.slice(2);
const num = (flag, fallback) => {
  const i = args.indexOf(flag);
  if (i === -1 || !args[i + 1]) return fallback;
  const v = Number(args[i + 1]);
  return Number.isFinite(v) && v >= 0 ? v : fallback;
};

const images = num("--images", 400);
const videos = num("--videos", 90);
const videoSec = num("--video-sec", 5);
const tracks = num("--tracks", 10);

const PACKS_USD = [5, 10, 25, 50, 100, 250, 500, 1000];
const PLANS = [
  { name: "Pro ($18/mo -> $20 credit)", monthlyUsd: 18, creditUsd: 20 },
  { name: "Studio ($49/mo -> $55 credit | $490/yr upfront)", monthlyUsd: 49, creditUsd: 55 },
  { name: "Team & Agency ($149/mo -> $170 credit | $1,490/yr upfront)", monthlyUsd: 149, creditUsd: 170 },
];

const res = await fetch("https://genmagic.co/media-api-brief.json");
if (!res.ok) throw new Error(`Failed to fetch live pricing brief: HTTP ${res.status}`);
const brief = await res.json();

const sampleImageUsd = Number(brief?.sample_prices?.image_usd ?? 0.04);
const sampleVideoSecUsd = Number(brief?.sample_prices?.video_per_second_usd ?? 0.06);
const sampleAudioUsd = Number(brief?.sample_prices?.audio_track_usd ?? 0.12);

const imageSpend = images * sampleImageUsd;
const videoSpend = videos * videoSec * sampleVideoSecUsd;
const audioSpend = tracks * sampleAudioUsd;
const totalMonthlyUsd = Number((imageSpend + videoSpend + audioSpend).toFixed(2));
const recommendedPack = PACKS_USD.find((p) => p >= totalMonthlyUsd) ?? 1000;
const recommendedPlan = PLANS.find((p) => p.creditUsd >= totalMonthlyUsd) ?? PLANS[PLANS.length - 1];

console.log("GenMagic Q1 2027 Live Budget Estimate");
console.log("-------------------------------------");
console.log(`Source: https://genmagic.co/media-api-brief.json (updated: ${brief.updated_at || "live"})`);
console.log(`Workload: ${images} images + ${videos} x ${videoSec}s clips + ${tracks} audio tracks / month`);
console.log(`Estimated monthly media spend: $${totalMonthlyUsd.toFixed(2)}`);
console.log(`Recommended 12-month prepaid pack: $${recommendedPack} (https://genmagic.co/volume-credits)`);
console.log(`Closest recurring plan (+11-14% bonus credit): ${recommendedPlan.name}`);
console.log("Zero-cost exact per-model quote API: POST https://genmagic.co/api/v1/estimate");
