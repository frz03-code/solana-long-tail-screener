// Explainable 0-100 risk score for Solana long-tail pools (CoinGecko plan).
// Higher = riskier. Every point comes with a human-readable reason.
export function scorePool(p) {
  let score = 0; const reasons = [];
  const add = (pts, why) => { score += pts; reasons.push(`+${pts} ${why}`); };
  if (p.liquidityUsd < 10_000) add(30, `liquidity only $${p.liquidityUsd.toLocaleString('en-US',{maximumFractionDigits:0})}`);
  else if (p.liquidityUsd < 50_000) add(18, `thin liquidity $${p.liquidityUsd.toLocaleString('en-US',{maximumFractionDigits:0})}`);
  else if (p.liquidityUsd < 250_000) add(8, `modest liquidity $${p.liquidityUsd.toLocaleString('en-US',{maximumFractionDigits:0})}`);
  const ratio = p.liquidityUsd > 0 ? p.volume24hUsd / p.liquidityUsd : 0;
  if (ratio > 3) add(20, `24h volume ${ratio.toFixed(1)}x liquidity (churn/wash risk)`);
  else if (ratio > 1) add(10, `24h volume ${ratio.toFixed(1)}x liquidity`);
  if (p.poolAgeHours < 24) add(20, `pool is ${p.poolAgeHours}h old`);
  else if (p.poolAgeHours < 168) add(10, `pool is ${Math.round(p.poolAgeHours / 24)}d old`);
  if (Math.abs(p.priceChange24hPct) > 100) add(15, `24h price move ${p.priceChange24hPct}%`);
  else if (Math.abs(p.priceChange24hPct) > 40) add(8, `24h price move ${p.priceChange24hPct}%`);
  if (p.topHolderPct != null && p.topHolderPct > 30) add(15, `top holder ${p.topHolderPct}%`);
  else if (p.topHolderPct != null && p.topHolderPct > 15) add(7, `top holder ${p.topHolderPct}%`);
  return { score: Math.min(100, score), reasons };
}
export const band = s => s >= 65 ? 'HIGH' : s >= 35 ? 'MEDIUM' : 'LOWER';
