const dateFmt = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const DAY_MS = 1000 * 60 * 60 * 24;

export function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return dateFmt.format(new Date(iso));
}

function dayDiff(iso: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(iso);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / DAY_MS);
}

export function formatRelativePast(iso: string | null): string {
  if (!iso) return "nunca";
  const diff = dayDiff(iso);
  if (diff === 0) return "hoje";
  if (diff === -1) return "ontem";
  if (diff < 0) return `há ${Math.abs(diff)} dias`;
  return formatDate(iso);
}

export function formatRelativeFuture(iso: string | null): string {
  if (!iso) return "—";
  const diff = dayDiff(iso);
  if (diff < 0) return "atrasado";
  if (diff === 0) return "hoje";
  if (diff === 1) return "amanhã";
  return `em ${diff} dias`;
}

export function isDue(iso: string | null): boolean {
  if (!iso) return true;
  return new Date(iso).getTime() <= Date.now();
}
