// Live data layer for the Solana Long-Tail Risk Screener.
// CoinGecko Long Tail builders get Analyst-plan access: pro base URL +
// x-cg-pro-api-key header. The key comes from the environment only —
// never commit it, never paste it in chat.
import { scorePool, band } from './score.mjs';

const BASE = 'https://pro-api.coingecko.com/api/v3';

export function normalizePool(item, now = Date.now()) {
  const a = item?.attributes ?? {};
  const created = a.pool_created_at ? Date.parse(a.pool_created_at) : NaN;
  return {
    name: a.name ?? item?.id ?? 'unknown pool',
    address: a.address ?? null,
    liquidityUsd: Number(a.reserve_in_usd ?? 0),
    volume24hUsd: Number(a.volume_usd?.h24 ?? 0),
    poolAgeHours: Number.isFinite(created)
      ? Math.max(0, Math.round((now - created) / 3_600_000))
      : 24 * 365, // unknown age: do not flag as new
    priceChange24hPct: Number(a.price_change_percentage?.h24 ?? 0),
    topHolderPct: null, // filled only if token-info lookup is added
  };
}

export function rankPools(items, now = Date.now()) {
  return items
    .map((item) => {
      const pool = normalizePool(item, now);
      const { score, reasons } = scorePool(pool);
      return { ...pool, score, band: band(score), reasons };
    })
    .sort((x, y) => y.score - x.score);
}

export async function fetchSolanaPools(kind = 'new_pools', apiKey = process.env.COINGECKO_API_KEY) {
  if (!apiKey) throw new Error('COINGECKO_API_KEY is not set (local .env only)');
  if (!['new_pools', 'trending_pools'].includes(kind)) throw new Error(`unknown pool list: ${kind}`);
  const res = await fetch(`${BASE}/onchain/networks/solana/${kind}`, {
    headers: { 'x-cg-pro-api-key': apiKey, accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`CoinGecko onchain ${kind} failed: HTTP ${res.status}`);
  const json = await res.json();
  return rankPools(json.data ?? []);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const kind = process.argv[2] ?? 'new_pools';
  fetchSolanaPools(kind)
    .then((rows) => {
      console.log('Data: CoinGecko onchain (Solana network)');
      for (const r of rows.slice(0, 20)) {
        console.log(`${r.band.padEnd(5)} ${String(r.score).padStart(3)}  ${r.name}  liq $${Math.round(r.liquidityUsd).toLocaleString()}  vol24h $${Math.round(r.volume24hUsd).toLocaleString()}  age ${r.poolAgeHours}h  ${r.reasons.join('; ') || 'no flags'}`);
      }
    })
    .catch((err) => { console.error(err.message); process.exit(1); });
}
