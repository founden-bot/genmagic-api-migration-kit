# Pay-Per-Video AI API Pricing Benchmark (2027): Veo 3.1, Seedance 2.6, Wan 3.0, Kling 4.5 & Muse Video 2

Live, verifiable pay-as-you-go pricing matrix and runnable API examples for running **Google Veo 3.1**, **ByteDance Seedance 2.6 / 2.0 Mini**, **Alibaba Wan 3.0 / HappyWan**, **Kling 4.5 / 4.0**, **Meta Muse Video 2**, and **Runway Gen-4.5** on **one prepaid credit balance with no monthly subscription**.

- **Zero monthly subscription required:** Prepaid top-ups start at **$5** (credits stay valid for 12 months; optional Auto Top-Up with monthly spend caps).
- **Zero cost on failed clips:** Upstream provider errors or blocked generations automatically cost **$0**.
- **Exact upfront price before render:** Every clip price is returned live via `GET /api/v1/models` and `POST /api/v1/estimate`.
- **Both Web Studio and REST/MCP API share one balance:** Use the visual studio at [genmagic.co/pay-as-you-go-ai-video-generator](https://genmagic.co/pay-as-you-go-ai-video-generator) or the unified API at [genmagic.co/video-api-pricing](https://genmagic.co/video-api-pricing).

## Live Verified Pay-Per-Clip Rates (Snapshot: January 2, 2027)

Run `node benchmark-rates.mjs` anytime to pull fresh live rates directly from `https://genmagic.co/api/v1/models`.

| Model ID | Lab | Min Rate / sec | Sample Clip Price | Resolutions | Native Audio | Failed Clip |
| :--- | :--- | ---: | ---: | :--- | :--- | ---: |
| `bytedance/seedance-2.0-mini` | ByteDance | $0.0285/s (480p) | **$0.14** (5s 480p) | 480p, 720p | Supported | $0 |
| `x-ai/grok-imagine-video-1.5-lite` | xAI | $0.0300/s (480p) | **$0.15** (5s 480p) | 480p, 720p, 1080p | Supported | $0 |
| `google/veo-3.1-lite` | Google | $0.0450/s (720p silent) / $0.075/s (audio) | **$0.18** (4s silent) / **$0.30** (4s audio) | 720p, 1080p | Optional | $0 |
| `meta/muse-video-2` | Meta | $0.0450/s (720p) | **$0.23** (5s 720p) | 720p | Included | $0 |
| `alibaba/wan-3.0` | Alibaba | $0.0450/s (480p) / $0.09/s (720p) | **$0.23** (5s 480p) / **$0.45** (5s 720p) | 480p, 720p, 1080p | Supported | $0 |
| `pixverse/pixverse-v7` | PixVerse | $0.0533/s (480p) / $0.1067/s (720p) | **$0.27** (5s 480p) | 480p, 720p, 1080p, 2K | Supported | $0 |
| `bytedance/seedance-2.5-flash` | ByteDance | $0.0656/s (480p) / $0.1474/s (720p) | **$0.33** (5s 480p) | 480p, 720p | Supported | $0 |
| `alibaba/wan-3.0-prime` | Alibaba | $0.0714/s (480p) / $0.147/s (720p) | **$0.36** (5s 480p) | 480p, 720p, 1080p | Supported | $0 |
| `kwaivgi/kling-v4.5-preview` | Kling | $0.0743/s (480p) / $0.2768/s (1080p) | **$0.37** (5s 480p) | 480p, 1080p | Included | $0 |
| `alibaba/happywan` | Alibaba | $0.0750/s (480p) / $0.15/s (720p) | **$0.38** (5s 480p) | 480p, 720p, 1080p | Supported | $0 |
| `sand-ai/magi-2` | Sand AI | $0.0900/s (1080p) | **$0.45** (5s 1080p) | 1080p | Supported | $0 |
| `bytedance/seedance-2.6-flash` | ByteDance | $0.0990/s (720p) / $0.1989/s (1080p) | **$0.49** (5s 720p) | 720p, 1080p | Supported | $0 |
| `google/veo-3.1-fast` | Google | $0.1200/s (720p silent) / $0.15/s (audio) | **$0.48** (4s silent) / **$0.60** (4s audio) | 720p, 1080p, 4K | Optional | $0 |
| `runway/gen-4.5` | Runway | $0.1800/s (720p) | **$0.90** (5s 720p) | 720p | Silent | $0 |
| `kwaivgi/kling-v4.0` | Kling | $0.2250/s (720p) / $0.345/s (1080p) | **$1.13** (5s 720p) | 720p, 1080p | Included | $0 |
| `bytedance/seedance-2.6` | ByteDance | $0.2463/s (720p) / $0.6065/s (1080p) | **$1.23** (5s 720p) | 720p, 1080p, 4K | Supported | $0 |
| `google/veo-3.1` | Google | $0.3000/s (720p silent) / $0.60/s (audio) | **$1.20** (4s silent) / **$2.40** (4s audio) | 720p, 1080p, 4K | Optional | $0 |

### Companion Image Models on the Same Balance
- `meta/muse-image-2`: **$0.015 / image**
- `bytedance-seed/seedream-5-5`: **$0.030 / image**
- `google/gemini-nano-banana-3`: **$0.058 / image**
- `openai/gpt-image-2.6-sunburst`: **$0.059 / image**

## Quickstart: Run Live Rate Check (No Key Required)

```bash
git clone https://github.com/founden-bot/genmagic-api-migration-kit.git
cd genmagic-api-migration-kit/pay-per-video-benchmark
node benchmark-rates.mjs
```

## Quickstart: Quote & Generate with One API Key

```bash
export GENMAGIC_API_KEY="gm_..."   # Free $0.50 starter credit at https://genmagic.co/get-api-key
python3 examples/veo_pay_per_video.py
python3 examples/seedance_pay_per_video.py
node examples/compare_wan_seedance_veo.mjs
```

## Pay-Per-Result Model Guides & Live Calculators

- **Live Video API Pricing Calculator:** [https://genmagic.co/video-api-pricing](https://genmagic.co/video-api-pricing)
- **Pay-As-You-Go Studio (All Models, No Subscription):** [https://genmagic.co/pay-as-you-go-ai-video-generator](https://genmagic.co/pay-as-you-go-ai-video-generator)
- **Google Veo 3.1 Pay-Per-Video:** [https://genmagic.co/pay-as-you-go/veo](https://genmagic.co/pay-as-you-go/veo) | [Where to use Veo 3.1](https://genmagic.co/where-to-use/veo-3-1)
- **ByteDance Seedance 2.6 Pay-Per-Video:** [https://genmagic.co/pay-as-you-go/seedance](https://genmagic.co/pay-as-you-go/seedance) | [Where to use Seedance 2.6](https://genmagic.co/where-to-use/seedance-2-6)
- **Alibaba Wan 3.0 & HappyWan Pay-Per-Video:** [https://genmagic.co/pay-as-you-go/wan](https://genmagic.co/pay-as-you-go/wan) | [Where to use Wan 3.0](https://genmagic.co/where-to-use/wan-3-0)
- **Kling 4.5 Pay-Per-Video:** [https://genmagic.co/pay-as-you-go/kling](https://genmagic.co/pay-as-you-go/kling)
- **Batch API (up to 100 parallel clips on any $5+ balance):** [https://genmagic.co/batch-video-api](https://genmagic.co/batch-video-api)
- **Remote MCP Server (Claude, Gemini, Cursor, Codex, Grok):** `https://genmagic.co/api/mcp`

## License

MIT
