export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string | null;
}

export interface Deck {
  id: number;
  user_id: number;
  name: string;
  description: string | null;
  created_at: string | null;
  card_count: number;
  due_count: number;
}

export interface Card {
  id: number;
  deck_id: number;
  term: string;
  definition: string | null;
  translation: string | null;
  synonyms: string[];
  antonyms: string[];
  examples: string[];
  image_url: string | null;
  created_at: string | null;
}

export interface Review {
  id: number;
  user_id: number;
  card_id: number;
  ease_factor: number;
  interval: number;
  repetitions: number;
  due_date: string | null;
  last_reviewed_at: string | null;
}

export interface DueItem {
  card: Card;
  review: Review | null;
}

export interface CardWithReview {
  card: Card;
  review: Review | null;
}

export interface Pagination {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
}

export interface CardPage {
  cards: CardWithReview[];
  pagination: Pagination;
}

export type CardSort = "created" | "term" | "last_reviewed" | "due";
export type SortOrder = "asc" | "desc";

export interface CardListParams {
  page?: number;
  perPage?: number;
  sort?: CardSort;
  order?: SortOrder;
}

export interface AuthResponse {
  user: User;
  access_token: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface DeckInput {
  name: string;
  description?: string;
}

export interface CardInput {
  deck_id: number;
  term: string;
  definition?: string;
  translation?: string;
  synonyms?: string[];
  antonyms?: string[];
  examples?: string[];
  image_url?: string;
}
