import { apiFetch } from "@/services/api-client";
import type { DueItem, Review } from "@/types";

export const reviewService = {
  due: () => apiFetch<{ due: DueItem[]; count: number }>("/reviews/due"),

  review: (cardId: number, quality: number) =>
    apiFetch<{ review: Review }>(`/reviews/${cardId}`, {
      method: "POST",
      body: { quality },
    }),
};
