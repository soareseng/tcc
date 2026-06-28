"use client";

import Link from "next/link";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";

const links = [
  { href: "#recursos", label: "Recursos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#ciencia", label: "A ciência" },
];

function Navbar() {
  const { isAuthenticated, loading } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b-2 border-border bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-semibold text-foreground/80 transition-colors hover:text-brand-violet"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {loading ? null : isAuthenticated ? (
            <Button variant="brutal" size="lg" asChild>
              <Link href="/baralhos">Meus baralhos</Link>
            </Button>
          ) : (
            <>
              <Button
                variant="ghost"
                size="lg"
                className="hidden font-semibold sm:inline-flex"
                asChild
              >
                <Link href="/login">Entrar</Link>
              </Button>
              <Button variant="brutal" size="lg" asChild>
                <Link href="/cadastro">Começar grátis</Link>
              </Button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export { Navbar };
