/** Trades named in the SRS. Replace with the API's list once it exists. */
export const TRADES = [
  { id: "plumbing", label: "Plumbing" },
  { id: "electrical", label: "Electrical" },
  { id: "home-maintenance", label: "Home maintenance" },
] as const;

export function tradeLabel(id: string) {
  return TRADES.find((trade) => trade.id === id)?.label ?? id;
}
