# Solana Long-Tail Risk Screener

New Solana long-tail pools appear every hour; most boards rank them by hype.
This one ranks them by **risk** — an explainable 0–100 score where every
point lists its reason (thin liquidity, 24h volume many times liquidity,
pool only hours old, violent 24h move). Read-only analytics: no trading
execution, no wallet signing. Built for the CoinGecko Long Tail bounty
(Analytics track).

**Live demo:** https://frz03-code.github.io/solana-long-tail-screener/

![Risk board, live CoinGecko data](screenshots/1-board.png)
![Highest-risk pool detail](screenshots/2-detail.png)
![HIGH band filter](screenshots/3-filtered.png)

## Run it
```bash
node --test                 # score + fetch fixture tests
node export-demo.mjs        # writes data.json (sample rows, labelled, if no key)
# then open index.html (it loads data.json, falls back to labelled sample)
COINGECKO_API_KEY=your_key node fetch-pools.mjs trending_pools
```
The key stays in your environment only — never in chat, git, or `data.json`.
Demo keys are the default (`api.coingecko.com`, `x-cg-demo-api-key`);
set `COINGECKO_API_PLAN=pro` for a Pro/Analyst key
(`pro-api.coingecko.com`, `x-cg-pro-api-key`).

## How the CoinGecko API is used
`fetch-pools.mjs` calls the CoinGecko onchain endpoints
`/onchain/networks/solana/new_pools` and `.../trending_pools`, then
normalizes reserve (USD), 24h volume, pool creation time, and 24h price
change into the risk score in `score.mjs`. Data: CoinGecko (attribution
shown on the demo page and screenshots).

## How Solana is used
The board is Solana-specific: it screens Solana DEX pools from CoinGecko's
onchain Solana network data — the long tail of new/thin pools where rug and
churn risk concentrate — rather than generic token prices.

## Status
- Verified live 2026-12-14 with a CoinGecko Demo key: 20 trending Solana
  pools pulled from `trending_pools`, ranked, and published to the demo
  above (`data.json` records the source and generation time).
- Tests pass: `node --test`, 2/2.
- Without a key the demo exports clearly-labelled sample rows, never fake
  "live" data.
