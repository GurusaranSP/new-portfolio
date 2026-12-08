import React from 'react';
import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';

/**
 * Minimal monospace footer with back-to-top control.
 */
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-border/80 bg-surface/40 mt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted text-center sm:text-left">
          {profile.footer.text}
        </p>

        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-border bg-surface text-xs font-mono text-muted hover:text-text hover:border-accent/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span>back_to_top</span>
          <ArrowUp className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
