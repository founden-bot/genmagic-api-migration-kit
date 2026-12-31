#!/usr/bin/env python3
"""
Run Meta Muse Image 2 + Meta Muse Video 2 + $0 upfront cost estimate on one pay-per-result balance.
Docs & live pricing: https://genmagic.co/meta-ai?utm_source=github&utm_medium=example&utm_campaign=meta_muse
Free $0.50 verified starter credit (no card): https://genmagic.co/get-api-key?utm_source=github&utm_medium=example&utm_campaign=meta_muse
"""
import json
import os
import urllib.request
from openai import OpenAI

API_KEY = os.environ["GENMAGIC_API_KEY"]
BASE_URL = "https://genmagic.co/api/v1"

# 1. Quote exact cost up front ($0 charge, no surprises)
req = urllib.request.Request(
    f"{BASE_URL}/estimate",
    data=json.dumps({"model": "meta/muse-video-2", "count": 5}).encode(),
    headers={
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json",
        "X-GenMagic-Client": "meta-ai-kit/1",
    },
    method="POST",
)
with urllib.request.urlopen(req, timeout=20) as resp:
    print("Upfront $0 estimate:", resp.read().decode())

client = OpenAI(
    api_key=API_KEY,
    base_url=BASE_URL,
    default_headers={"X-GenMagic-Client": "meta-ai-kit/1"},
)

# 2. Generate a product photo with Meta Muse Image 2
img = client.images.generate(
    model="meta/muse-image-2",
    prompt="Editorial studio photo of a ceramic coffee dripper on warm oak, morning sunlight",
)
print("Image URL:", img.data[0].url)

# 3. Generate a 5-second video clip with Meta Muse Video 2 (failed calls cost $0)
video = client.videos.create_and_poll(
    model="meta/muse-video-2",
    prompt="Slow push-in on steam rising from a ceramic coffee dripper in morning sunlight",
    seconds="5",
    size="1280x720",
)
print("Video job:", video.id, video.status)
