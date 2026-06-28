import { apiFetch } from "@/services/api-client";
import type { AuthResponse, LoginInput, RegisterInput, User } from "@/types";

export const authService = {
  register: (input: RegisterInput) =>
    apiFetch<AuthResponse>("/auth/register", { method: "POST", body: input }),

  login: (input: LoginInput) =>
    apiFetch<AuthResponse>("/auth/login", { method: "POST", body: input }),

  me: () => apiFetch<{ user: User }>("/auth/me"),
};
