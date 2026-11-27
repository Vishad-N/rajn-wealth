// The arithmetic behind the risk tools, kept free of the DOM so it can be tested.
const CONTRACT = 100000; // units in one standard lot

export function validSizeInput({ price, balance, riskPct, stopPips, leverage }) {
  return price > 0 && balance > 0 && riskPct > 0 && riskPct <= 100 && stopPips > 0 && leverage >= 1;
}

/** Position size for a US dollar account. Lots are rounded DOWN so the loss never exceeds the chosen risk. */
export function positionSize({ code, pip, price, balance, riskPct, stopPips, leverage }) {
  if (!validSizeInput({ price, balance, riskPct, stopPips, leverage })) return { lots: 0, perPip: 0, margin: 0 };
  const usdBase = code.startsWith('USD');
  const perPip = usdBase ? (CONTRACT * pip) / price : CONTRACT * pip;
  const lots = Math.floor(((balance * riskPct) / 100 / (stopPips * perPip)) * 100 + 1e-7) / 100;
  const margin = (lots * CONTRACT * (usdBase ? 1 : price)) / leverage;
  return { lots, perPip, margin };
}

/** Risking the same percentage of what is left, `losses` times in a row. Both results are fractions. */
export function losingStreak(riskPct, losses) {
  const left = Math.pow(1 - riskPct / 100, losses);
  return { down: 1 - left, gainToRecover: 1 / left - 1 };
}
