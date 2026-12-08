import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Database,
  FileCode2,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SectionHeader } from '../components/layout/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';
import { Tag } from '../components/ui/Tag';
import { Button } from '../components/ui/Button';

const TIER_STYLES = {
  source: {
    border: 'border-border',
    activeBorder: 'border-accent/60',
    badge: 'text-muted border-border bg-surface-2',
    dot: 'var(--accent)',
    Icon: Database,
  },
  bronze: {
    border: 'border-bronze/40',
    activeBorder: 'border-bronze',
    badge: 'text-bronze border-bronze/40 bg-bronze/10',
    dot: 'var(--bronze)',
    Icon: Layers,
  },
  silver: {
    border: 'border-silver/40',
    activeBorder: 'border-silver',
    badge: 'text-silver border-silver/40 bg-silver/10',
    dot: 'var(--silver)',
    Icon: Sparkles,
  },
  gold: {
    border: 'border-gold/45',
    activeBorder: 'border-gold',
    badge: 'text-gold border-gold/45 bg-gold/10',
    dot: 'var(--gold)',
    Icon: Activity,
  },
  serving: {
    border: 'border-accent/40',
    activeBorder: 'border-accent',
    badge: 'text-accent-text border-accent/40 bg-accent/10',
    dot: 'var(--accent)',
    Icon: BarChart3,
  },
};

/**
 * Layer 02 Featured Pipeline section showcasing the Databricks Medallion Architecture
 * with interactive stage selection, animated flow particles, and accessible Case Study modal.
 */
