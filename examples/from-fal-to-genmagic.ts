/**
 * Drop-in replacement for @fal-ai/client video + image calls using GenMagic REST/SDK.
 * Setup: export GENMAGIC_API_KEY="gm_live_..." (free $0.50 key at https://genmagic.co/get-api-key)
 */

const API_BASE = "https://genmagic.co/api/v1";
const API_KEY = process.env.GENMAGIC_API_KEY;
if (!API_KEY) throw new Error("Set GENMAGIC_API_KEY first.");

async function quoteAndGenerateVideo() {
  // 1. $0 dry-run quote before spending a cent
  const quoteRes = await fetch(`${API_BASE}/estimate`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type: "video",
      model: "google/veo-3.1-lite",
      duration: 6,
      resolution: "720p",
      sound: true,
    }),
  });
  const quote = await quoteRes.json();
  console.log("Upfront quote (cents):", quote);

  // 2. Start video with Idempotency-Key and hard spend cap
  const runRes = await fetch(`${API_BASE}/videos`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Idempotency-Key": "migration-fal-demo-001",
      "X-GenMagic-Fallback-Model": "auto",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "google/veo-3.1-lite",
      prompt: "Slow tracking shot over a misty pine ridge at dawn",
      aspect_ratio: "16:9",
      duration: 6,
      sound: true,
      max_cost_cents: 100,
    }),
  });
  const job = await runRes.json();
  console.log("Started job:", job.id, "Cost header:", runRes.headers.get("X-Cost-Cents"));
}

quoteAndGenerateVideo().catch(console.error);
