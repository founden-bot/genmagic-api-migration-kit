#!/usr/bin/env python3
"""
Live 2027 Multi-Model AI Video, Image, Audio & LLM Cost Estimator.
Fetches current per-second / per-image rates directly from https://genmagic.co/api/v1/models
(no API key required for live catalog reads; pay-as-you-go execution starts at $5, valid 12 months, $0 on failed clips).
Works with Claude (MCP), Gemini CLI/ADK, Perplexity, Cursor, n8n, Make, and plain Python.
"""
import json
import urllib.request

CATALOG_URL = "https://genmagic.co/api/v1/models"
FEATURED_VIDEO = [
    "bytedance/seedance-2.0-mini",
    "x-ai/grok-imagine-video-1.5-lite",
    "alibaba/wan-3.0",
    "meta/muse-video-2",
    "kwaivgi/kling-v4.5-preview",
    "google/veo-3.1-lite",
    "bytedance/seedance-2.6-flash",
    "google/veo-3.1-fast",
]

def main():
    req = urllib.request.Request(CATALOG_URL, headers={"User-Agent": "ai-video-pricing-benchmark/2027"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode())
    models = {m["id"]: m for m in data.get("data", [])}
    print(f"Live catalog count: {len(models)} models ({CATALOG_URL})\n")
    print(f"{'Model ID':36s} | {'Min $/s':>8s} | {'5s Clip':>8s} | {'Resolutions'}")
    print("-" * 78)
    for mid in FEATURED_VIDEO:
        m = models.get(mid)
        if not m:
            continue
        p = m.get("pricing", {})
        u = float(p.get("usd_per_unit") or 0)
        res = ", ".join((p.get("video") or {}).get("resolutions") or [])
        print(f"{mid:36s} | ${u:7.4f} | ${u*5:7.3f} | {res}")

if __name__ == "__main__":
    main()
