import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const completedMetrics = new Set();

/**
 * Displays a quantitative metric with scroll-triggered count-up animation.
 * Immediately renders the final target value on reduced motion or remount.
 */
export function MetricChip({ value, suffix = '', label, tensor, className = '' }) {
  const reducedMotion = useReducedMotion();
  const metricKey = `${label}:${value}${suffix}`;
  const targetRef = useRef(value);
  targetRef.current = value;

  const [displayValue, setDisplayValue] = useState(() =>
    reducedMotion || completedMetrics.has(metricKey) ? value : 0
  );
  const chipRef = useRef(null);
  const isInView = useInView(chipRef, { once: true });

  useEffect(() => {
    if (reducedMotion || completedMetrics.has(metricKey)) {
      setDisplayValue(targetRef.current);
      return undefined;
    }

    if (!isInView) return undefined;

    const target = targetRef.current;
    const controls = animate(0, target, {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
      onComplete: () => {
        completedMetrics.add(metricKey);
        setDisplayValue(targetRef.current);
      },
    });

    return () => {
      controls.stop();
    };
  }, [isInView, reducedMotion, metricKey, value]);

  return (
    <div
      ref={chipRef}
      className={`w-full rounded-xl border border-border bg-surface-2/60 px-5 py-4 transition-colors duration-200 hover:border-accent/35 ${className}`.trim()}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-4xl font-semibold text-text tabular-nums leading-none">
          {displayValue}
          <span className="text-accent-text">{suffix}</span>
        </span>
        {tensor && (
          <span className="font-mono text-[11px] text-muted/85 select-none">
            {tensor}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-muted leading-snug">{label}</p>
    </div>
  );
}
