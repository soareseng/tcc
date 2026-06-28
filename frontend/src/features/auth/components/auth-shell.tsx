import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";

import { Logo } from "@/components/logo";

const highlights = [
  "Flash cards gerados automaticamente",
  "Revisões no tempo certo com repetição espaçada",
  "Estude no computador ou no celular",
];

function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid min-h-screen w-full max-w-6xl items-stretch gap-8 px-4 py-8 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-12">
      <aside className="hidden flex-col justify-between rounded-2xl border-2 border-border bg-brand-violet p-10 text-white shadow-brutal-xl lg:flex">
        <Logo className="[&_span:last-child]:text-white" />

        <div className="space-y-6">
          <h2 className="font-heading text-4xl font-bold leading-tight">
            Comece a aprender inglês de verdade.
          </h2>
          <ul className="space-y-4">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 border-border bg-brand-lime text-foreground shadow-brutal-sm">
                  <Check className="size-4" />
                </span>
                <span className="text-base font-semibold text-white/95">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border-2 border-border bg-card p-4 text-foreground shadow-brutal">
          <p className="text-sm font-medium text-muted-foreground">
            &ldquo;Apenas 1% dos brasileiros têm fluência em inglês. O LexiFlow
            existe para mudar isso.&rdquo;
          </p>
        </div>
      </aside>

      <div className="flex flex-col">
        <div className="mb-8 flex items-center justify-between lg:hidden">
          <Logo />
        </div>

        <Link
          href="/"
          className="mb-6 inline-flex w-fit items-center gap-1.5 text-sm font-bold text-muted-foreground transition-colors hover:text-brand-violet"
        >
          <ArrowLeft className="size-4" />
          Voltar para o início
        </Link>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}

export { AuthShell };
