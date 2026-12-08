import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../../data/profile';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Sticky blurred glass navigation bar with active section indicator, theme toggle,
 * resume download CTA, and accessible mobile slide-in drawer.
 */
export function Navbar({ activeSection, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const showAvatar = Boolean(profile.identity.avatar) && !avatarFailed;

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 ${
          scrolled
            ? 'bg-bg/80 backdrop-blur-md border-b border-border/80'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4"
        >
          {/* Left: Monogram / Avatar + Name */}
          <a
            href="#hero"
            className="inline-flex items-center gap-3 rounded-lg py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="w-9 h-9 rounded-lg border border-accent/40 bg-surface-2 flex items-center justify-center overflow-hidden shrink-0">
              {showAvatar ? (
                <img
                  src={profile.identity.avatar}
                  alt={profile.identity.name}
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="font-mono text-sm font-medium text-accent-text">
                  {profile.identity.monogram}
                </span>
              )}
            </span>
            <span className="font-heading text-sm sm:text-base font-semibold text-text truncate">
              {profile.identity.shortName}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {profile.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-3 py-2 rounded-lg text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive
                      ? 'text-accent-text bg-accent/10 font-medium'
                      : 'text-muted hover:text-text hover:bg-surface-2/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              className="w-11 h-11 inline-flex items-center justify-center rounded-xl border border-border bg-surface/70 text-muted hover:text-text hover:border-accent/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={profile.identity.resumeUrl}
              download="Guru_Saran_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-xl border border-border bg-surface/70 text-sm font-medium text-text hover:border-accent/50 hover:bg-surface-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Download className="w-4 h-4 text-accent-text" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-xl border border-border bg-surface/70 text-text hover:border-accent/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Slide-In Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            className="fixed inset-0 z-50 bg-bg/98 backdrop-blur-lg flex flex-col justify-between p-6 md:hidden"
          >
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg border border-accent/40 bg-surface-2 flex items-center justify-center font-mono text-sm font-medium text-accent-text">
                  {profile.identity.monogram}
                </span>
                <span className="font-heading text-base font-semibold text-text">
                  {profile.identity.shortName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded-xl border border-border bg-surface text-text cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-2 my-auto">
              {profile.nav.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    initial={reducedMotion ? false : { opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: reducedMotion ? 0 : idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`flex items-center justify-between min-h-[48px] px-4 py-3 rounded-xl border text-lg font-heading transition-colors ${
                      isActive
                        ? 'border-accent/50 bg-accent/10 text-accent-text'
                        : 'border-border/70 bg-surface/60 text-text hover:border-accent/40'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-muted">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
              <a
                href={profile.identity.resumeUrl}
                download="Guru_Saran_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-3 rounded-xl bg-accent text-[#0A0B0F] font-medium text-sm"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
