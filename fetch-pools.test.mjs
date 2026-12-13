import assert from 'node:assert';
import { normalizePool, rankPools } from './fetch-pools.mjs';

// Fixture shaped like a CoinGecko onchain pool record; no live call, no key.
const now = Date.parse('2026-12-13T00:00:00Z');
const items = [
  { id: 'solana_risky', attributes: { name: 'RISKY / SOL', address: 'risky', reserve_in_usd: '4200', volume_usd: { h24: '61000' }, pool_created_at: '2026-12-12T21:00:00Z', price_change_percentage: { h24: '238' } } },
  { id: 'solana_calm', attributes: { name: 'CALM / SOL', address: 'calm', reserve_in_usd: '940000', volume_usd: { h24: '130000' }, pool_created_at: '2026-09-14T00:00:00Z', price_change_percentage: { h24: '2' } } },
  { id: 'solana_sparse', attributes: { name: 'SPARSE / SOL' } },
];

const risky = normalizePool(items[0], now);
assert.equal(risky.liquidityUsd, 4200);
assert.equal(risky.volume24hUsd, 61000);
assert.equal(risky.poolAgeHours, 3);
assert.equal(risky.priceChange24hPct, 238);

const ranked = rankPools(items, now);
assert.equal(ranked[0].name, 'RISKY / SOL');
assert.equal(ranked[0].band, 'HIGH');
assert.ok(ranked[0].reasons.length >= 4);
assert.equal(ranked.at(-1).name, 'CALM / SOL');
assert.equal(ranked.at(-1).score, 0);
console.log('ok', ranked.map((r) => `${r.name}:${r.score}/${r.band}`).join(' '));
