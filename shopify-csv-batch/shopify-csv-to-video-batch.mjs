#!/usr/bin/env node
/**
 * Shopify CSV to Spend-Capped AI Product Video Batch CLI (zero dependencies, Node 18+).
 *
 * Reads a standard Shopify products_export.csv (Handle, Title, Body (HTML), Type, Image Src),
 * runs a $0 live upfront cost comparison across top commercial video models via GenMagic's
 * public /api/v1/estimate endpoint, and optionally launches a spend-capped multi-clip batch
 * via POST /api/v1/batches using each SKU's product image as the opening frame.
 *
 * Usage:
 *   node shopify-csv-to-video-batch.mjs --csv sample-shopify-products.csv --dry-run
 *   GENMAGIC_API_KEY=gm_live_... node shopify-csv-to-video-batch.mjs \
 *     --csv products_export.csv --model meta/muse-video-2 --duration 5 --resolution 720p --cap-usd 25
 */

import { readFileSync } from "node:fs";

const BASE_URL = (process.env.GENMAGIC_BASE_URL || "https://genmagic.co").replace(/\/+$/, "");
const CLIENT_HEADER = "shopify-csv-batch-cli/1.0.0";
const COMPARE_MODELS = [
  { id: "meta/muse-video-2", resolution: "720p", label: "Meta Muse Video 2 (720p + audio)" },
  { id: "kwaivgi/kling-v4.5-preview", resolution: "1080p", label: "Kling 4.5 Preview (1080p + audio)" },
  { id: "bytedance/seedance-2.6-flash", resolution: "720p", label: "Seedance 2.6 Flash (720p + audio)" },
  { id: "sand-ai/magi-2", resolution: "1080p", label: "Sand AI MAGI-2 (1080p + audio)" },
];

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  }
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());
  return rows.slice(1).map((cols) => {
    const rec = {};
    headers.forEach((h, idx) => {
      rec[h] = (cols[idx] || "").trim();
    });
    return rec;
  });
}

function stripHtml(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buildSkuItems(records, limit = 100) {
  const seen = new Set();
  const items = [];
  for (const r of records) {
    const handle = r.Handle || r.handle || r.SKU || "";
    const title = r.Title || r.title || handle;
    if (!title) continue;
    const key = (handle || title).toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);

    const desc = stripHtml(r["Body (HTML)"] || r.Description || "").slice(0, 180);
    const productType = r.Type || r.Category || "product";
    const imageUrl = (r["Image Src"] || r.image_url || "").trim();
    const prompt = `Smooth commercial 9:16 product reel showcasing ${title} (${productType}). ${desc ? desc + " " : ""}Subtle camera push-in, crisp studio lighting, natural motion, keep product geometry, label, and colors faithful to the opening frame.`;

    const item = { prompt };
    if (/^https?:\/\//i.test(imageUrl) && !imageUrl.includes("example.com")) {
      item.image = imageUrl;
    }
    items.push({ handle, title, ...item });
    if (items.length >= limit) break;
  }
  return items;
}

export async function estimateModel(model, count, duration, resolution) {
  const res = await fetch(`${BASE_URL}/api/v1/estimate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-GenMagic-Client": CLIENT_HEADER,
    },
    body: JSON.stringify({
      model,
      count,
      duration,
      resolution,
      generate_audio: true,
    }),
  });
  if (!res.ok) {
    throw new Error(`Estimate failed for ${model}: HTTP ${res.status}`);
  }
  return res.json();
}

function parseArgs(argv) {
  const out = {
    csv: "",
    model: "meta/muse-video-2",
    duration: 5,
    resolution: "720p",
    aspect: "9:16",
    capUsd: 25,
    limit: 100,
    dryRun: false,
    style: "Commercial studio product lighting, smooth gimbal movement, crisp e-commerce reel finish",
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--csv") out.csv = argv[++i] || "";
    else if (a === "--model") out.model = argv[++i] || out.model;
    else if (a === "--duration") out.duration = Number(argv[++i]) || 5;
    else if (a === "--resolution") out.resolution = argv[++i] || "720p";
    else if (a === "--aspect") out.aspect = argv[++i] || "9:16";
    else if (a === "--cap-usd") out.capUsd = Number(argv[++i]) || 25;
    else if (a === "--limit") out.limit = Number(argv[++i]) || 100;
    else if (a === "--style") out.style = argv[++i] || out.style;
    else if (a === "--dry-run") out.dryRun = true;
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.csv) {
    console.error("Usage: node shopify-csv-to-video-batch.mjs --csv <products_export.csv> [--dry-run] [--model meta/muse-video-2] [--duration 5] [--resolution 720p] [--cap-usd 25]");
    process.exit(1);
  }

  const records = parseCsv(readFileSync(args.csv, "utf8"));
  const skus = buildSkuItems(records, args.limit);
  if (skus.length === 0) {
    console.error("No valid product rows found in CSV.");
    process.exit(1);
  }

  console.log(`Loaded ${skus.length} unique SKUs from ${args.csv} (${args.duration}s, ${args.aspect}).\n`);
  console.log("Live $0 Model Cost Comparison (failed clips cost $0):");
  for (const m of COMPARE_MODELS) {
    const q = await estimateModel(m.id, skus.length, args.duration, m.resolution);
    const per = Number(q.per_call_usd ?? 0).toFixed(3);
    const tot = Number(q.total_usd ?? 0).toFixed(2);
    console.log(`  - ${m.label.padEnd(36)} | $${per}/SKU | ${skus.length} SKUs = $${tot}`);
  }

  if (args.dryRun) {
    console.log("\nDry-run complete ($0 spent). Remove --dry-run and set GENMAGIC_API_KEY to launch the spend-capped batch.");
    console.log("Get a key: https://genmagic.co/get-api-key?utm_source=github-shopify-csv&utm_medium=cli&utm_campaign=ecommerce-batch");
    console.log("Enable Auto Top-Up for continuous catalog runs: https://genmagic.co/credits?utm_source=github-shopify-csv&utm_medium=cli&utm_campaign=ecommerce-batch");
    return;
  }

  const apiKey = (process.env.GENMAGIC_API_KEY || "").trim();
  if (!apiKey) {
    console.error("\nSet GENMAGIC_API_KEY to launch a live batch (get one at https://genmagic.co/get-api-key?utm_source=github-shopify-csv).");
    process.exit(1);
  }

  const payload = {
    type: "video",
    name: `Shopify Catalog Batch (${skus.length} SKUs)`,
    model: args.model,
    duration: args.duration,
    resolution: args.resolution,
    aspect_ratio: args.aspect,
    style: args.style,
    max_total_cents: Math.round(args.capUsd * 100),
    items: skus.map(({ prompt, image }) => (image ? { prompt, image } : { prompt })),
  };

  const res = await fetch(`${BASE_URL}/api/v1/batches`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "X-GenMagic-Client": CLIENT_HEADER,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    console.error(`Batch request failed (HTTP ${res.status}):`, JSON.stringify(data, null, 2));
    if (res.status === 402) {
      console.error("Top up or enable Auto Top-Up at https://genmagic.co/credits?utm_source=github-shopify-csv");
    }
    process.exit(1);
  }
  console.log("\nBatch launched:", JSON.stringify(data, null, 2));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
