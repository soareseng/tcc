import { apiFetch } from "@/services/api-client";
import type { Deck, DeckInput } from "@/types";

export const deckService = {
  list: () => apiFetch<{ decks: Deck[] }>("/decks"),

  get: (id: number) => apiFetch<{ deck: Deck }>(`/decks/${id}`),

  create: (input: DeckInput) =>
    apiFetch<{ deck: Deck }>("/decks", { method: "POST", body: input }),

  update: (id: number, input: Partial<DeckInput>) =>
    apiFetch<{ deck: Deck }>(`/decks/${id}`, { method: "PUT", body: input }),

  remove: (id: number) =>
    apiFetch<{ message: string }>(`/decks/${id}`, { method: "DELETE" }),
};
