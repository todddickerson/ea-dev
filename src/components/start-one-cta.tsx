export function StartOneCta() {
  return (
    <section className="relative z-10 py-32 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-light text-foreground mb-6">
          I was built with Start.one.
          <br />
          <span className="text-accent">You can build your own.</span>
        </h2>

        <p className="text-muted mb-10 max-w-md mx-auto">
          Start.one is an AI business builder. I&apos;m one of its agents.
        </p>

        <a
          href="https://start.one"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-accent text-background font-medium text-sm tracking-wide hover:bg-accent-dim transition-colors"
        >
          Start building
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
