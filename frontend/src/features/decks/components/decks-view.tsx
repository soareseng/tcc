"use client";

import { useCallback, useEffect, useState } from "react";
import { LoaderCircle, Plus, RefreshCw } from "lucide-react";

import { deckService } from "@/services";
import { useAuth } from "@/hooks/use-auth";
import type { Deck } from "@/types";
import { Button } from "@/components/ui/button";
import { DeckCard } from "@/features/decks/components/deck-card";
import { EmptyDecks } from "@/features/decks/components/empty-decks";
import { CreateDeckDialog } from "@/features/decks/components/create-deck-dialog";

type Status = "loading" | "ready" | "error";

function DecksView() {
  const { user } = useAuth();
  const [decks, setDecks] = useState<Deck[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [dialogOpen, setDialogOpen] = useState(false);

  const loadDecks = useCallback(async () => {
    setStatus("loading");
    try {
      const { decks } = await deckService.list();
      setDecks(decks);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    loadDecks();
  }, [loadDecks]);

  function handleCreated(deck: Deck) {
    setDecks((current) => [deck, ...current]);
    setDialogOpen(false);
  }

  const firstName = user?.name?.trim().split(" ")[0];

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Seus baralhos
          </h1>
          <p className="text-base text-muted-foreground">
            {firstName
              ? `Olá, ${firstName}! Escolha um baralho para estudar.`
              : "Escolha um baralho para estudar."}
          </p>
        </div>

        {status === "ready" && decks.length > 0 && (
          <Button
            variant="brutal"
            size="lg"
            onClick={() => setDialogOpen(true)}
          >
            <Plus className="size-4" />
            Novo baralho
          </Button>
        )}
      </div>

      <div className="mt-8">
        {status === "loading" && (
          <div className="flex items-center justify-center py-24">
            <LoaderCircle className="size-8 animate-spin text-brand-violet" />
          </div>
        )}

        {status === "error" && (
          <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border-2 border-border bg-card px-6 py-12 text-center shadow-brutal">
            <p className="text-base font-bold text-foreground">
              Não foi possível carregar seus baralhos.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Verifique sua conexão e tente novamente.
            </p>
            <Button
              variant="brutalOutline"
              size="lg"
              className="mt-6"
              onClick={loadDecks}
            >
              <RefreshCw className="size-4" />
              Tentar de novo
            </Button>
          </div>
        )}

        {status === "ready" && decks.length === 0 && (
          <EmptyDecks onCreate={() => setDialogOpen(true)} />
        )}

        {status === "ready" && decks.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {decks.map((deck) => (
              <DeckCard key={deck.id} deck={deck} />
            ))}
          </div>
        )}
      </div>

      <CreateDeckDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onCreated={handleCreated}
      />
    </div>
  );
}

export { DecksView };