export function Pipeline() {
  const reducedMotion = useReducedMotion();
  const [selectedStageId, setSelectedStageId] = useState('bronze');
  const [modalOpen, setModalOpen] = useState(false);

  const modalRef = useRef(null);
  const triggerRef = useRef(null);

  const stages = profile.pipeline.stages;
  const activeStage = stages.find((s) => s.id === selectedStageId) || stages[1];

  // Modal focus trap + Escape close + scroll lock
  useEffect(() => {
    if (!modalOpen) return undefined;

    const prevFocused = document.activeElement;
    document.body.style.overflow = 'hidden';

    const focusModal = () => {
      if (!modalRef.current) return;
      const focusable = modalRef.current.querySelectorAll(
        'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length > 0) {
        focusable[0].focus();
      }
    };

    const rafId = requestAnimationFrame(focusModal);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setModalOpen(false);
        return;
      }
      if (event.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll(
            'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      } else if (triggerRef.current) {
        triggerRef.current.focus();
      }
    };
  }, [modalOpen]);

  return (
    <section id="pipeline" className="py-16 sm:py-24 scroll-mt-20">
      <SectionHeader
        layer={profile.pipeline.layer}
        title={profile.pipeline.title}
        subtitle={profile.pipeline.subtitle}
      />

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <GlassCard tiltStrength={4} className="p-5 sm:p-8">
          {/* Meta row */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-border/80">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs px-2.5 py-1 rounded-full border border-border bg-surface-2 text-text">
                {profile.pipeline.period}
              </span>
              <span className="font-mono text-xs text-muted">
                medallion_architecture
              </span>
            </div>
            <span className="font-mono text-xs text-muted">
              dataset: {profile.pipeline.tensorShape}
            </span>
          </div>

          {/* Interactive Medallion Architecture Diagram (Horizontal >= md, Vertical < md) */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <p className="font-mono text-xs text-muted">
                Hover or tap a stage to inspect pipeline transformations:
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2">
              {stages.map((stage, index) => {
                const style = TIER_STYLES[stage.tier] || TIER_STYLES.source;
                const Icon = style.Icon;
                const isSelected = stage.id === selectedStageId;

                return (
                  <React.Fragment key={stage.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedStageId(stage.id)}
                      onMouseEnter={() => setSelectedStageId(stage.id)}
                      aria-pressed={isSelected}
                      className={`group flex-1 min-h-[44px] text-left rounded-xl border p-3.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isSelected
                          ? `${style.activeBorder} bg-surface-2 shadow-sm`
                          : `${style.border} bg-bg/50 hover:bg-surface-2/60`
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border font-mono text-[11px] ${style.badge}`}
                        >
                          <Icon className="w-3 h-3" aria-hidden="true" />
                          <span>{stage.name}</span>
                        </span>
                        <span className="font-mono text-[10px] text-muted">
                          0{index + 1}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-text">{stage.subtitle}</p>
                      <p className="mt-1 font-mono text-[11px] text-muted">
                        {stage.records}
                      </p>
                    </button>

                    {/* Animated Connector Arrow + Particle */}
                    {index < stages.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="flex items-center justify-center shrink-0 py-1 md:py-0"
                      >
                        {/* Horizontal SVG flow on md+ */}
                        <svg
                          viewBox="0 0 36 16"
                          className="hidden md:block w-8 h-4 overflow-visible"
                        >
                          <line
                            x1="0"
                            y1="8"
                            x2="30"
                            y2="8"
                            stroke="var(--border)"
                            strokeWidth="1.5"
                          />
                          <polyline
                            points="26,4 32,8 26,12"
                            fill="none"
                            stroke="var(--muted)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {!reducedMotion && (
                            <motion.circle
                              r="2.5"
                              cy="8"
                              fill={style.dot}
                              initial={{ cx: 2, opacity: 0.2 }}
                              animate={{ cx: [2, 28], opacity: [0.2, 1, 0.2] }}
                              transition={{
                                duration: 1.6,
                                repeat: Infinity,
                                delay: index * 0.28,
                                ease: 'linear',
                              }}
                            />
                          )}
                        </svg>

                        {/* Vertical SVG flow on mobile */}
                        <svg
                          viewBox="0 0 16 28"
                          className="md:hidden w-4 h-7 overflow-visible"
                        >
                          <line
                            x1="8"
                            y1="0"
                            x2="8"
                            y2="22"
                            stroke="var(--border)"
                            strokeWidth="1.5"
                          />
                          <polyline
                            points="4,18 8,24 12,18"
                            fill="none"
                            stroke="var(--muted)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {!reducedMotion && (
                            <motion.circle
                              r="2.5"
                              cx="8"
                              fill={style.dot}
                              initial={{ cy: 2, opacity: 0.2 }}
                              animate={{ cy: [2, 20], opacity: [0.2, 1, 0.2] }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: index * 0.25,
                                ease: 'linear',
                              }}
                            />
                          )}
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Active Stage Detail Panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStage.id}
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-4 rounded-xl border border-border bg-surface-2/70 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-accent-text font-medium">
                      stage://{activeStage.id}
                    </span>
                    <span className="text-sm font-semibold text-text">
                      {activeStage.name} — {activeStage.subtitle}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-muted">
                    mode: {activeStage.latency}
                  </span>
                </div>
                <p className="text-sm text-muted mb-3">{activeStage.summary}</p>
                <ul className="grid grid-cols-1 md:grid-cols-3 gap-2">
                  {activeStage.operations.map((op) => (
                    <li
                      key={op}
                      className="text-xs text-text/90 bg-bg/50 border border-border/70 rounded-lg px-3 py-2"
                    >
                      {op}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bullet Highlights */}
          <div className="space-y-3 mb-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              pipeline_highlights
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-text/90">
              {profile.pipeline.highlights.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tags & Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-5 border-t border-border/80">
            <div className="flex flex-wrap gap-2">
              {profile.pipeline.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                href={profile.pipeline.githubUrl}
                target="_blank"
                variant="ghost"
                icon={Github}
              >
                GitHub
              </Button>
              <Button
                ref={triggerRef}
                variant="primary"
                icon={FileCode2}
                onClick={() => setModalOpen(true)}
              >
                Case Study
              </Button>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Accessible Case Study Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
              initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
                <div>
                  <p className="font-mono text-xs text-accent-text mb-1">
                    case_study · medallion_lakehouse
                  </p>
                  <h3
                    id="case-study-title"
                    className="font-heading text-xl sm:text-2xl font-semibold text-text"
                  >
                    {profile.pipeline.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close case study modal"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-xl border border-border bg-surface-2 text-muted hover:text-text cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-6 text-sm sm:text-base">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
                    Overview
                  </h4>
                  <p className="text-text/90 leading-relaxed">
                    {profile.pipeline.caseStudy.overview}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
                    Medallion Layer Design
                  </h4>
                  <ul className="space-y-2 text-text/90">
                    {profile.pipeline.caseStudy.architectureNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
                    Predictive Modeling &amp; MLflow
                  </h4>
                  <ul className="space-y-2 text-text/90">
                    {profile.pipeline.caseStudy.mlWorkflow.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted mb-2">
                    Spark Performance Tuning
                  </h4>
                  <ul className="space-y-2 text-text/90">
                    {profile.pipeline.caseStudy.optimizations.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent-2 shrink-0" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex justify-end gap-3">
                <Button
                  href={profile.pipeline.githubUrl}
                  target="_blank"
                  variant="ghost"
                  icon={Github}
                >
                  View Repository
                </Button>
                <Button variant="primary" onClick={() => setModalOpen(false)}>
                  Close
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
