const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** Format cents as USD, e.g. 2799 -> "$27.99". */
export function formatMoney(cents: number): string {
  return usd.format(cents / 100);
}

export function formatMonthly(cents: number): string {
  return `${formatMoney(cents)}/mo`;
}
