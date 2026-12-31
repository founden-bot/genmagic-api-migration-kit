/**
 * Drop-in replacement for @runwayml/sdk image-to-video + native Continue/Prepend Extend.
 * Docs: https://genmagic.co/migrate?from=runway & https://genmagic.co/production-video-api
 */
const API_BASE = "https://genmagic.co/api/v1";
const API_KEY = process.env.GENMAGIC_API_KEY;
if (!API_KEY) throw new Error("Set GENMAGIC_API_KEY first.");

async function runwayMigrationDemo() {
  const start = await fetch(`${API_BASE}/videos`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Idempotency-Key": "runway-migrate-001",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "meta/muse-video-2",
      image: "https://example.com/product-hero.jpg",
      prompt: "Smooth 360 turntable reveal on brushed concrete with soft studio key light",
      duration: 5,
      sound: true,
      max_cost_cents: 60,
    }),
  });
  const created = await start.json();
  console.log("Started clip:", created.id);

  // Native Continue or Prepend extension on any existing MP4
  const ext = await fetch(`${API_BASE}/videos/extend`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      "Idempotency-Key": "runway-extend-001",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "meta/muse-video-2",
      video: "https://example.com/existing-5s.mp4",
      direction: "continue",
      prompt: "Camera pulls back smoothly across the sunlit countertop",
      duration: 5,
      generate_audio: true,
      max_cost_cents: 100,
    }),
  });
  console.log("Started extend:", await ext.json());
}

runwayMigrationDemo().catch(console.error);
