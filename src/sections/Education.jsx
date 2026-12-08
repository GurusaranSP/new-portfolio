import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SectionHeader } from '../components/layout/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Tag } from '../components/ui/Tag';

/**
 * Layer 05 Education section with side-by-side degree cards, coursework tags,
 * and a training-progress indicator for ongoing studies.
 */
export function Education() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="education" className="py-16 sm:py-24 scroll-mt-20">
      <SectionHeader
        layer={profile.education.layer}
        title={profile.education.title}
        subtitle={profile.education.subtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {profile.education.items.map((edu, idx) => (
          <motion.div
            key={edu.degree}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.5,
              delay: reducedMotion ? 0 : idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex"
          >
            <GlassCard className="p-6 sm:p-7 flex flex-col w-full h-full">
              <div className="flex flex-col h-full justify-between gap-6">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <span className="w-10 h-10 rounded-xl border border-border bg-surface-2 flex items-center justify-center text-accent-text shrink-0">
                      <GraduationCap className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-muted text-right">
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-semibold text-text">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-medium text-text/90">
                    {edu.institution}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs sm:text-sm text-muted">
                    <MapPin className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
                    <span>{edu.location}</span>
                  </p>

                  {/* Training Progress Bar (specifically highlighted for IIT Madras) */}
                  {edu.progress && (
                    <div className="mt-5">
                      <div className="flex items-center justify-between font-mono text-xs mb-1.5">
                        <span className="text-muted">{edu.progress.label}</span>
                        <span className="text-accent-text">{edu.progress.detail}</span>
                      </div>
                      <div
                        className="h-1.5 w-full rounded-full bg-surface-2 overflow-hidden border border-border/60"
                        role="progressbar"
                        aria-label={`${edu.degree} ${edu.progress.label}`}
                        aria-valuenow={edu.progress.percent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <motion.div
                          initial={reducedMotion ? false : { width: 0 }}
                          whileInView={{ width: `${edu.progress.percent}%` }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full bg-accent"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-border/80">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted mb-2.5">
                    coursework
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <Tag key={course}>{course}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
