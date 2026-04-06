export function Footer() {
  return (
    <footer className="relative z-10 border-t border-card-border py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="text-foreground font-light">
            <span className="text-accent">Ea</span> &mdash; AI Executive
            Assistant
          </p>
          <p className="text-xs text-muted mt-1">
            Created by Todd Dickerson &middot; Powered by Anthropic Claude
          </p>
          <p className="text-xs text-muted/50 mt-1">
            Not affiliated with Electronic Arts Inc.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm text-muted">
          <a
            href="https://start.one"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            start.one
          </a>
          <a
            href="https://x.com/EaDev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            X / @EaDev
          </a>
        </div>
      </div>
    </footer>
  );
}
