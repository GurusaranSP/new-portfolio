import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, Send, Terminal } from 'lucide-react';
import { profile } from '../data/profile';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { SectionHeader } from '../components/layout/SectionHeader';
import { GlassCard } from '../components/ui/GlassCard';

/**
 * Layer 08 Contact section featuring a terminal contact card with copy-to-clipboard
 * toasts, social links, and a prefilled mailto inquiry form.
 */
export function Contact() {
  const reducedMotion = useReducedMotion();
  const [copiedId, setCopiedId] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleCopy = async (id, value) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } catch {
      setCopiedId(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formState.name || 'Recruiter / Collaborator'}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${profile.identity.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-24 scroll-mt-20">
      <SectionHeader
        layer={profile.contact.layer}
        title={profile.contact.title}
        subtitle={profile.contact.subtitle}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Terminal Card + Social Row */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-5"
        >
          <GlassCard className="p-0 overflow-hidden">
            {/* Terminal Window Header */}
            <div className="px-5 py-3.5 border-b border-border bg-surface-2/80 flex items-center justify-between">
              <div className="flex items-center gap-2 font-mono text-xs text-muted">
                <Terminal className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
                <span>{profile.contact.terminalTitle}</span>
              </div>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="w-2.5 h-2.5 rounded-full bg-border" />
                <span className="w-2.5 h-2.5 rounded-full bg-accent/60" />
              </div>
            </div>

            {/* Terminal Commands */}
            <div className="p-5 sm:p-6 space-y-3">
              {profile.contact.commands.map((cmd) => {
                const isCopied = copiedId === cmd.id;
                return (
                  <div
                    key={cmd.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-bg/60 px-4 py-3"
                  >
                    <p className="font-mono text-xs sm:text-sm text-text break-all">
                      <span className="text-accent-text select-none">$ </span>
                      <span className="text-muted">contact {cmd.flag} </span>
                      <span>{cmd.display}</span>
                    </p>

                    <button
                      type="button"
                      onClick={() => handleCopy(cmd.id, cmd.copyValue)}
                      aria-label={`Copy ${cmd.id} to clipboard`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-lg border border-border bg-surface text-xs font-mono text-muted hover:text-text hover:border-accent/40 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-accent-text" aria-hidden="true" />
                          <span className="text-accent-text">copied ✓</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span className="hidden sm:inline">copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Social Icon Row */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={profile.identity.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-border bg-surface/90 text-sm text-muted hover:text-text hover:border-accent/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Github className="w-4 h-4 text-accent-text" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={profile.identity.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-border bg-surface/90 text-sm text-muted hover:text-text hover:border-accent/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Linkedin className="w-4 h-4 text-accent-text" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.identity.email}`}
              aria-label="Email Guru Saran"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-border bg-surface/90 text-sm text-muted hover:text-text hover:border-accent/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <Mail className="w-4 h-4 text-accent-text" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </motion.div>

        {/* Right: Prefilled Mailto Form */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <GlassCard>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-xs font-mono text-muted mb-2 block"
                >
                  name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="Your name"
                  className="w-full min-h-[44px] rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="text-xs font-mono text-muted mb-2 block"
                >
                  email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="you@company.com"
                  className="w-full min-h-[44px] rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="text-xs font-mono text-muted mb-2 block"
                >
                  message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share details about an internship, role, or project..."
                  className="w-full min-h-[140px] rounded-xl border border-border bg-bg/60 px-4 py-3 text-sm text-text placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/30 outline-none resize-y"
                />
              </div>

              <button
                type="submit"
                className="w-full min-h-[44px] px-5 py-3 rounded-xl bg-accent text-[#0A0B0F] font-medium text-sm inline-flex items-center justify-center gap-2 transition-[filter] duration-200 hover:brightness-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Send via Email Client</span>
              </button>
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
