import type { Metadata } from "next";

import { AddCardView } from "@/features/cards/components/add-card-view";

export const metadata: Metadata = {
  title: "Adicionar card — LexiFlow",
};

export default async function AddCardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AddCardView deckId={Number(id)} />;
}
