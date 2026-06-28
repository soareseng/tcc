"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LoaderCircle,
  Plus,
  RefreshCw,
  Trash2,
} from "lucide-react";

import { cardService, deckService, ApiError } from "@/services";
import type {
  CardSort,
  CardWithReview,
  Deck,
  Pagination,
  SortOrder,
} from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { CardRow } from "@/features/cards/components/card-row";

type Status = "loading" | "ready" | "error";

const PER_PAGE = 10;

const sortOptions: { value: CardSort; label: string }[] = [
  { value: "created", label: "Data de criação" },
  { value: "term", label: "Nome (A–Z)" },
  { value: "last_reviewed", label: "Última revisão" },
  { value: "due", label: "Próxima revisão" },
];

function DeckDetailView({ deckId }: { deckId: number }) {
  const router = useRouter();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [items, setItems] = useState<CardWithReview[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [showDeleteDeck, setShowDeleteDeck] = useState(false);
  const [deletingDeck, setDeletingDeck] = useState(false);

  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<CardSort>("created");
  const [order, setOrder] = useState<SortOrder>("desc");

  const load = useCallback(async () => {
    setStatus("loading");
    try {
      const [{ deck }, cardPage] = await Promise.all([
        deckService.get(deckId),
        cardService.listByDeck(deckId, {
          page,
          perPage: PER_PAGE,
          sort,
          order,
        }),
      ]);
      setDeck(deck);
      setItems(cardPage.cards);
      setPagination(cardPage.pagination);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, [deckId, page, sort, order]);

  useEffect(() => {
    load();
  }, [load]);

  function changeSort(next: CardSort) {
    setSort(next);
    setPage(1);
  }
  function toggleOrder() {
    setOrder((o) => (o === "asc" ? "desc" : "asc"));
    setPage(1);
  }

  async function handleDelete(item: CardWithReview) {
    if (!window.confirm(`Remover o card "${item.card.term}"?`)) return;
    setDeletingId(item.card.id);
    try {
      await cardService.remove(item.card.id);
      await load();
    } catch (err) {
      window.alert(
        err instanceof ApiError ? err.message : "Não foi possível remover.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  async function handleDeleteDeck() {
    setDeletingDeck(true);
    try {
      await deckService.remove(deckId);
      router.push("/baralhos");
    } catch (err) {
      setDeletingDeck(false);
      setShowDeleteDeck(false);
      window.alert(
        err instanceof ApiError
          ? err.message
          : "Não foi possível excluir o baralho.",
      );
    }
  }

  if (status === "loading" && !deck) {
    return (
      <div className="flex flex-1 items-center justify-center py-24">
        <LoaderCircle className="size-8 animate-spin text-brand-violet" />
      </div>
    );
  }

  if (status === "error" || !deck) {
    return (
      <div className="mx-auto w-full max-w-2xl flex-1 px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center rounded-2xl border-2 border-border bg-card px-6 py-12 text-center shadow-brutal">
          <p className="text-base font-bold text-foreground">
            Não foi possível carregar este baralho.
          </p>
          <div className="mt-6 flex gap-3">
            <Button variant="brutalOutline" size="lg" onClick={load}>
              <RefreshCw className="size-4" />
              Tentar de novo
            </Button>
            <Button variant="brutal" size="lg" asChild>
              <Link href="/baralhos">Voltar</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const total = pagination?.total ?? 0;
  const totalPages = pagination?.total_pages ?? 1;
  const hasCards = total > 0;

  return (
    <div className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href="/baralhos"
        className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-muted-foreground transition-colors hover:text-brand-violet"
      >
        <ArrowLeft className="size-4" />
        Meus baralhos
      </Link>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="space-y-3">
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {deck.name}
          </h1>
          {deck.description && (
            <p className="max-w-2xl text-base text-muted-foreground">
              {deck.description}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Badge className="bg-brand-cyan">
              {deck.card_count} {deck.card_count === 1 ? "card" : "cards"}
            </Badge>
            <Badge className="bg-brand-pink">
              {deck.due_count} para revisar
            </Badge>
          </div>
        </div>

        <Button
          variant="brutalOutline"
          size="lg"
          className="shrink-0 text-destructive"
          onClick={() => setShowDeleteDeck(true)}
        >
          <Trash2 className="size-4" />
          <span className="hidden sm:inline">Excluir</span>
        </Button>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button
          variant="brutal"
          size="xl"
          className="flex-1"
          disabled={deck.due_count === 0}
          asChild={deck.due_count > 0}
        >
          {deck.due_count > 0 ? (
            <Link href={`/baralhos/${deckId}/revisar`}>
              <GraduationCap className="size-5" />
              Revisar ({deck.due_count})
            </Link>
          ) : (
            <>
              <GraduationCap className="size-5" />
              Nada para revisar
            </>
          )}
        </Button>
        <Button variant="brutalOutline" size="xl" className="flex-1" asChild>
          <Link href={`/baralhos/${deckId}/adicionar`}>
            <Plus className="size-5" />
            Adicionar card
          </Link>
        </Button>
      </div>

      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-bold tracking-tight">
            Cards
          </h2>

          {hasCards && (
            <div className="flex items-center gap-2">
              <Select
                value={sort}
                onChange={(e) => changeSort(e.target.value as CardSort)}
                aria-label="Ordenar por"
                className="w-44"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Select>
              <Button
                variant="brutalOutline"
                size="lg"
                onClick={toggleOrder}
                aria-label="Inverter ordem"
              >
                {order === "asc" ? "↑ Crescente" : "↓ Decrescente"}
              </Button>
            </div>
          )}
        </div>

        {!hasCards ? (
          <div className="mt-4 flex flex-col items-center rounded-2xl border-2 border-dashed border-border bg-card/60 px-6 py-12 text-center shadow-brutal">
            <p className="text-base font-bold text-foreground">
              Este baralho ainda não tem cards.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Adicione o primeiro para começar a estudar.
            </p>
            <Button variant="brutal" size="lg" className="mt-6" asChild>
              <Link href={`/baralhos/${deckId}/adicionar`}>
                <Plus className="size-4" />
                Adicionar card
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <ul className="mt-4 space-y-3">
              {items.map((item) => (
                <CardRow
                  key={item.card.id}
                  item={item}
                  deleting={deletingId === item.card.id}
                  onDelete={handleDelete}
                />
              ))}
            </ul>

            {totalPages > 1 && (
              <div className="mt-6 flex items-center justify-between gap-3">
                <Button
                  variant="brutalOutline"
                  size="lg"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1 || status === "loading"}
                >
                  <ChevronLeft className="size-4" />
                  Anterior
                </Button>
                <span className="text-sm font-bold text-muted-foreground">
                  Página {page} de {totalPages}
                </span>
                <Button
                  variant="brutalOutline"
                  size="lg"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages || status === "loading"}
                >
                  Próxima
                  <ChevronRight className="size-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      <ConfirmDialog
        open={showDeleteDeck}
        title="Excluir baralho"
        description={
          <>
            Tem certeza que deseja excluir{" "}
            <strong className="font-bold text-foreground">{deck.name}</strong>?
            {deck.card_count > 0 && (
              <>
                {" "}
                Todos os {deck.card_count}{" "}
                {deck.card_count === 1 ? "card" : "cards"} e seu histórico de
                revisão serão removidos.
              </>
            )}{" "}
            Esta ação não pode ser desfeita.
          </>
        }
        confirmLabel="Excluir baralho"
        destructive
        loading={deletingDeck}
        onConfirm={handleDeleteDeck}
        onClose={() => setShowDeleteDeck(false)}
      />
    </div>
  );
}

export { DeckDetailView };
