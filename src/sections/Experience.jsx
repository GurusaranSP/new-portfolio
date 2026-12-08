import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SectionHeader } from '../components/layout/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

/**
 * Layer 04 Experience section styled as a vertical training epoch timeline.
 */
export function Experience() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="experience" className="py-16 sm:py-24 scroll-mt-20">
      <SectionHeader
        layer={profile.experience.layer}
        title={profile.experience.title}
        subtitle={profile.experience.subtitle}
      />

      <div className="relative pl-6 sm:pl-8 border-l border-border space-y-8">
        {profile.experience.items.map((item, idx) => (
          <motion.div
            key={item.epoch}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: reducedMotion ? 0 : idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Epoch Timeline Dot */}
            <span
              aria-hidden="true"
              className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full border-2 border-accent bg-bg"
            />

            <GlassCard className="p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-full border border-accent/35 bg-accent/10 text-accent-text">
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{item.epoch}</span>
                </span>
                <span className="font-mono text-xs text-muted">{item.period}</span>
              </div>

              <h3 className="font-heading text-xl sm:text-2xl font-semibold text-text">
                {item.role}
              </h3>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                <span className="font-medium text-text/90">{item.company}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
                  <span>{item.location}</span>
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm sm:text-base text-text/90">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
