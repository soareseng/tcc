import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

function Cta() {
  return (
    <section id="cta" className="border-b-2 border-border bg-brand-yellow">
      <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center sm:px-6">
        <div className="rounded-3xl border-2 border-border bg-card p-10 shadow-brutal-xl sm:p-14">
          <span className="mb-6 inline-flex size-14 items-center justify-center rounded-xl border-2 border-border bg-brand-violet text-white shadow-brutal">
            <Sparkles className="size-7" />
          </span>
          <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Pronto para parar de esquecer o que aprende?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Crie sua conta no LexiFlow e comece a montar seus flash cards hoje.
            Leva menos de um minuto.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="brutal" size="2xl" asChild>
              <Link href="/cadastro">
                Começar grátis
                <ArrowRight />
              </Link>
            </Button>
            <Button variant="brutalOutline" size="2xl" asChild>
              <a href="#recursos">Conhecer os recursos</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Cta };
