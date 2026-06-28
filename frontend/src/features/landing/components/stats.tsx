const stats = [
  { value: "5%", label: "dos brasileiros falam inglês", color: "bg-brand-yellow" },
  { value: "1%", label: "têm fluência no idioma", color: "bg-brand-cyan" },
  {
    value: "70%+",
    label: "do conteúdo de software é em inglês",
    color: "bg-brand-pink",
  },
  { value: "100%", label: "grátis para estudar", color: "bg-brand-lime" },
];

function Stats() {
  return (
    <section className="border-b-2 border-border bg-foreground">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-px px-4 py-12 sm:px-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-2 px-4 text-center">
            <span
              className={`flex h-16 min-w-16 items-center justify-center rounded-lg border-2 border-border px-3 font-heading text-3xl font-bold text-foreground shadow-brutal ${stat.color}`}
            >
              {stat.value}
            </span>
            <span className="text-sm font-semibold text-background">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export { Stats };
