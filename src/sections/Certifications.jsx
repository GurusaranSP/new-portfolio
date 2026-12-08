import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck2 } from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SectionHeader } from '../components/layout/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

/**
 * Layer 07 Certifications section styled as saved model checkpoints (.ckpt).
 */
export function Certifications() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="certifications" className="py-16 sm:py-24 scroll-mt-20">
      <SectionHeader
        layer={profile.certifications.layer}
        title={profile.certifications.title}
        subtitle={profile.certifications.subtitle}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
        {profile.certifications.items.map((cert, idx) => (
          <motion.div
            key={cert.filename}
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: reducedMotion ? 0 : idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex h-full"
          >
            <GlassCard className="p-5 w-full h-full">
              <div className="flex flex-col gap-3 h-full">
                {/* Row 1: filename + year badge */}
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 min-w-0 font-mono text-xs text-accent-text">
                    <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{cert.filename}</span>
                  </span>
                  <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full border border-border bg-surface-2 text-text shrink-0">
                    {cert.year}
                  </span>
                </div>

                {/* Row 2: title */}
                <h3 className="font-heading text-lg font-semibold text-text leading-snug">
                  {cert.title}
                </h3>

                {/* Divider + issuer */}
                <p className="mt-auto pt-3 border-t border-border text-xs font-mono text-muted">
                  issuer: {cert.issuer}
                </p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
