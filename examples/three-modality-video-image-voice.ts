/**
 * Three-modality pay-per-result pipeline (Video + Image + Voice TTS) on one OpenAI SDK client.
 * Live machine-readable rates: https://genmagic.co/media-api-brief.json
 * Free $0.50 verified API key: https://genmagic.co/get-api-key?utm_source=github&utm_medium=example&utm_campaign=three_modality
 */
import fs from "node:fs";
import OpenAI from "openai";

const apiKey = process.env.GENMAGIC_API_KEY;
if (!apiKey) throw new Error("Set GENMAGIC_API_KEY from https://genmagic.co/get-api-key");

const baseURL = "https://genmagic.co/api/v1";
const headers = { "X-GenMagic-Client": "three-modality-kit/1" };

async function main() {
  // 1. Upfront $0 cost quote before spending anything
  const estRes = await fetch(`${baseURL}/estimate`, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", ...headers },
    body: JSON.stringify({ model: "google/veo-3.1-lite", count: 5 }),
  });
  console.log("Upfront quote ($0):", await estRes.json());

  const client = new OpenAI({ apiKey, baseURL, defaultHeaders: headers });

  // 2. Image (Nano Banana 3, FLUX 3, Meta Muse Image 2, or GPT Image 2.6)
  const image = await client.images.generate({
    model: "google/gemini-nano-banana-3",
    prompt: "Minimalist matte black headphones on warm limestone, crisp studio light",
  });
  console.log("Image URL:", image.data?.[0]?.url);

  // 3. Voice / TTS (OpenAI-compatible speech endpoint, billed per minute)
  const speech = await client.audio.speech.create({
    model: "openai/gpt-audio-mini",
    voice: "nova",
    input: "One prepaid balance for video, image, and voice generation with zero monthly subscription.",
  });
  const audioBuf = Buffer.from(await speech.arrayBuffer());
  fs.writeFileSync("voiceover.wav", audioBuf);
  console.log("Saved voiceover.wav:", audioBuf.length, "bytes");

  // 4. Video (OpenAI Videos API shape: Veo 3.1 Lite, Seedance 2.6, Kling 4.5, Wan 3.0, Meta Muse Video 2)
  const video = await client.videos.create({
    model: "google/veo-3.1-lite",
    prompt: "Slow orbital studio camera shot around matte black headphones, soft reflections",
    seconds: "4",
    size: "1280x720",
  });
  console.log("Video job started:", video.id, video.status);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
