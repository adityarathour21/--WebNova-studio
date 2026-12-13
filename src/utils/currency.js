const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

/**
 * Formats a numeric amount consistently in USD (e.g., $5,000).
 * @param {number} amount
 * @returns {string}
 */
export function formatUSD(amount) {
  return usdFormatter.format(Number(amount) || 0);
}
