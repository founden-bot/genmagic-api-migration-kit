"""
1-line drop-in migration from xAI / OpenAI SDKs to GenMagic for Grok Imagine Video 1.5,
Grok Imagine Image 2.0, Veo 3.1 Lite, Seedance 2.6, Kling 4.5, and Wan 3.0 on one key.

Docs: https://genmagic.co/grok
Budget & Migration Guide: https://genmagic.co/blog/q1-2027-ai-video-image-api-budget-migration-guide
"""
import os
import json
import urllib.request
from openai import OpenAI

API_KEY = os.environ["GENMAGIC_API_KEY"]
BASE_URL = "https://genmagic.co/api/v1"


def quote_zero_cost(model: str, count: int = 1) -> dict:
    """Quote exact USD spend at $0 before triggering any generation job."""
    req = urllib.request.Request(
        f"{BASE_URL}/estimate",
        data=json.dumps({"model": model, "count": count}).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {API_KEY}",
            "Content-Type": "application/json",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main() -> None:
    # 1. Pre-flight $0 quote
    quote = quote_zero_cost("x-ai/grok-imagine-video-1.5", count=10)
    print("Pre-flight quote (10 clips):", json.dumps(quote, indent=2))

    # 2. Drop-in OpenAI / xAI client pointing at GenMagic
    client = OpenAI(
        api_key=API_KEY,
        base_url=BASE_URL,
        default_headers={
            "X-GenMagic-Max-Cost-Cents": "500",
            "X-GenMagic-Fallback-Model": "auto",
        },
    )

    # Generate an image with Grok Imagine Image 2.0 (or swap to google/gemini-nano-banana-2.1)
    image = client.images.generate(
        model="x-ai/grok-imagine-image-2.0",
        prompt="Minimal matte titanium espresso grinder on warm limestone, crisp studio key light",
    )
    print("Image URL:", image.data[0].url)

    # Generate a clip with Grok Imagine Video 1.5 (or swap to google/veo-3.1-lite / bytedance/seedance-2.6-flash)
    video = client.videos.create_and_poll(
        model="x-ai/grok-imagine-video-1.5",
        prompt="Smooth macro camera orbit around a matte titanium espresso grinder as fresh grounds fall",
        seconds="5",
        size="1280x720",
    )
    print("Video job:", video.id, video.status)


if __name__ == "__main__":
    main()
