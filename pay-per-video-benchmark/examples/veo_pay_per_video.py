"""Run Google Veo 3.1 Lite / Fast / Standard pay-per-video via REST (no monthly subscription).

Requires:
  export GENMAGIC_API_KEY="gm_..."   # Free $0.50 starter credit at https://genmagic.co/get-api-key
  pip install requests
"""
import os, time, requests

API_KEY = os.environ["GENMAGIC_API_KEY"]
BASE = "https://genmagic.co/api/v1"
HEADERS = {"Authorization": f"Bearer {API_KEY}", "Content-Type": "application/json"}

# 1. Quote exact USD cost before spending a cent ($0 API call)
quote = requests.post(
    f"{BASE}/estimate",
    headers=HEADERS,
    json={"model": "google/veo-3.1-lite", "seconds": 4, "resolution": "720p", "audio": True},
    timeout=30,
).json()
print("Upfront exact quote:", quote)

# 2. Submit pay-per-video job (failed clips automatically cost $0)
job = requests.post(
    f"{BASE}/videos",
    headers=HEADERS,
    json={
        "model": "google/veo-3.1-lite",
        "prompt": "Slow dolly push-in on a ceramic espresso cup steaming on a sunlit oak table, shallow depth of field",
        "seconds": 4,
        "resolution": "720p",
        "audio": True,
    },
    timeout=30,
).json()
print("Job started:", job)

# 3. Poll until completed
job_id = job["id"]
while True:
    status = requests.get(f"{BASE}/videos/{job_id}", headers=HEADERS, timeout=30).json()
    if status.get("status") in ("completed", "failed"):
        print("Final:", status)
        break
    time.sleep(5)
