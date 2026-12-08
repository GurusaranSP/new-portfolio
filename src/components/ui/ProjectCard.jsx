import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Database,
  Github,
  Globe,
  Headphones,
} from 'lucide-react';
import { GlassCard } from './GlassCard';
import { MetricChip } from './MetricChip';
import { Tag } from './Tag';

const ICON_MAP = {
  Headphones,
  Globe,
  BookOpen,
  Database,
};

/**
 * Consistent editorial project card with aligned left edge, optional metric chip,
 * readable bullets, uniform tags, and bottom-pinned source footer.
 */
export function ProjectCard({ project }) {
  const Icon = ICON_MAP[project.icon] || Database;

  return (
    <GlassCard className="p-6 md:p-7 flex flex-col w-full h-full">
      {/* Header row: icon tile + category badge */}
      <div className="flex items-start justify-between gap-3">
        <span className="size-11 rounded-xl grid place-items-center bg-accent/10 border border-accent/20 text-accent-text shrink-0">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-mono px-2.5 py-1 rounded-full border border-border text-muted whitespace-nowrap shrink-0">
          {project.category}
        </span>
      </div>

      {/* Title */}
      <h3 className="mt-5 font-heading text-xl md:text-[1.35rem] font-semibold leading-snug text-text text-balance">
        {project.title}
      </h3>

      {/* Subtitle */}
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.hook}
      </p>

      {/* Metric box */}
      {project.metric && (
        <div className="mt-5">
          <MetricChip
            value={project.metric.value}
            suffix={project.metric.suffix}
            label={project.metric.label}
          />
        </div>
      )}

      {/* Bullet list */}
      <ul className="mt-5 space-y-3">
        {project.bullets.map((bullet) => (
          <li
            key={bullet}
            className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-text/90"
          >
            <span
              aria-hidden="true"
              className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      {/* Footer link pinned to bottom */}
      <div className="mt-auto pt-5">
        <div className="pt-4 border-t border-border/80 flex flex-wrap items-center justify-between gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 min-h-[44px] text-sm font-mono text-text hover:text-accent-text transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
          >
            <Github className="size-4 shrink-0" aria-hidden="true" />
            <span>Source Code</span>
            <ArrowUpRight
              className="size-3.5 shrink-0 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          {project.anchorHref && (
            <a
              href={project.anchorHref}
              className="inline-flex items-center min-h-[44px] text-sm font-mono text-accent-text hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            >
              {project.anchorLabel}
            </a>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
