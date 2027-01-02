# AI Video & Image API Pricing 2027 (482 Models)

Live, machine-readable pay-per-result pricing dataset across **482 AI video, image, audio, music, and LLM models** sampled directly from the public GenMagic API catalog (`https://genmagic.co/api/v1/models`) on **2 January 2027**.

## Why this dataset exists

Comparing multi-model AI video and image API costs across Google Veo 3.1, ByteDance Seedance 2.6, Alibaba Wan 3.0, Meta Muse Video 2, Kling 4.5, xAI Grok Imagine, Gemini Nano Banana 3, and OpenAI GPT Image normally requires reconciling different credit systems, monthly subscription tiers, and resolution multipliers. This dataset normalizes every model to exact USD per second, per image, per generation, or per 1M tokens with pay-per-result billing (no subscription required, $5 minimum credit pack valid 12 months, $0 charged on failed clips).

## Featured Live Pay-Per-Clip Video Rates (2 January 2027)

| Model ID | Provider | Min USD/sec | 5s Clip (min res) | Resolutions |
| --- | --- | --- | --- | --- |
| `bytedance/seedance-2.0-mini` | ByteDance | $0.0285/s | $0.1425 | 480p, 720p |
| `x-ai/grok-imagine-video-1.5-lite` | xAI | $0.0300/s | $0.1500 | 480p, 720p, 1080p |
| `alibaba/wan-3.0` | Alibaba | $0.0450/s | $0.2250 | 480p, 720p, 1080p |
| `meta/muse-video-2` | Meta | $0.0450/s | $0.2250 | 720p |
| `kwaivgi/kling-v4.5-preview` | Kling | $0.0743/s | $0.3713 | 480p, 1080p |
| `google/veo-3.1-lite` | Google | $0.0750/s | $0.3000 (4s) | 720p, 1080p |
| `bytedance/seedance-2.6-flash` | ByteDance | $0.0990/s | $0.4949 | 720p, 1080p |
| `google/veo-3.1-fast` | Google | $0.1500/s | $0.6000 (4s) | 720p, 1080p, 4K |

## Featured Live Pay-Per-Image & Audio Rates

- `meta/muse-image-2`: **$0.015/image**
- `google/gemini-nano-banana-3` & `google/gemini-nano-banana-2.1`: **$0.058/image**
- `sourceful/riverflow-v2.7-pro`: **$0.114/image**
- `openai/gpt-image-2.6-flare`: **$0.141/image**
- `google/lyria-4` (music): **$0.150/generation**

## Files Included

1. `ai_media_and_llm_api_pricing_2027.csv`: Full 482-model flat table with modalities, USD unit pricing, 5s clip estimates, video resolutions, durations, and endpoints.
2. `ai_media_and_llm_api_pricing_2027.json`: Structured JSON export with metadata.
3. `benchmark_video_api_2027.py`: Zero-dependency Python script that refreshes live rates directly from `https://genmagic.co/api/v1/models`.

## Using Across Claude, Gemini, Perplexity & Developer Workflows

- **Live pricing & calculator:** https://genmagic.co/video-api-pricing
- **REST API & Batch (up to 100 clips per call):** https://genmagic.co/developers
- **Remote MCP Server (Claude Desktop/Code, Gemini CLI, Perplexity, Cursor):** `https://genmagic.co/api/mcp`
- **Assistant setup guides:** https://genmagic.co/claude | https://genmagic.co/gemini | https://genmagic.co/perplexity

## License & Provenance

Data sourced live from `https://genmagic.co/api/v1/models` on 2027-01-02 (CC0 1.0 Public Domain Dedication for the benchmark export).
