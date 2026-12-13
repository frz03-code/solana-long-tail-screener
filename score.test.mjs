import assert from 'node:assert';
import { scorePool, band } from './score.mjs';
const risky = scorePool({liquidityUsd:4000,volume24hUsd:60000,poolAgeHours:3,priceChange24hPct:240,topHolderPct:45});
assert.equal(risky.score, 100); assert.equal(band(risky.score), 'HIGH'); assert.ok(risky.reasons.length >= 5);
const calm = scorePool({liquidityUsd:900000,volume24hUsd:120000,poolAgeHours:24*90,priceChange24hPct:3,topHolderPct:6});
assert.equal(calm.score, 0); assert.equal(band(calm.score), 'LOWER');
console.log('ok', risky, calm);
