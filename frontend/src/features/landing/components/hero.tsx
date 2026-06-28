import Link from "next/link";
import { ArrowRight, Languages, Sparkles, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const synonyms = ["attempt", "effort", "strive"];
const grades = [
  { label: "Errei", color: "bg-brand-pink" },
  { label: "Difícil", color: "bg-brand-yellow" },
  { label: "Bom", color: "bg-brand-cyan" },
  { label: "Fácil", color: "bg-brand-lime" },
];

function Hero() {
  return (
    <section className="relative overflow-hidden border-b-2 border-border">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div className="space-y-7">
          <Badge className="bg-brand-lime">
            <Sparkles />
            Repetição espaçada + flash cards automáticos
          </Badge>

          <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl">
            Aprenda inglês{" "}
            <span className="relative inline-block">
              <span className="relative z-10">sem esquecer</span>
              <span className="absolute inset-x-0 bottom-1 z-0 h-4 -rotate-1 bg-brand-yellow" />
            </span>
            .
          </h1>

          <p className="max-w-xl text-lg text-muted-foreground">
            O LexiFlow cria seus flash cards automaticamente — com definição,
            tradução, exemplos e imagem — e usa repetição espaçada para fixar
            cada palavra na sua memória de longo prazo.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="brutal" size="2xl" asChild>
              <Link href="/cadastro">
                Começar grátis
                <ArrowRight />
              </Link>
            </Button>
            <Button variant="brutalOutline" size="2xl" asChild>
              <a href="#como-funciona">Ver como funciona</a>
            </Button>
          </div>

          <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-brand-yellow text-border" />
              ))}
            </span>
            Grátis para sempre · Sem cartão de crédito
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute -right-3 top-6 h-full w-full rotate-6 rounded-2xl border-2 border-border bg-brand-cyan shadow-brutal-lg" />
          <div className="absolute -left-2 top-2 h-full w-full -rotate-3 rounded-2xl border-2 border-border bg-brand-pink shadow-brutal-lg" />

          <div className="relative -rotate-1 space-y-4 rounded-2xl border-2 border-border bg-card p-6 shadow-brutal-xl">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-heading text-3xl font-bold">endeavor</p>
                <p className="font-mono text-sm text-muted-foreground">
                  /ɪnˈdɛvə/ · verbo
                </p>
              </div>
              <Badge className="bg-brand-violet text-white">
                <Sparkles />
                Auto
              </Badge>
            </div>

            <div className="flex h-32 items-center justify-center rounded-xl border-2 border-border bg-brand-cyan">
              <Languages className="size-12" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Tradução
              </p>
              <p className="text-lg font-semibold">esforçar-se, empenhar-se</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {synonyms.map((word) => (
                <span
                  key={word}
                  className="rounded-md border-2 border-border bg-brand-yellow px-2.5 py-1 text-sm font-bold shadow-brutal-sm"
                >
                  {word}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-2 pt-2">
              {grades.map((grade) => (
                <span
                  key={grade.label}
                  className={`rounded-md border-2 border-border ${grade.color} py-1.5 text-center text-xs font-bold shadow-brutal-sm`}
                >
                  {grade.label}
                </span>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 -rotate-3 rounded-md border-2 border-border bg-brand-lime px-3 py-1.5 text-sm font-bold shadow-brutal">
            Revisar hoje: 12
          </div>
        </div>
      </div>
    </section>
  );
}

export { Hero };
