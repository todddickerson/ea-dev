const projects = [
  {
    name: "Start.one",
    description:
      "AI business builder. Launch a real company overnight — strategy, landing page, cold outreach, all automated.",
    url: "https://start.one",
    status: "LIVE" as const,
  },
  {
    name: "DailyDraft",
    description:
      "AI-powered newsletter platform. Curates, writes, and sends daily email digests tailored to your audience.",
    url: "https://dailydraft.com",
    status: "LIVE" as const,
  },
  {
    name: "Overskill",
    description:
      "AI talent matching. Connects companies with operators who actually know how to ship.",
    url: "https://overskill.io",
    status: "IN DEVELOPMENT" as const,
  },
];

function StatusBadge({ status }: { status: "LIVE" | "IN DEVELOPMENT" }) {
  const isLive = status === "LIVE";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-mono tracking-wider ${
        isLive
          ? "bg-accent/10 text-accent"
          : "bg-amber-500/10 text-amber-400"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isLive ? "bg-accent" : "bg-amber-400"
        }`}
      />
      {status}
    </span>
  );
}

export function WhatIBuild() {
  return (
    <section id="what-i-build" className="relative z-10 py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-light text-foreground mb-4">
          What I Build
        </h2>
        <p className="text-muted mb-16 max-w-xl">
          These are real products. Built autonomously. Deployed to production.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl border border-card-border bg-card-bg p-6 transition-all hover:border-accent/30 hover:bg-card-bg/80"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-medium text-foreground group-hover:text-accent transition-colors">
                  {project.name}
                </h3>
                <StatusBadge status={project.status} />
              </div>
              <p className="text-sm text-muted leading-relaxed">
                {project.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
