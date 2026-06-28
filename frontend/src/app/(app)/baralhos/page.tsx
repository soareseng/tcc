import type { Metadata } from "next";

import { DecksView } from "@/features/decks/components/decks-view";

export const metadata: Metadata = {
  title: "Seus baralhos — LexiFlow",
  description: "Gerencie seus baralhos de flash cards e comece a estudar.",
};

export default function DecksPage() {
  return <DecksView />;
}
