/**
 * Formatting utilities – Phantom-style display.
 */

export function formatTokenAmount(amountRaw: number, decimals: number): string {
  const amount = amountRaw / Math.pow(10, decimals);
  if (amount >= 1e9) return amount.toFixed(2) + 'B';
  if (amount >= 1e6) return amount.toFixed(2) + 'M';
  if (amount >= 1e3) return amount.toFixed(2) + 'K';
  if (amount >= 1) return amount.toFixed(4);
  return amount.toFixed(6);
}

export function formatTokenAmountFull(amount: number, decimals = 6): string {
  const fixed = amount.toFixed(decimals).replace(/\.?0+$/, '');
  const [int, frac] = fixed.split('.');
  const withCommas = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return frac ? `${withCommas}.${frac}` : withCommas;
}

export function shortenAddress(address: string, chars = 6): string {
  if (address.length <= chars * 2 + 3) return address;
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
}

export function formatUsd(value: number): string {
  if (value === 0) return '$0.00';
  if (value >= 1e6) return '$' + (value / 1e6).toFixed(2) + 'M';
  if (value >= 1e3) return '$' + (value / 1e3).toFixed(2) + 'K';
  if (value >= 1) return '$' + value.toFixed(2);
  if (value >= 0.01) return '$' + value.toFixed(2);
  return '<$0.01';
}

export function formatPercent(value: number): string {
  const sign = value >= 0 ? '+' : '';
  return sign + value.toFixed(2) + '%';
}
