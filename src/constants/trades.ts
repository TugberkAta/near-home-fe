/** Trades named in the SRS; the API accepts the same ids. */
export const TRADES = [
  { id: "plumbing", label: "Plumbing" },
  { id: "electrical", label: "Electrical" },
  { id: "home-maintenance", label: "Home maintenance" },
] as const;

export function tradeLabel(id: string) {
  return TRADES.find((trade) => trade.id === id)?.label ?? id;
}
