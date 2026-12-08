import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { Button } from '../components/ui/Button';
import { LossCurve } from '../components/effects/LossCurve';

/**
 * Layer 00 Hero section featuring neural canvas background, typed eyebrow,
 * rotating role titles, primary CTAs, and live-drawn loss curve card.
 */
export function Hero({ theme }) {
  const reducedMotion = useReducedMotion();
  const fullEyebrow = profile.hero.eyebrow;

  const [typedLength, setTypedLength] = useState(() =>
    reducedMotion ? fullEyebrow.length : 0
  );
  const [roleIndex, setRoleIndex] = useState(0);

  // Type out eyebrow once on mount unless reduced motion is active
  useEffect(() => {
    if (reducedMotion) {
      setTypedLength(fullEyebrow.length);
      return undefined;
    }

    if (typedLength >= fullEyebrow.length) return undefined;

    const timer = window.setTimeout(() => {
      setTypedLength((prev) => prev + 1);
    }, 34);

    return () => window.clearTimeout(timer);
  }, [typedLength, fullEyebrow.length, reducedMotion]);

  // Rotate role phrases smoothly
  useEffect(() => {
    if (reducedMotion || profile.hero.roles.length <= 1) return undefined;

    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.hero.roles.length);
    }, 3000);

    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const currentRole = profile.hero.roles[reducedMotion ? 0 : roleIndex];

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center py-14 sm:py-20 overflow-x-clip"
    >
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-accent-text tracking-wide">
              {profile.hero.layer}
            </span>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-surface/80 text-xs text-muted">
              <MapPin className="w-3.5 h-3.5 text-accent-text shrink-0" aria-hidden="true" />
              <span>{profile.identity.location}</span>
            </span>
          </div>

          {/* Typed Eyebrow */}
          <p className="font-mono text-sm sm:text-base text-accent-text min-h-[1.5rem]">
            <span>{fullEyebrow.slice(0, typedLength)}</span>
            {!reducedMotion && typedLength < fullEyebrow.length && (
              <span
                aria-hidden="true"
                className="inline-block w-2 h-4 ml-0.5 align-middle bg-accent animate-pulse"
              />
            )}
          </p>

          {/* Main Heading */}
          <h1 className="font-heading font-bold text-text text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.04] tracking-[-0.025em] break-words">
            {profile.identity.name}
          </h1>

          {/* Rotating Role Line */}
          <div className="min-h-[2.25rem] flex items-center">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentRole}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-base sm:text-lg text-text/90"
              >
                <span className="text-accent-2 mr-2" aria-hidden="true">
                  ::
                </span>
                {currentRole}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="text-base sm:text-[17px] text-muted max-w-xl leading-relaxed">
            {profile.hero.subcopy}
          </p>

          {/* Primary Actions + Social Icons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button href="#projects" variant="primary" icon={ArrowDownRight} iconPosition="right">
              {profile.hero.primaryCta}
            </Button>

            <Button
              href={profile.identity.resumeUrl}
              download="Guru_Saran_Resume.pdf"
              variant="ghost"
              icon={Download}
            >
              {profile.hero.secondaryCta}
            </Button>

            <div className="flex items-center gap-2 ml-0 sm:ml-2">
              <a
                href={profile.identity.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="w-11 h-11 inline-flex items-center justify-center rounded-xl border border-border bg-surface/70 text-muted hover:text-text hover:border-accent/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={profile.identity.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="w-11 h-11 inline-flex items-center justify-center rounded-xl border border-border bg-surface/70 text-muted hover:text-text hover:border-accent/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.identity.email}`}
                aria-label="Send email"
                className="w-11 h-11 inline-flex items-center justify-center rounded-xl border border-border bg-surface/70 text-muted hover:text-text hover:border-accent/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Training Run Loss Curve */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="flex justify-end mb-2">
            <span className="font-mono text-[11px] text-muted/80">
              tensor_shape: {profile.hero.tensorBadge}
            </span>
          </div>
          <LossCurve data={profile.hero.trainingCard} />
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="relative z-10 mt-12 flex justify-center">
        <a
          href="#about"
          aria-label="Scroll to About section"
          className="inline-flex flex-col items-center gap-2 p-2 rounded-xl text-muted hover:text-accent-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span className="w-6 h-10 rounded-full border border-border flex items-start justify-center p-1.5 bg-surface/60">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-scroll-dot" />
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase">
            forward_pass
          </span>
        </a>
      </div>
    </section>
  );
}
