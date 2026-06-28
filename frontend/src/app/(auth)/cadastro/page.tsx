import type { Metadata } from "next";

import { RegisterForm } from "@/features/auth/components/register-form";

export const metadata: Metadata = {
  title: "Criar conta — LexiFlow",
  description: "Crie sua conta no LexiFlow e comece a aprender inglês.",
};

export default function CadastroPage() {
  return <RegisterForm />;
}
