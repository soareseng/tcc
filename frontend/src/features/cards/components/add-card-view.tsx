"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { deckService } from "@/services";
import type { Deck } from "@/types";
import { CardForm } from "@/features/cards/components/card-form";

function AddCardView({ deckId }: { deckId: number }) {
  const [deck, setDeck] = useState<Deck | null>(null);

  useEffect(() => {
    deckService
      .get(deckId)
      .then(({ deck }) => setDeck(deck))
      .catch(() => setDeck(null));
  }, [deckId]);

  return (
    <div className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={`/baralhos/${deckId}`}
        className="inline-flex w-fit items-center gap-1.5 text-sm font-bold text-muted-foreground transition-colors hover:text-brand-violet"
      >
        <ArrowLeft className="size-4" />
        Voltar ao baralho
      </Link>

      <div className="mt-4 space-y-1">
        <h1 className="font-heading text-3xl font-bold tracking-tight">
          Adicionar card
        </h1>
        <p className="text-base text-muted-foreground">
          {deck
            ? `Novo card em "${deck.name}".`
            : "Preencha os campos para criar um novo card."}
        </p>
      </div>

      <div className="mt-8 rounded-2xl border-2 border-border bg-card p-6 shadow-brutal sm:p-8">
        <CardForm deckId={deckId} onCreated={() => {}} />
      </div>
    </div>
  );
}

export { AddCardView };
