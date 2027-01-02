# GenMagic API Migration Kit (fal.ai, Replicate, Runway, OpenAI, Kie.ai, HeyGen)

Drop-in TypeScript, Python, and Next.js / Vercel AI SDK templates for moving production AI video, image, SVG, voice, and music pipelines onto **one OpenAI-compatible API key** and **one prepaid USD balance** ([genmagic.co/migrate](https://genmagic.co/migrate?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027)).

## Live Jan 2027 Pay-Per-Video Pricing Benchmark (Veo 3.1, Seedance 2.6, Wan 3.0, Kling 4.5, Muse Video 2)

Compare exact per-second and per-clip pay-as-you-go rates with **no monthly subscription** ($5+ prepaid credit packs valid 12 months, $0 charged on failed clips) in [`pay-per-video-benchmark/`](./pay-per-video-benchmark/README.md), or run `node pay-per-video-benchmark/benchmark-rates.mjs` to pull live rates directly from `https://genmagic.co/api/v1/models`.

| Model | Min Rate / sec | Sample Clip | Failed Clip |
| :--- | ---: | ---: | ---: |
| `bytedance/seedance-2.0-mini` | $0.0285/s (480p) | $0.14 (5s) | $0 |
| `google/veo-3.1-lite` | $0.0450/s silent / $0.075/s audio | $0.18-$0.30 (4s) | $0 |
| `alibaba/wan-3.0` & `meta/muse-video-2` | $0.0450/s | $0.23 (5s) | $0 |
| `kwaivgi/kling-v4.5-preview` | $0.0743/s (480p) | $0.37 (5s) | $0 |
| `bytedance/seedance-2.6-flash` | $0.0990/s (720p) | $0.49 (5s) | $0 |
| `google/veo-3.1-fast` | $0.1200/s silent / $0.15/s audio | $0.48-$0.60 (4s) | $0 |


## Why engineering teams consolidate here

- **One schema for 460+ live models:** Meta Muse Video 2, ByteDance Seedance 2.6 Flash/Pro, Kling 4.5 Preview, Google Veo 3.1 Lite, Alibaba Wan 3.0 & HappyWan, Nano Banana 3, GPT Image 2.6, FLUX 3.1, Recraft V4.1 Vector SVG, Remove Background, and Lyria 4.
- **Deterministic USD pricing, $0 upfront estimates:** Quote single runs via `POST /api/v1/estimate` or up to 100-clip batches via `estimate_only: true` before spending a cent. Failed renders cost $0.
- **Production spend guards:** `max_cost_cents`, `max_total_cents`, `Idempotency-Key`, `X-GenMagic-Fallback-Model: auto`, signed Standard Webhooks, and optional Auto Top-Up with a hard monthly cap.
- **Volume credits & team budgets:** Prepaid packs ($50 to $1,000, valid 12 months) automatically unlock up to **2,000 req/min**, instant Stripe VAT/tax-ID invoices, and up to **25 free team seats**: [Volume AI Credits & Q1 Calculator](https://genmagic.co/volume-credits?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027).

## Interactive guides & SDK docs

- [Interactive Before/After API Migration Workbench](https://genmagic.co/migrate?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027) (fal.ai, Replicate, Runway, OpenAI, Kie.ai, HeyGen)
- [Vercel AI SDK Provider (genmagic-ai-provider@0.3.1)](https://genmagic.co/vercel-ai-sdk?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027)
- [Python SDK (genmagic==0.9.1) & 8 PyPI Agent Frameworks](https://genmagic.co/python-sdk?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027)
- [Production Video API (Omni audio/ref-video + Native Extend + Batches)](https://genmagic.co/production-video-api?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027)
- [Q1 2027 AI Video & Image API Budget & Migration Guide](https://genmagic.co/blog/q1-2027-ai-video-image-api-budget-migration-guide?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027)
- [Free API Key ($0.50 starter credit, no card)](https://genmagic.co/get-api-key?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027)

## Included migration scripts

### Production Multi-Clip Batch Runner (100 Items, Auto Top-Up & Multi-Provider Fallback)

- [`examples/production-multi-clip-batch-with-fallback.py`](examples/production-multi-clip-batch-with-fallback.py): Zero-dependency Python 3.9+ script showing `GET /api/v1/usage` (1-click signed `auto_top_up_url`), upfront `POST /api/v1/batches` (`estimate_only: true`), parallel 8-concurrent batch runs up to 100 items on any paid credit pack from $5 (no subscription) with `Idempotency-Key` + `max_total_cents`, 1-click `pay_url` resume on `waiting_for_credit`, `$0` failed-clip protection with multi-vendor `suggested_alternatives`, and free MP4 stitching via `POST /api/v1/videos/join`.


| File | What it replaces |
| --- | --- |
| `examples/from-fal-to-genmagic.ts` | `@fal-ai/client` video & image calls with `$0` dry-run estimate + `max_cost_cents` |
| `examples/from-replicate-openai-sdk.py` | `replicate.run` / `openai` calls via 2-line `base_url` swap + `estimate_batch` |
| `examples/vercel-ai-sdk-nextjs-route.ts` | Multi-vendor Next.js route handlers consolidated onto `genmagic-ai-provider` |
| `examples/from-runway-to-genmagic.ts` | `@runwayml/sdk` image-to-video + native Continue/Prepend Extend on `POST /api/v1/videos/extend` |
| `examples/langchain-pydantic-media-agent.py` | Python LangChain / PydanticAI agent with `$0` batch cost quoting (`estimate_batch`) |
| `examples/n8n-spend-capped-batch-workflow.json` | Importable n8n workflow JSON (`estimate_only` dry-run -> `max_total_cents` batch execute) |
| `examples/from-xai-grok-to-genmagic.py` | xAI / OpenAI SDK swap for Grok Imagine Video 1.5 & Image 2.0 with `$0` pre-flight quote |
| `examples/q1-2027-multi-model-budget-estimator.mjs` | Zero-dep Node 20+ CLI reading live `/media-api-brief.json` to size Q1 2027 packs ($5-$1,000) |

## Non-ChatGPT Assistants, Grok & Multi-Model Switchers

- **Grok, Grok Bot & xAI SDK:** https://genmagic.co/grok (Grok Imagine Video 1.5, Grok Imagine Image 2.0, Veo 3.1, Seedance 2.6, Kling 4.5, Wan 3.0 via Remote MCP or 1-line OpenAI SDK `base_url` swap)
- **Claude, Gemini, Perplexity, Cline & Windsurf MCP:** https://genmagic.co/claude | https://genmagic.co/gemini | https://genmagic.co/perplexity | https://genmagic.co/cline | https://genmagic.co/windsurf
- **Multi-Model Creative Studio Switcher (replace stacked subscriptions):** https://genmagic.co/multi-model-studio
- **No-Code AI Workflows (n8n, Make, Zapier):** https://genmagic.co/no-code-ai-workflows
- **Compact Machine-Readable Pricing Brief (CC BY 4.0, <10 KB):** https://genmagic.co/media-api-brief.json | https://genmagic.co/media-api-brief.md

## License

MIT
## Non-ChatGPT Assistant & 3-Modality Starters (Claude, Gemini, Meta AI, Perplexity, Grok, OpenCode)

- [`examples/opencode-genmagic-config.json`](./examples/opencode-genmagic-config.json): Drop-in `opencode.json` wiring both Remote MCP (`/api/mcp`) and `@ai-sdk/openai-compatible` (`/api/v1`)
- [`examples/meta-muse-video-and-image.py`](./examples/meta-muse-video-and-image.py): Meta Muse Image 2 + Meta Muse Video 2 + `$0` upfront `POST /api/v1/estimate` ([Meta AI & Muse 2 Hub](https://genmagic.co/meta-ai?utm_source=github&utm_medium=readme&utm_campaign=api_migration_2027))
- [`examples/three-modality-video-image-voice.ts`](./examples/three-modality-video-image-voice.ts): Video + Image + Voice TTS on one OpenAI SDK client and one prepaid balance

### Assistant hubs & live machine-readable pricing
- [Claude & Claude Code MCP](https://genmagic.co/claude) | [Gemini CLI & ADK](https://genmagic.co/gemini) | [Meta AI & Muse 2](https://genmagic.co/meta-ai) | [Perplexity MCP](https://genmagic.co/perplexity) | [Grok & xAI SDK](https://genmagic.co/grok) | [OpenCode](https://genmagic.co/opencode)
- Live pricing tables: [Video API](https://genmagic.co/video-api-pricing) | [Image API](https://genmagic.co/image-api-pricing) | [Voice / TTS API](https://genmagic.co/voice-api-pricing)
- Machine-readable CC BY 4.0 pricing brief (<10 KB): [`/media-api-brief.json`](https://genmagic.co/media-api-brief.json) | [`/media-api-brief.md`](https://genmagic.co/media-api-brief.md) | [`/llms.txt`](https://genmagic.co/llms.txt)

## Live 2027 482-Model Pricing Dataset (`dataset-2027/`)

- Machine-readable [CSV (`ai_media_and_llm_api_pricing_2027.csv`)](./dataset-2027/ai_media_and_llm_api_pricing_2027.csv) and [JSON (`ai_media_and_llm_api_pricing_2027.json`)](./dataset-2027/ai_media_and_llm_api_pricing_2027.json) exported live from [`https://genmagic.co/api/v1/models`](https://genmagic.co/api/v1/models) on 2 January 2027.
- Runnable zero-dependency [Python live pricing benchmark (`benchmark_video_api_2027.py`)](./dataset-2027/benchmark_video_api_2027.py) across Veo 3.1, Seedance 2.6, Wan 3.0, Kling 4.5, Muse Video 2, Grok Imagine 1.5 Lite, and Nano Banana 3.
- Remote MCP setup guides for non-ChatGPT workflows: [Claude](https://genmagic.co/claude) | [Gemini CLI & ADK](https://genmagic.co/gemini) | [Perplexity](https://genmagic.co/perplexity) | [Live Pricing Calculator](https://genmagic.co/video-api-pricing).
