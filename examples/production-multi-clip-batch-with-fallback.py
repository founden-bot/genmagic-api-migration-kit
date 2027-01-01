#!/usr/bin/env python3
"""
Production Multi-Clip Video Batch Runner for GenMagic (stdlib only, Python 3.9+).

Demonstrates the complete pay-per-result multi-clip workflow:
  1. Check live balance and 1-click Auto Top-Up URL via GET /api/v1/usage
  2. Price a multi-clip batch up front via POST /api/v1/batches (estimate_only: true)
  3. Submit up to 100 clips in parallel (8 concurrent) with Idempotency-Key + max_total_cents
  4. Handle waiting_for_credit cleanly using the signed one-click pay_url / auto_top_up_url
  5. Recover from any vendor-specific clip failure ($0 charged) using suggested_alternatives
  6. Stitch finished clips into one MP4 for free via POST /api/v1/videos/join

Get an API key (free starter credit, no subscription):
  https://genmagic.co/get-api-key?utm_source=github&utm_medium=example&utm_campaign=batch_fallback_py

Usage:
  export GENMAGIC_API_KEY="gm_..."
  python3 production-multi-clip-batch-with-fallback.py
"""
import json
import os
import sys
import time
import urllib.error
import urllib.request
from datetime import date

BASE = os.environ.get("GENMAGIC_BASE_URL", "https://genmagic.co").rstrip("/")
KEY = os.environ.get("GENMAGIC_API_KEY", "").strip()
MODEL = os.environ.get("GENMAGIC_VIDEO_MODEL", "google/veo-3.1-lite")

if not KEY:
    sys.exit("Set GENMAGIC_API_KEY first: https://genmagic.co/get-api-key?utm_source=github&utm_medium=example&utm_campaign=batch_fallback_py")


def api(method: str, path: str, body=None, idempotency_key: str | None = None):
    headers = {
        "Authorization": f"Bearer {KEY}",
        "Content-Type": "application/json",
        "X-GenMagic-Client": "migration-kit-py/1.1",
    }
    if idempotency_key:
        headers["Idempotency-Key"] = idempotency_key
    data = json.dumps(body).encode("utf-8") if body is not None else None
    req = urllib.request.Request(f"{BASE}{path}", data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        raw = e.read().decode("utf-8", "replace")
        try:
            return e.code, json.loads(raw)
        except Exception:
            return e.code, {"error": {"message": raw}}


def main():
    # 1. Inspect balance, burn rate, batch limit (100 for any paid credit buyer), and 1-click Auto Top-Up URL
    st, usage = api("GET", "/api/v1/usage")
    if st != 200:
        sys.exit(f"Usage check failed ({st}): {usage}")
    print(f"Balance: ${usage.get('balance_usd', 0):.2f} | Max batch items: {usage.get('funding', {}).get('batch_max_items', 12)}")
    auto_url = (usage.get("funding") or {}).get("auto_top_up_url")
    if auto_url:
        print(f"1-click Auto Top-Up (no sign-in): {auto_url}")

    items = [
        {"custom_id": "scene-01", "prompt": "Close-up of espresso pouring into a glass cup on warm oak, morning window light, smooth slow motion"},
        {"custom_id": "scene-02", "prompt": "Steam rising off freshly baked sourdough loaf being sliced on a linen table, crisp natural audio"},
        {"custom_id": "scene-03", "prompt": "Wide tracking shot of a sunlit modern cafe counter as two lattes are placed on a wooden tray"},
    ]

    # 2. Free upfront estimate (no credit spent)
    quote_body = {
        "type": "video",
        "model": MODEL,
        "aspect_ratio": "9:16",
        "duration": 6,
        "resolution": "720p",
        "generate_audio": True,
        "items": items,
        "estimate_only": True,
    }
    st, quote = api("POST", "/api/v1/batches", quote_body)
    if st != 200:
        sys.exit(f"Quote failed ({st}): {quote}")
    est_cents = quote["estimated_total_cents"]
    print(f"Quote for {len(items)} clips on {quote['model']}: ${est_cents / 100:.2f} (covered={quote.get('covered')})")
    if not quote.get("covered"):
        refill = quote.get("refill") or {}
        print("Balance short. Top up in 1 click (no sign-in):", refill.get("top_up_url") or refill.get("balance_url"))
        return

    # 3. Submit with Idempotency-Key + 10% spend cap (max_total_cents)
    run_body = {k: v for k, v in quote_body.items() if k != "estimate_only"}
    run_body["max_total_cents"] = int(est_cents * 1.1) + 1
    idem = f"cafe-batch-{date.today().isoformat()}"
    st, batch = api("POST", "/api/v1/batches", run_body, idempotency_key=idem)
    if st not in (200, 202):
        sys.exit(f"Batch start failed ({st}): {batch}")
    batch_id = batch["id"]
    print(f"Started batch {batch_id} ({len(items)} clips, up to 8 in parallel)")

    # 4. Poll until completed (or print signed 1-click resume URL if waiting_for_credit)
    while True:
        st, cur = api("GET", f"/api/v1/batches/{batch_id}")
        status = cur.get("status")
        counts = cur.get("counts") or {}
        print(f"  status={status} completed={counts.get('completed', 0)}/{counts.get('total', len(items))} failed={counts.get('failed', 0)}")
        if status == "waiting_for_credit":
            print(f"Batch paused on credit ({cur.get('remaining_items')} items left, ~${(cur.get('estimated_remaining_cents', 0))/100:.2f}).")
            print("Resume in 1 click (batch continues automatically once topped up):", cur.get("pay_url") or cur.get("review_url"))
            return
        if status in ("completed", "cancelled"):
            break
        time.sleep(15)

    # 5. Collect finished URLs (and note any failed clip which cost $0)
    urls = []
    for it in cur.get("items", []):
        if it.get("status") == "completed" and it.get("url"):
            urls.append(it["url"])
            print(f"  OK {it['custom_id']}: {it['url']} (${(it.get('cost_cents') or 0)/100:.2f})")
        elif it.get("status") == "failed":
            print(f"  FAILED {it['custom_id']} ($0 charged): {it.get('error')}")
            # For single-clip polls (GET /api/v1/videos/{id}), read `suggested_alternatives`
            # to retry on a different vendor model with zero double-charging.

    # 6. Stitch finished clips into one MP4 for free ($0)
    if len(urls) >= 2:
        st, joined = api("POST", "/api/v1/videos/join", {"videos": urls})
        print(f"Joined film ({st}):", joined.get("url") or joined.get("id") or joined)


if __name__ == "__main__":
    main()
