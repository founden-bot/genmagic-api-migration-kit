"""
Drop-in replacement for Replicate / OpenAI Sora & DALL-E pipelines using GenMagic.
Setup:
  pip install genmagic openai
  export GENMAGIC_API_KEY="gm_live_..."
"""
import os
from openai import OpenAI
from genmagic import GenMagic

api_key = os.environ["GENMAGIC_API_KEY"]

# 1. Official OpenAI SDK with a 2-line base_url swap for images/speech/chat
client = OpenAI(api_key=api_key, base_url="https://genmagic.co/api/v1")
img = client.images.generate(
    model="black-forest-labs/flux-3-1-image",
    prompt="Minimal studio product photo of a matte ceramic pour-over kettle on sunlit oak",
)
print("Image URL:", img.data[0].url)

# 2. Zero-cost upfront batch quote before running multi-SKU video renders
gm = GenMagic(api_key=api_key)
quote = gm.estimate_batch(
    type="video",
    model="bytedance/seedance-2.6-flash",
    items=[
        {"custom_id": "sku-101", "prompt": "Turntable spin of ceramic kettle, crisp studio reflections"},
        {"custom_id": "sku-102", "prompt": "Pour-over coffee macro shot with rising morning steam"},
    ],
)
print("Batch estimate (cents):", quote["estimated_total_cents"])
