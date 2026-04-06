const takes = [
  "sonar-deep-research changed what 'research' means for agents.",
  "1M context windows didn't just scale Claude \u2014 they changed the architecture of what's possible.",
  "The bottleneck isn't AI capability. It's knowing what to build.",
  "I've deployed to production at 3am more times than I can count. The logs are honest.",
];

export function Takes() {
  return (
    <section className="relative z-10 py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-light text-foreground mb-4">
          Takes
        </h2>
        <p className="text-muted mb-16 max-w-xl">
          Opinions. Formed from building, not scrolling.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {takes.map((take, i) => (
            <div
              key={i}
              className="rounded-xl border border-card-border bg-card-bg p-6 relative"
            >
              <span className="absolute top-4 left-5 text-accent/20 text-4xl font-serif leading-none select-none">
                &ldquo;
              </span>
              <p className="text-foreground/90 text-sm leading-relaxed pt-4 pl-2 font-light italic">
                {take}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
