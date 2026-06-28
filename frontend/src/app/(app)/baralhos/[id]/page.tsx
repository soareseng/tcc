import type { Metadata } from "next";

import { DeckDetailView } from "@/features/decks/components/deck-detail-view";

export const metadata: Metadata = {
  title: "Baralho — LexiFlow",
};

export default async function DeckPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <DeckDetailView deckId={Number(id)} />;
}
