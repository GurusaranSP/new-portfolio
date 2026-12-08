import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SectionHeader } from '../components/layout/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { MetricChip } from '../components/ui/MetricChip';

/**
 * Layer 01 About section: narrative summary, model card metadata table,
 * and 2x2 quantitative MetricChip grid.
 */
export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="py-16 sm:py-24 scroll-mt-20">
      <SectionHeader
        layer={profile.about.layer}
        title={profile.about.title}
        subtitle={profile.about.subtitle}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Summary & Model Card Metadata */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          <GlassCard>
            <p className="text-base md:text-lg leading-relaxed text-text/90 max-w-prose">
              {profile.about.summary}
            </p>
          </GlassCard>

          {/* Model Card Spec Table */}
          <div className="rounded-2xl border border-border bg-surface/90 backdrop-blur-md overflow-hidden">
            <div className="px-4 py-2.5 border-b border-border bg-surface-2/60 flex items-center justify-between">
              <span className="font-mono text-xs text-muted">model_card.yaml</span>
              <span className="font-mono text-[11px] text-accent-text">v2.0 · verified</span>
            </div>
            <dl className="divide-y divide-border/70">
              {profile.about.modelCard.map((row) => (
                <div
                  key={row.key}
                  className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 font-mono text-xs sm:text-sm"
                >
                  <dt className="text-muted">{row.key}:</dt>
                  <dd className="text-text font-medium">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>

        {/* Right: 2x2 MetricChips */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {profile.about.metrics.map((metric) => (
            <MetricChip
              key={metric.label}
              value={metric.value}
              suffix={metric.suffix}
              label={metric.label}
              tensor={metric.tensor}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
