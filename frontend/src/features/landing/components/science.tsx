import { Check } from "lucide-react";

import { Badge } from "@/components/ui/badge";

const points = [
  "Baseado na curva do esquecimento de Hermann Ebbinghaus (1885).",
  "Cada revisão no momento certo reforça a memória e achata o esquecimento.",
  "É o mesmo princípio por trás de ferramentas consagradas como o Anki.",
];

function Science() {
  return (
    <section id="ciencia" className="border-b-2 border-border">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Badge className="bg-brand-violet text-white">A ciência</Badge>
          <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Você esquece rápido. A repetição espaçada resolve isso.
          </h2>
          <p className="text-lg text-muted-foreground">
            Sem revisar, esquecemos a maior parte do que aprendemos em poucos
            dias. O LexiFlow programa revisões em intervalos crescentes, no
            ponto exato antes de você esquecer.
          </p>
          <ul className="space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md border-2 border-border bg-brand-lime shadow-brutal-sm">
                  <Check className="size-4" />
                </span>
                <span className="text-base font-medium">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border-2 border-border bg-card p-6 shadow-brutal-lg">
          <svg viewBox="0 0 400 220" className="w-full" role="img" aria-label="Curva do esquecimento">
            <line x1="40" y1="190" x2="390" y2="190" stroke="var(--ink)" strokeWidth="2" />
            <line x1="40" y1="20" x2="40" y2="190" stroke="var(--ink)" strokeWidth="2" />

            <path
              d="M40,40 C 110,140 200,178 390,184 L390,190 L40,190 Z"
              fill="var(--brand-pink)"
              fillOpacity="0.5"
              stroke="var(--ink)"
              strokeWidth="2.5"
            />

            <polyline
              points="40,40 110,95 110,42 190,92 190,44 260,88 260,46 330,84 330,48 390,78"
              fill="none"
              stroke="var(--ink)"
              strokeWidth="3"
            />
            <polyline
              points="40,40 110,95 110,42 190,92 190,44 260,88 260,46 330,84 330,48 390,78"
              fill="none"
              stroke="var(--brand-violet)"
              strokeWidth="2"
              strokeDasharray="0"
            />

            {[110, 190, 260, 330].map((x, i) => (
              <circle
                key={i}
                cx={x}
                cy={[42, 44, 46, 48][i]}
                r="5"
                fill="var(--brand-lime)"
                stroke="var(--ink)"
                strokeWidth="2"
              />
            ))}
          </svg>

          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold">
            <span className="flex items-center gap-2">
              <span className="size-4 rounded-sm border-2 border-border bg-brand-pink" />
              Sem revisão
            </span>
            <span className="flex items-center gap-2">
              <span className="size-4 rounded-sm border-2 border-border bg-brand-violet" />
              Com LexiFlow
            </span>
            <span className="flex items-center gap-2">
              <span className="size-4 rounded-full border-2 border-border bg-brand-lime" />
              Revisão
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export { Science };
