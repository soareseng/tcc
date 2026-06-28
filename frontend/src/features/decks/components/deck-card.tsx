import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";

import type { Deck } from "@/types";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { deckIconColor } from "@/utils/deck-color";

function DeckCard({ deck }: { deck: Deck }) {
  return (
    <Link
      href={`/baralhos/${deck.id}`}
      className="group block transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
    >
      <Card className="h-full transition-shadow group-hover:shadow-brutal-lg">
        <div className="flex items-start justify-between gap-3">
          <span
            className={`flex size-11 items-center justify-center rounded-md border-2 border-border ${deckIconColor(deck.id)} text-foreground shadow-brutal-sm`}
          >
            <Layers className="size-5" />
          </span>
          <div className="flex flex-wrap justify-end gap-2">
            <Badge className="bg-brand-cyan">
              {deck.card_count} {deck.card_count === 1 ? "carta" : "cartas"}
            </Badge>
            {deck.due_count > 0 && (
              <Badge className="bg-brand-pink">
                {deck.due_count} p/ revisar
              </Badge>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <CardTitle>{deck.name}</CardTitle>
          {deck.description && (
            <CardDescription className="line-clamp-2">
              {deck.description}
            </CardDescription>
          )}
        </div>

        <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-bold text-brand-violet">
          {deck.due_count > 0 ? "Revisar agora" : "Estudar"}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </Card>
    </Link>
  );
}

export { DeckCard };
