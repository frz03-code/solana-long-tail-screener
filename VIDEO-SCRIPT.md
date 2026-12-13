# Demo video script (≤3 minutes, record on phone or screen)

Goal: show the problem, the live board, and why each score is explainable.
Keep it under 3:00 — judges skim. Record after live data is wired; if live
data is not ready, say "sample data" out loud (the page labels it too).

- 0:00–0:25 Problem: "New Solana long-tail pools appear every hour. Most
  dashboards rank by hype. This one ranks by risk, and shows its work."
- 0:25–1:10 Board tour: open the demo, point at the top HIGH rows. Read one
  row's reasons aloud (thin liquidity, volume many times liquidity, pool
  only hours old). "Every point lists its reason — no black box."
- 1:10–1:50 How it works: CoinGecko onchain Solana `new_pools` /
  `trending_pools` → reserve, 24h volume, pool age, 24h move → 0–100 score.
  Show `fetch-pools.mjs` + tests passing (`node --test`).
- 1:50–2:30 Contrast: scroll to a LOWER row with deep liquidity and age.
  "Same board, opposite end — this is what 'boring and safer' looks like."
- 2:30–2:55 Close: "Built for the CoinGecko Long Tail Analytics track.
  Read-only risk board, no trading execution. Data: CoinGecko."
  Show repo URL on screen.

Checklist before upload: demo link opens without login, repo is public,
README screenshots match the video, no API key visible anywhere on screen.
