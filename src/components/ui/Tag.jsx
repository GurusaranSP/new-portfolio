import React from 'react';

/**
 * Uniform monospace border-only pill tag for tech stack and coursework items.
 */
export function Tag({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center font-mono text-xs px-2.5 py-1 rounded-full border border-border text-muted bg-transparent transition-colors duration-200 hover:border-accent/40 hover:text-text ${className}`.trim()}
    >
      {children}
    </span>
  );
}
