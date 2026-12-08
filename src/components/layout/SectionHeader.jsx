import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Reusable neural-layer section header with an activating left-gutter node dot.
 */
export function SectionHeader({ layer, title, subtitle, className = '' }) {
  const ref = useRef(null);
  const reducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const isActive = useInView(ref, { amount: 0.4 });

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={reducedMotion || isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`relative mb-8 sm:mb-10 ${className}`.trim()}
    >
      {/* Left gutter node dot aligned to the desktop forward-pass rail */}
      <span
        aria-hidden="true"
        className={`hidden lg:flex items-center justify-center absolute -left-10 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 transition-all duration-300 ${
          isActive || isInView
            ? 'border-accent bg-bg shadow-[0_0_10px_color-mix(in_oklab,var(--accent)_55%,transparent)]'
            : 'border-border bg-bg'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
            isActive || isInView ? 'bg-accent' : 'bg-border'
          }`}
        />
      </span>

      <p className="font-mono text-xs sm:text-sm text-accent-text tracking-wide mb-2">
        {layer}
      </p>
      <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-text">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
