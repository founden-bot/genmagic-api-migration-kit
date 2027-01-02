"""Run ByteDance Seedance 2.6 Flash / 2.6 / 2.0 Mini pay-per-video (no monthly subscription).

Switch between Seedance 2.0 Mini ($0.0285/s), Seedance 2.6 Flash ($0.09897/s), and Seedance 2.6 ($0.2463/s)
on the same prepaid credit balance. Failed clips cost $0.
"""
import os, time, requests

API_KEY = os.environ["GENMAGIC_API_KEY"]
BASE = "https://genmagic.co/api/v1"
HEADERS = {"Authorization": f"Bearer {API_KEY}", "Content-Type": "application/json"}

job = requests.post(
    f"{BASE}/videos",
    headers=HEADERS,
    json={
        "model": "bytedance/seedance-2.6-flash",
        "prompt": "A streetwear runner sprints across a neon-lit Tokyo crosswalk in light rain, handheld 35mm cinema camera",
        "seconds": 5,
        "resolution": "720p",
    },
    timeout=30,
).json()
print("Seedance job:", job)
