const DECK_ICON_COLORS = [
  "bg-brand-cyan",
  "bg-brand-yellow",
  "bg-brand-pink",
  "bg-brand-lime",
];

export function deckIconColor(id: number): string {
  const index = Math.abs(id) % DECK_ICON_COLORS.length;
  return DECK_ICON_COLORS[index];
}
