const nairaFormatter = new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
});

export function formatNaira(amount: number): string {
  return nairaFormatter.format(amount);
}

export function formatGuestRange(min: number, max: number): string {
  return `${min.toLocaleString("en-NG")}–${max.toLocaleString("en-NG")} guests`;
}
