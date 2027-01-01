# Shopify Catalog CSV to Spend-Capped AI Product Video Batch

Turn any exported Shopify `products_export.csv` (or WooCommerce/Airtable product CSV) into a live `$0` multi-model cost quote and a spend-capped 9:16 AI product video batch using one pay-as-you-go GenMagic API key.

Zero npm dependencies (Node.js 18+).

## Quick Start

```bash
# 1. Free $0 live cost comparison across 4 commercial video models (no API key needed)
node shopify-csv-to-video-batch.mjs --csv sample-shopify-products.csv --dry-run

# 2. Launch a spend-capped batch for up to 100 SKUs (failed clips cost $0)
export GENMAGIC_API_KEY=gm_live_...
node shopify-csv-to-video-batch.mjs \
  --csv products_export.csv \
  --model meta/muse-video-2 \
  --duration 5 \
  --resolution 720p \
  --aspect 9:16 \
  --cap-usd 25
```

- Get a pay-as-you-go API key (free test credit included): [genmagic.co/get-api-key](https://genmagic.co/get-api-key?utm_source=github-shopify-csv&utm_medium=cli&utm_campaign=ecommerce-batch)
- Enable capped Auto Top-Up for continuous catalog refreshes: [genmagic.co/credits](https://genmagic.co/credits?utm_source=github-shopify-csv&utm_medium=cli&utm_campaign=ecommerce-batch)
