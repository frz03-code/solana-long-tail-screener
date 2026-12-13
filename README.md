# Solana Long-Tail Risk Screener

New Solana long-tail pools appear every hour; most boards rank them by hype.
This one ranks them by **risk** — an explainable 0–100 score where every
point lists its reason (thin liquidity, 24h volume many times liquidity,
pool only hours old, violent 24h move). Read-only analytics: no trading
execution. Built for the CoinGecko Long Tail bounty (Analytics track);
submit by 2026-12-16 06:59 WIB.

## Run it
```bash
node --test                 # score + fetch fixture tests
node export-demo.mjs        # writes data.json (sample rows, labelled, if no key)
COINGECKO_API_KEY=... node export-demo.mjs new_pools   # live ranked rows
# then open index.html (it loads data.json, falls back to labelled sample)
node fetch-pools.mjs trending_pools   # CLI ranked table, live only
```
Copy `.env.example` to `.env` for local runs. The key stays in your
environment only — never in chat, git, or `data.json`.

## How the CoinGecko API is used
`fetch-pools.mjs` calls the CoinGecko onchain endpoints
`/onchain/networks/solana/new_pools` and `.../trending_pools` on the pro
base URL with the `x-cg-pro-api-key` header, then normalizes reserve (USD),
24h volume, pool creation time, and 24h price change into the risk score
in `score.mjs`. Data: CoinGecko (attribution shown on the demo page).

## How Solana is used
The board is Solana-specific: it screens Solana DEX pools from CoinGecko's
onchain Solana network data — the long tail of new/thin pools where rug and
churn risk concentrate — rather than generic token prices.

## Status / honesty notes
- Tests pass on fixtures (`node --test`, 2/2 on 2026-12-13). Live response
  fields are not yet verified against the real API; that needs the owner's
  key via a safe path.
- Without a key the demo exports clearly-labelled sample rows, never fake
  "live" data.
- Sample-data preview: `screenshots/dashboard-sample-preview.png`
  (clearly labelled SAMPLE — replace with live-data screenshots before
  submitting). Public demo link and ≤3-min video: see `VIDEO-SCRIPT.md`;
  added once live data is wired and the public repo exists.
- API shape verified against CoinGecko docs 2026-12-13:
  `/onchain/networks/{network}/new_pools` and `.../trending_pools` are the
  documented endpoints, and `reserve_in_usd` is the documented liquidity
  field. Live response still needs one run with the owner's key.
