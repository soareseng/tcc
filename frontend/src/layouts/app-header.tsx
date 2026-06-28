"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";

import { useAuth } from "@/hooks/use-auth";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";

function AppHeader() {
  const { user, logout } = useAuth();

  const initial = user?.name?.trim().charAt(0).toUpperCase() ?? "?";

  return (
    <header className="sticky top-0 z-50 border-b-2 border-border bg-background/90 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/baralhos">
          <Logo />
        </Link>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 sm:flex">
            <span className="flex size-9 items-center justify-center rounded-md border-2 border-border bg-brand-lime font-heading text-base font-bold text-foreground shadow-brutal-sm">
              {initial}
            </span>
            <span className="text-sm font-bold text-foreground">
              {user?.name ?? "Você"}
            </span>
          </div>

          <Button variant="brutalOutline" size="lg" onClick={logout}>
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Sair</span>
          </Button>
        </div>
      </nav>
    </header>
  );
}

export { AppHeader };
