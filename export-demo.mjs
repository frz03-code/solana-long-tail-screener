// Writes data.json for index.html. With COINGECKO_API_KEY set (local .env /
// environment only) it exports live CoinGecko onchain Solana pools ranked by
// risk; without a key it exports clearly-labelled sample rows so the demo
// still renders. Never put the key in data.json or git.
import { writeFile } from 'node:fs/promises';
import { fetchSolanaPools, rankPools } from './fetch-pools.mjs';

const SAMPLE = [
  { attributes: { name: 'EXAMPLE-A/SOL', reserve_in_usd: '4200', volume_usd: { h24: '61000' }, pool_created_at: new Date(Date.now() - 3 * 3600e3).toISOString(), price_change_percentage: { h24: '238' } } },
  { attributes: { name: 'EXAMPLE-B/SOL', reserve_in_usd: '38000', volume_usd: { h24: '52000' }, pool_created_at: new Date(Date.now() - 50 * 3600e3).toISOString(), price_change_percentage: { h24: '-46' } } },
  { attributes: { name: 'EXAMPLE-C/SOL', reserve_in_usd: '210000', volume_usd: { h24: '90000' }, pool_created_at: new Date(Date.now() - 720 * 3600e3).toISOString(), price_change_percentage: { h24: '6' } } },
  { attributes: { name: 'EXAMPLE-D/SOL', reserve_in_usd: '940000', volume_usd: { h24: '130000' }, pool_created_at: new Date(Date.now() - 2160 * 3600e3).toISOString(), price_change_percentage: { h24: '2' } } },
];

const kind = process.argv[2] ?? 'new_pools';
let rows, source;
if (process.env.COINGECKO_API_KEY) {
  rows = await fetchSolanaPools(kind);
  source = `live CoinGecko onchain (${kind}, Solana network)`;
} else {
  rows = rankPools(SAMPLE);
  source = 'SAMPLE data (no COINGECKO_API_KEY set) — not live pools';
}
await writeFile(new URL('./data.json', import.meta.url),
  JSON.stringify({ source, generatedAt: new Date().toISOString(), attribution: 'Data: CoinGecko', rows: rows.slice(0, 50) }, null, 2));
console.log(`data.json written: ${rows.length} rows, ${source}`);
