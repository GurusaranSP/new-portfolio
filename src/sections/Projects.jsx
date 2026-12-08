import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SectionHeader } from '../components/layout/SectionHeader';
import { ProjectCard } from '../components/ui/ProjectCard';

/**
 * Layer 03 Projects section with category filter tabs and equal-height card grid.
 */
export function Projects() {
  const reducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? profile.projects.items
      : profile.projects.items.filter((item) => item.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-24 scroll-mt-20">
      <SectionHeader
        layer={profile.projects.layer}
        title={profile.projects.title}
        subtitle={profile.projects.subtitle}
      />

      {/* Category Filter Tabs */}
      <div
        role="group"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 mb-8"
      >
        {profile.projects.categories.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={isSelected}
              className={`min-h-[44px] px-4 py-2 rounded-xl border font-mono text-xs sm:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isSelected
                  ? 'border-accent bg-accent text-[#0A0B0F] font-medium'
                  : 'border-border bg-surface/80 text-muted hover:text-text hover:border-accent/40'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive Project Grid */}
      <motion.div
        layout={!reducedMotion}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.4,
                delay: reducedMotion ? 0 : idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
