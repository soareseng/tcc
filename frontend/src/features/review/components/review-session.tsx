"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  LoaderCircle,
  Plus,
  RefreshCw,
  RotateCcw,
} from "lucide-react";

import { deckService, reviewService, ApiError } from "@/services";
import type { Deck, DueItem } from "@/types";
import { Button } from "@/components/ui/button";

type Status = "loading" | "ready" | "error";

const grades = [
  { quality: 0, label: "Errei", className: "bg-brand-pink" },
  { quality: 3, label: "Difícil", className: "bg-brand-yellow" },
  { quality: 4, label: "Bom", className: "bg-brand-cyan" },
  { quality: 5, label: "Fácil", className: "bg-brand-lime" },
] as const;

function ReviewSession({ deckId }: { deckId: number }) {
  const [deck, setDeck] = useState<Deck | null>(null);
  const [queue, setQueue] = useState<DueItem[]>([]);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [status, setStatus] = useState<Status>("loading");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const [{ deck }, { due }] = await Promise.all([
        deckService.get(deckId),
        reviewService.due(),
      ]);
      setDeck(deck);
      setQueue(due.filter((item) => item.card.deck_id === deckId));
      setIndex(0);
      setRevealed(false);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [deckId]);

  useEffect(() => {
    load();
  }, [load]);

  const current = queue[index];
  const total = queue.length;

  async function handleGrade(quality: number) {
    if (!current) return;
    setSubmitting(true);
    setError(null);
    try {
      await reviewService.review(current.card.id, quality);
      setRevealed(false);
      setIndex((i) => i + 1);
    } catch (err) {
      setError(
        err instanceof ApiError
          ? err.message
          : "Não foi possível registrar sua resposta.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (status === "loading") {
    return (
      <div className="flex flex-1 items-center justify-center py-24">
        <LoaderCircle className="size-8 animate-spin text-brand-violet" />
      </div>
    );
  }

  if (status === "error") {
    return (
      <CenteredCard>
        <p className="text-base font-bold text-foreground">
          Não foi possível iniciar a revisão.
        </p>
        <div className="mt-6 flex gap-3">
          <Button variant="brutalOutline" size="lg" onClick={load}>
            <RefreshCw className="size-4" />
            Tentar de novo
          </Button>
          <Button variant="brutal" size="lg" asChild>
            <Link href={`/baralhos/${deckId}`}>Voltar</Link>
          </Button>
        </div>
      </CenteredCard>
    );
  }

  if (total === 0) {
    return (
      <CenteredCard>
        <span className="flex size-16 items-center justify-center rounded-2xl border-2 border-border bg-brand-lime text-foreground shadow-brutal">
          <Check className="size-8" />
        </span>
        <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight">
          Tudo em dia!
        </h2>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          Você não tem cards para revisar neste baralho agora. Volte mais tarde
          ou adicione novos cards.
        </p>
        <div className="mt-6 flex gap-3">
          <Button variant="brutalOutline" size="lg" asChild>
            <Link href={`/baralhos/${deckId}/adicionar`}>
              <Plus className="size-4" />
              Adicionar card
            </Link>
          </Button>
          <Button variant="brutal" size="lg" asChild>
            <Link href={`/baralhos/${deckId}`}>Voltar ao baralho</Link>
          </Button>
        </div>
      </CenteredCard>
    );
  }

  if (!current) {
    return (
      <CenteredCard>
        <span className="flex size-16 items-center justify-center rounded-2xl border-2 border-border bg-brand-violet text-white shadow-brutal">
          <Check className="size-8" />
        </span>
        <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight">
          Revisão concluída!
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Você revisou {total} {total === 1 ? "card" : "cards"}. Bom trabalho!
        </p>
        <div className="mt-6 flex gap-3">
          <Button variant="brutalOutline" size="lg" onClick={load}>
            <RotateCcw className="size-4" />
            Revisar de novo
          </Button>
          <Button variant="brutal" size="lg" asChild>
            <Link href={`/baralhos/${deckId}`}>Voltar ao baralho</Link>
          </Button>
        </div>
      </CenteredCard>
    );
  }

  const card = current.card;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex items-center justify-between gap-4">
        <Link
          href={`/baralhos/${deckId}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-muted-foreground transition-colors hover:text-brand-violet"
        >
          <ArrowLeft className="size-4" />
          Sair
        </Link>
        <span className="text-sm font-bold text-foreground">
          {index + 1} / {total}
        </span>
      </div>

      <div className="mt-3 h-3 w-full overflow-hidden rounded-full border-2 border-border bg-card">
        <div
          className="h-full bg-brand-violet transition-all"
          style={{ width: `${(index / total) * 100}%` }}
        />
      </div>

      <div className="mt-8 flex flex-1 flex-col">
        <div className="flex min-h-72 flex-1 flex-col rounded-2xl border-2 border-border bg-card p-8 text-center shadow-brutal-lg">
          <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
            {deck?.name ?? "Revisão"}
          </span>

          <div className="flex flex-1 flex-col items-center justify-center gap-6">
            <p className="font-heading text-4xl font-bold tracking-tight">
              {card.term}
            </p>

            {revealed && (
              <div className="w-full space-y-4 border-t-2 border-dashed border-border pt-6 text-left">
                {card.translation && (
                  <Field label="Tradução" value={card.translation} />
                )}
                {card.definition && (
                  <Field label="Definição" value={card.definition} />
                )}
                {card.examples.length > 0 && (
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                      Exemplos
                    </p>
                    <ul className="mt-1 space-y-1">
                      {card.examples.map((ex, i) => (
                        <li key={i} className="text-sm italic text-foreground">
                          “{ex}”
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {card.synonyms.length > 0 && (
                  <Field label="Sinônimos" value={card.synonyms.join(", ")} />
                )}
                {card.antonyms.length > 0 && (
                  <Field label="Antônimos" value={card.antonyms.join(", ")} />
                )}
              </div>
            )}
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-md border-2 border-border bg-brand-pink px-3 py-2 text-sm font-bold text-foreground shadow-brutal-sm"
          >
            {error}
          </div>
        )}

        <div className="mt-6">
          {!revealed ? (
            <Button
              variant="brutal"
              size="2xl"
              className="w-full"
              onClick={() => setRevealed(true)}
            >
              Mostrar resposta
            </Button>
          ) : (
            <div className="space-y-2">
              <p className="text-center text-sm font-semibold text-muted-foreground">
                Quão bem você lembrou?
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {grades.map((grade) => (
                  <button
                    key={grade.quality}
                    type="button"
                    onClick={() => handleGrade(grade.quality)}
                    disabled={submitting}
                    className={`flex h-14 items-center justify-center rounded-lg border-2 border-border ${grade.className} font-heading text-base font-bold text-foreground shadow-brutal transition-transform hover:-translate-y-0.5 active:translate-y-0.5 disabled:opacity-50`}
                  >
                    {submitting ? (
                      <LoaderCircle className="size-5 animate-spin" />
                    ) : (
                      grade.label
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-base font-medium text-foreground">{value}</p>
    </div>
  );
}

function CenteredCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-1 items-center justify-center px-4 py-12 sm:px-6">
      <div className="flex w-full flex-col items-center rounded-2xl border-2 border-border bg-card px-6 py-12 text-center shadow-brutal">
        {children}
      </div>
    </div>
  );
}

export { ReviewSession };
