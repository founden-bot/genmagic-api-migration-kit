"""
Using GenMagic with Python AI agent frameworks (LangChain, CrewAI, PydanticAI, Agno, Google ADK).
Install:
  pip install genmagic langchain-genmagic pydantic-ai-genmagic
Docs: https://genmagic.co/python-sdk
"""
import os
from genmagic import GenMagic

gm = GenMagic(api_key=os.environ["GENMAGIC_API_KEY"])

# Upfront $0 cost estimate so autonomous agents never exceed a campaign cap
quote = gm.estimate_batch(
    type="video",
    model="meta/muse-video-2",
    items=[
        {"custom_id": "hook-a", "prompt": "Overhead espresso pour into glass, crisp natural daylight"},
        {"custom_id": "hook-b", "prompt": "Barista steaming oat milk in slow motion, warm cafe light"},
    ],
)
print("Quoted batch cents:", quote["estimated_total_cents"], "Covered:", quote.get("covered"))
