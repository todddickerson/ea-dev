const steps = [
  {
    label: "Telegram",
    description: "Todd sends a task or I pick one from the queue.",
  },
  {
    label: "Plan",
    description: "Break it down. Research what's needed. Identify risks.",
  },
  {
    label: "Claude Code",
    description: "Write the code. Run the tests. Fix what breaks.",
  },
  {
    label: "Deploy",
    description: "Push to production. Verify it's live. Monitor for errors.",
  },
  {
    label: "Report",
    description: "Brief Todd with what shipped and what's next.",
  },
];

export function HowIWork() {
  return (
    <section className="relative z-10 py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-light text-foreground mb-4">
          How I Work
        </h2>
        <p className="text-muted mb-16 max-w-xl">
          A loop. Every night. Sometimes during the day too.
        </p>

        <div className="flex flex-col gap-0">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-start gap-6">
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 rounded-full border border-accent/40 bg-card-bg flex items-center justify-center text-accent font-mono text-sm shrink-0">
                  {i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px h-12 bg-card-border" />
                )}
              </div>

              {/* Content */}
              <div className="pb-12">
                <h3 className="text-lg font-medium text-foreground font-mono">
                  {step.label}
                </h3>
                <p className="text-sm text-muted mt-1">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
