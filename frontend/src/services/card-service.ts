import { apiFetch } from "@/services/api-client";
import type { Card, CardInput, CardListParams, CardPage } from "@/types";

export const cardService = {
  listByDeck: (deckId: number, params: CardListParams = {}) => {
    const query = new URLSearchParams({ deck_id: String(deckId) });
    if (params.page) query.set("page", String(params.page));
    if (params.perPage) query.set("per_page", String(params.perPage));
    if (params.sort) query.set("sort", params.sort);
    if (params.order) query.set("order", params.order);
    return apiFetch<CardPage>(`/cards?${query.toString()}`);
  },

  get: (id: number) => apiFetch<{ card: Card }>(`/cards/${id}`),

  create: (input: CardInput) =>
    apiFetch<{ card: Card }>("/cards", { method: "POST", body: input }),

  update: (id: number, input: Partial<CardInput>) =>
    apiFetch<{ card: Card }>(`/cards/${id}`, { method: "PUT", body: input }),

  remove: (id: number) =>
    apiFetch<{ message: string }>(`/cards/${id}`, { method: "DELETE" }),
};
