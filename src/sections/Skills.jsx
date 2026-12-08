import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SectionHeader } from '../components/layout/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

const LEVEL_STEPS = {
  Proficient: 3,
  Working: 2,
  Familiar: 1,
};

/**
 * Layer 06 Skills section rendered as structured weight-matrix cards
 * with 3-step proficiency indicators plus a tech stack marquee.
 */
export function Skills() {
  const reducedMotion = useReducedMotion();
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const marqueeItems = [...profile.skills.marquee, ...profile.skills.marquee];

  return (
    <section id="skills" className="py-16 sm:py-24 scroll-mt-20">
      <SectionHeader
        layer={profile.skills.layer}
        title={profile.skills.title}
        subtitle={profile.skills.subtitle}
      />

      {/* Active Weight Inspector Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface/90 backdrop-blur-md px-4 py-2.5 font-mono text-xs">
        <span className="text-muted">weight_inspector:</span>
        {hoveredSkill ? (
          <span className="text-text">
            <span className="text-accent-text font-medium">{hoveredSkill.name}</span>
            <span className="text-muted"> · level: </span>
            <span className="text-text font-medium">{hoveredSkill.level}</span>
          </span>
        ) : (
          <span className="text-muted">hover or tap any cell to inspect skill level</span>
        )}
      </div>

      {/* Masonry-free Grid Avoiding Empty Holes */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
        {profile.skills.groups.map((group, groupIdx) => {
          const isOdd = group.items.length % 2 === 1;

          return (
            <motion.div
              key={group.name}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: reducedMotion ? 0 : groupIdx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={group.wide ? 'md:col-span-2 xl:col-span-2' : ''}
            >
              <GlassCard>
                {/* Header Row */}
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-semibold text-text">
                    {group.name}
                  </h3>
                  <span className="font-mono text-xs text-muted shrink-0">
                    {group.shape}
                  </span>
                </div>

                {/* Tile Grid */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {group.items.map((skill, idx) => {
                    const steps = LEVEL_STEPS[skill.level] || 1;
                    const isLastOdd = isOdd && idx === group.items.length - 1;
                    const isActive =
                      hoveredSkill && hoveredSkill.name === skill.name;

                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() => setHoveredSkill(skill)}
                        onMouseLeave={() => setHoveredSkill(null)}
                        onFocus={() => setHoveredSkill(skill)}
                        onBlur={() => setHoveredSkill(null)}
                        onClick={() => setHoveredSkill(skill)}
                        aria-label={`${skill.name}, ${skill.level}`}
                        className={`rounded-xl border bg-surface-2/70 px-4 py-3 min-h-[72px] flex flex-col justify-center gap-2 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          isLastOdd ? 'col-span-2' : ''
                        } ${
                          isActive
                            ? 'border-accent/60'
                            : 'border-border hover:border-accent/40'
                        }`.trim()}
                      >
                        <span className="text-sm font-medium text-text leading-snug">
                          {skill.name}
                        </span>

                        <div className="flex items-center justify-between gap-2">
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center gap-1"
                          >
                            {[1, 2, 3].map((step) => (
                              <span
                                key={step}
                                className={`h-1.5 w-3.5 rounded-full ${
                                  step <= steps ? 'bg-accent' : 'bg-border'
                                }`}
                              />
                            ))}
                          </span>
                          <span className="font-mono text-[11px] text-muted">
                            {skill.level}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Tech Marquee (Static wrapped pills if reduced motion, infinite marquee otherwise) */}
      <div className="mt-10 rounded-2xl border border-border bg-surface/90 backdrop-blur-md py-3.5 px-4 overflow-hidden">
        {reducedMotion ? (
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {profile.skills.marquee.map((tech) => (
              <span key={tech} className="font-mono text-xs text-muted">
                {tech}
              </span>
            ))}
          </div>
        ) : (
          <div className="group overflow-hidden" aria-label="Technology stack marquee">
            <div className="animate-marquee items-center gap-8">
              {marqueeItems.map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className="inline-flex items-center gap-3 font-mono text-xs sm:text-sm text-muted whitespace-nowrap"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/70" aria-hidden="true" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
