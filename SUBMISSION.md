# CoinGecko Long Tail — submission prep (pulled forward 2026-12-13)

Deadline: submit by **2026-12-16 06:59 WIB**. API key user-reported ready
2026-12-11; value never in chat/git, local `.env` only.

## Done 2026-12-13 (ahead of the old 15–16 Dec polish window)
- `fetch-pools.mjs`: live data layer — pro base URL, `x-cg-pro-api-key`
  header, `/onchain/networks/solana/new_pools` + `trending_pools`,
  normalizes reserve/volume/age/24h-change into the existing risk score.
- `fetch-pools.test.mjs` passes on a fixture shaped like an onchain pool
  record; `score.test.mjs` still passes. Live response fields are NOT yet
  verified against the real API (needs the user's key via a safe path).
- `.env.example` added (no real key).

## Track recommendation: Analytics
The listing FAQ framing (from the 2026-12-11 plan): agent-first → AI
Agents, read-the-output → Analytics, trading/money tool → Trading. This
screener is a read-the-output risk board with no execution, so Analytics
is the honest fit. One project, one track only.

## Also done 2026-12-13 late morning
- `LICENSE` (MIT, frz03-code) and `.gitignore` (`.env` excluded, so the API
  key cannot be committed by accident) added — package is push-ready.
- `screenshots/dashboard-sample-preview.png` rendered from sample
  `data.json`, labelled SAMPLE in-image; replace with live screenshots.
- Tests re-run 2026-12-13: `node --test` 2 pass / 0 fail.
- GitHub checked logged-out 2026-12-13 11:41 WIB: no public
  `frz03-code/solana-long-tail-screener` repo exists yet (404; profile shows
  only `token-radar`, public and still empty). Repo creation remains the
  single user-only bottleneck.

## Remaining, sequenced to submit 15 Dec (not the last night)
Agent-side:
1. Wire `index.html` to live ranked rows (keep sample mode as fallback,
   labelled), CoinGecko attribution on page.
2. Final README: setup, `.env.example`, "How CoinGecko API is used",
   "How Solana is used", 2–4 screenshots.
3. Demo link (static host) + 3-minute video script.

User-only (phone, minutes each):
1. Create empty public GitHub repo `solana-long-tail-screener` under
   frz03-code so code can be pushed (submission requires public repo).
2. Enter the API key through a safe path when asked — never in chat.
3. Record/upload the ≤3-min demo video; submit on Superteam Earn.

## Why pulled forward
Token Radar final replacement is due 2026-12-14 15:00 WIB and Rego
($250, closes 2026-12-18 19:00 WIB) was queued after CoinGecko. Leaving
CoinGecko to 15–16 Dec stacked repo creation, live-API verification,
screenshots, demo, and video into the last ~36 hours before a 06:59
deadline. Starting the data layer 13 Dec spreads that risk.
