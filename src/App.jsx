import React, { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { profile } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { useReducedMotion } from './hooks/useReducedMotion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Cursor } from './components/effects/Cursor';
import NeonGlyphs from './components/effects/NeonGlyphs';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Pipeline } from './sections/Pipeline';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Education } from './sections/Education';
import { Skills } from './sections/Skills';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') return attr;
  }
  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: light)').matches
  ) {
    return 'light';
  }
  return 'dark';
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [scrollProgress, setScrollProgress] = useState(0);
  const reducedMotion = useReducedMotion();

  const navIds = useMemo(() => profile.nav.map((item) => item.id), []);
  const activeSection = useActiveSection(navIds);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(progress);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'user'}>
      <div className="relative min-h-screen flex flex-col">
        {/* Full-Page Interactive NeonGlyphs Background */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none"
        >
          <NeonGlyphs
            colors={
              theme === 'light'
                ? ['#0F9F8A', '#6D4AFF', '#12141B', '#0B7A6A', '#6D4AFF']
                : ['#5EEAD4', '#A78BFA', '#E8EAF0', '#5EEAD4', '#A78BFA']
            }
            cellSize={16}
            depth={12}
            tilt={25}
            turn={0}
            perspective={60}
            sway={0.5}
            density={0.1}
            speed={0.15}
            trails={0.25}
            glow={0.75}
            scramble={0.5}
            brightness={0.9}
            fade={0.75}
            aberration={0.5}
            opacity={theme === 'light' ? 0.12 : 0.14}
            lightMode={theme === 'light'}
            paused={reducedMotion}
            mouseInteraction={!reducedMotion}
            burstOnClick={!reducedMotion}
          />
        </div>

        {/* Accessibility Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-accent focus:text-[#0A0B0F] focus:font-medium focus:text-sm"
        >
          Skip to main content
        </a>

        <Cursor />

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main
          id="main-content"
          className="relative z-10 flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-10"
        >
          <Hero theme={theme} />

          {/* Forward-Pass Neural Spine on Desktop (lg+) */}
          <div className="relative lg:pl-10">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-0 bottom-0 left-0 w-px bg-border/80"
            >
              <div
                className="w-full bg-gradient-to-b from-accent via-accent to-accent-2 transition-[height] duration-100"
                style={{ height: `${Math.round(scrollProgress * 1000) / 10}%` }}
              />
            </div>

            <About />
            <Pipeline />
            <Projects />
            <Experience />
            <Education />
            <Skills />
            <Certifications />
            <Contact />
          </div>
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
