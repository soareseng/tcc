import type { Metadata } from "next";

import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = {
  title: "Entrar — LexiFlow",
  description: "Acesse sua conta do LexiFlow e continue estudando.",
};

export default function LoginPage() {
  return <LoginForm />;
}
