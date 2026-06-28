import { Badge } from "@/components/ui/badge";

const steps = [
  {
    number: "1",
    color: "bg-brand-yellow",
    title: "Digite uma palavra",
    description:
      "Informe o termo em inglês que quer aprender. O LexiFlow monta o flash card completo automaticamente.",
  },
  {
    number: "2",
    color: "bg-brand-cyan",
    title: "Estude no tempo certo",
    description:
      "O algoritmo de repetição espaçada decide quando você deve revisar cada card para máxima retenção.",
  },
  {
    number: "3",
    color: "bg-brand-pink",
    title: "Fixe para sempre",
    description:
      "Revisão após revisão, a palavra migra para sua memória de longo prazo. Você aprende e não esquece.",
  },
];

function HowItWorks() {
  return (
    <section id="como-funciona" className="border-b-2 border-border bg-muted">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-12 max-w-2xl space-y-4">
          <Badge className="bg-brand-pink">Como funciona</Badge>
          <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Três passos para nunca mais esquecer
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="space-y-4 rounded-xl border-2 border-border bg-card p-6 shadow-brutal"
            >
              <span
                className={`flex size-14 items-center justify-center rounded-lg border-2 border-border font-heading text-2xl font-bold shadow-brutal-sm ${step.color}`}
              >
                {step.number}
              </span>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="text-base text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export { HowItWorks };
