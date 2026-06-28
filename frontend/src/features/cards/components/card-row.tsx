import { CalendarClock, Clock, LoaderCircle, Repeat, Trash2 } from "lucide-react";

import type { CardWithReview } from "@/types";
import {
  formatDate,
  formatRelativeFuture,
  formatRelativePast,
  isDue,
} from "@/utils/date";

interface CardRowProps {
  item: CardWithReview;
  deleting: boolean;
  onDelete: (item: CardWithReview) => void;
}

function statusBadge(item: CardWithReview) {
  if (!item.review) {
    return { label: "Novo", className: "bg-brand-cyan" };
  }
  if (isDue(item.review.due_date)) {
    return { label: "Para revisar", className: "bg-brand-yellow" };
  }
  return { label: "Agendado", className: "bg-brand-lime" };
}

function CardRow({ item, deleting, onDelete }: CardRowProps) {
  const { card, review } = item;
  const status = statusBadge(item);

  return (
    <li className="flex items-start justify-between gap-4 rounded-xl border-2 border-border bg-card px-4 py-3 shadow-brutal-sm">
      <div className="min-w-0 space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-bold text-foreground">{card.term}</p>
          <span
            className={`inline-flex items-center rounded-md border-2 border-border ${status.className} px-2 py-0.5 text-xs font-bold text-foreground shadow-brutal-sm`}
          >
            {status.label}
          </span>
        </div>

        {(card.translation || card.definition) && (
          <p className="truncate text-sm text-muted-foreground">
            {card.translation || card.definition}
          </p>
        )}

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <CalendarClock className="size-3.5" />
            Próx. revisão:{" "}
            <span className="font-bold text-foreground">
              {review ? formatRelativeFuture(review.due_date) : "agora"}
            </span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" />
            Última:{" "}
            <span className="font-bold text-foreground">
              {formatRelativePast(review?.last_reviewed_at ?? null)}
            </span>
          </span>
          {review && review.repetitions > 0 && (
            <span className="inline-flex items-center gap-1">
              <Repeat className="size-3.5" />
              {review.repetitions}x revisado
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col items-end gap-1">
        <button
          type="button"
          onClick={() => onDelete(item)}
          disabled={deleting}
          aria-label={`Remover ${card.term}`}
          className="flex size-9 shrink-0 items-center justify-center rounded-md border-2 border-border bg-background text-destructive shadow-brutal-sm transition-transform hover:-translate-y-0.5 disabled:opacity-50"
        >
          {deleting ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Trash2 className="size-4" />
          )}
        </button>
        {review && (
          <span className="hidden text-[10px] font-medium text-muted-foreground sm:block">
            {formatDate(review.due_date)}
          </span>
        )}
      </div>
    </li>
  );
}

export { CardRow };
