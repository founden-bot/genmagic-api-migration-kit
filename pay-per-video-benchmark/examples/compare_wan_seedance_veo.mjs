/**
 * Run Alibaba Wan 3.0 / HappyWan / Kling 4.5 / Muse Video 2 pay-per-video in Node.js (zero dependencies).
 * Compare models on one prepaid credit balance with no monthly subscription: https://genmagic.co/video-api-pricing
 */
const API_KEY = process.env.GENMAGIC_API_KEY;
if (!API_KEY) throw new Error("Set GENMAGIC_API_KEY (get one at https://genmagic.co/get-api-key)");

const BASE = "https://genmagic.co/api/v1";
const headers = { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" };

// Compare upfront cost across 4 video families before generating ($0 quote)
for (const model of ["alibaba/wan-3.0", "bytedance/seedance-2.6-flash", "google/veo-3.1-lite", "kwaivgi/kling-v4.5-preview"]) {
  const r = await fetch(`${BASE}/estimate`, {
    method: "POST",
    headers,
    body: JSON.stringify({ model, seconds: 5, resolution: "720p" }),
  });
  console.log(model, "->", await r.json());
}
