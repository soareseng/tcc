import {
  Brain,
  Layers,
  Smartphone,
  Sparkles,
  TrendingUp,
  WandSparkles,
} from "lucide-react";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: WandSparkles,
    color: "bg-brand-yellow",
    title: "Flash cards automáticos",
    description:
      "Digite uma palavra e o LexiFlow gera o card completo: definição, tradução, sinônimos, antônimos, exemplos e imagem.",
  },
  {
    icon: Brain,
    color: "bg-brand-cyan",
    title: "Repetição espaçada",
    description:
      "Um algoritmo inteligente agenda cada revisão no momento ideal, combatendo a curva do esquecimento.",
  },
  {
    icon: Layers,
    color: "bg-brand-pink",
    title: "Decks personalizados",
    description:
      "Organize seu vocabulário em baralhos por tema, nível ou objetivo. Crie, edite e apague quando quiser.",
  },
  {
    icon: Sparkles,
    color: "bg-brand-lime",
    title: "Conteúdo rico",
    description:
      "Cada card vem com contexto real — exemplos de uso e imagens que aceleram a memorização.",
  },
  {
    icon: Smartphone,
    color: "bg-brand-violet",
    title: "Em qualquer dispositivo",
    description:
      "Interface responsiva: estude no computador, tablet ou celular, onde e quando der.",
  },
  {
    icon: TrendingUp,
    color: "bg-brand-yellow",
    title: "Acompanhe o progresso",
    description:
      "Veja quantas palavras você domina e quantas ainda precisam de revisão a cada dia.",
  },
];

function Features() {
  return (
    <section id="recursos" className="border-b-2 border-border">
      <div className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-12 max-w-2xl space-y-4">
          <Badge className="bg-brand-cyan">Recursos</Badge>
          <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Tudo que você precisa para realmente aprender
          </h2>
          <p className="text-lg text-muted-foreground">
            Ferramentas pensadas para o aprendizado de idiomas — não um
            gerenciador genérico de cartões.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="transition-transform hover:-translate-y-1">
                <span
                  className={`flex size-12 items-center justify-center rounded-lg border-2 border-border text-foreground shadow-brutal-sm ${feature.color}`}
                >
                  <Icon className="size-6" />
                </span>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export { Features };
