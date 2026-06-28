import Link from "next/link";

import { Logo } from "@/components/logo";

const navLinks = [
  { href: "#recursos", label: "Recursos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#ciencia", label: "A ciência" },
];

const accountLinks = [
  { href: "/login", label: "Entrar" },
  { href: "/cadastro", label: "Criar conta grátis" },
];

function Footer() {
  return (
    <footer className="border-t-2 border-border bg-brand-violet text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo className="[&_span:last-child]:text-white" />
          <p className="max-w-xs text-sm text-white/80">
            Aprenda inglês com flash cards e repetição espaçada. Estude no tempo
            certo e fixe cada palavra na memória.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white/70">
            Navegação
          </h4>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-white/90 underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-white/70">
            Conta
          </h4>
          <ul className="space-y-2">
            {accountLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-white/90 underline-offset-4 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t-2 border-border/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-5 text-sm font-medium text-white/80 sm:px-6">
          © 2026 LexiFlow · Projeto de TCC
        </div>
      </div>
    </footer>
  );
}

export { Footer };
