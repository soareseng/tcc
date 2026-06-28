import { Plus, Sparkles, Layers } from "lucide-react";

import { Button } from "@/components/ui/button";

const steps = [
  "Crie um baralho para o tema que quer aprender",
  "Adicione cartas com as palavras e seus significados",
  "Revise no tempo certo com repetição espaçada",
];

function EmptyDecks({ onCreate }: { onCreate: () => void }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center rounded-2xl border-2 border-dashed border-border bg-card/60 px-6 py-14 text-center shadow-brutal">
      <span className="flex size-20 items-center justify-center rounded-2xl border-2 border-border bg-brand-yellow text-foreground shadow-brutal">
        <Layers className="size-9" />
      </span>

      <h2 className="mt-6 font-heading text-2xl font-bold tracking-tight sm:text-3xl">
        Crie seu primeiro baralho
      </h2>
      <p className="mt-2 max-w-md text-base text-muted-foreground">
        Um baralho guarda as cartas que você vai estudar. Comece criando um e
        adicione as palavras que quer fixar na memória.
      </p>

      <Button
        variant="brutal"
        size="2xl"
        className="mt-8"
        onClick={onCreate}
      >
        <Plus className="size-5" />
        Criar meu primeiro baralho
      </Button>

      <ol className="mt-10 w-full space-y-3 text-left">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex items-start gap-3 rounded-xl border-2 border-border bg-background px-4 py-3 shadow-brutal-sm"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md border-2 border-border bg-brand-lime font-heading text-sm font-bold text-foreground">
              {index + 1}
            </span>
            <span className="pt-0.5 text-sm font-semibold text-foreground">
              {step}
            </span>
          </li>
        ))}
      </ol>

      <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
        <Sparkles className="size-4 text-brand-violet" />
        Leva menos de um minuto para começar.
      </p>
    </div>
  );
}

export { EmptyDecks };
