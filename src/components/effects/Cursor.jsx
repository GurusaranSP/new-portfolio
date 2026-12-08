import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Subtle ambient radial glow that follows pointer movement on desktop pointer:fine devices.
 */
export function Cursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const glowRef = useRef(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false);
      return undefined;
    }

    const mq = window.matchMedia('(pointer: fine)');
    const check = () => setEnabled(mq.matches && window.innerWidth >= 1024);
    check();

    window.addEventListener('resize', check);
    if (mq.addEventListener) {
      mq.addEventListener('change', check);
    }

    return () => {
      window.removeEventListener('resize', check);
      if (mq.removeEventListener) {
        mq.removeEventListener('change', check);
      }
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return undefined;

    let targetX = -500;
    let targetY = -500;
    let currentX = -500;
    let currentY = -500;
    let visible = false;
    let rafId = 0;

    const onMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      visible = true;
    };

    const onLeave = () => {
      visible = false;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 180}px, ${currentY - 180}px, 0)`;
        glowRef.current.style.opacity = visible ? '1' : '0';
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-30 w-[360px] h-[360px] rounded-full opacity-0 transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(circle, color-mix(in oklab, var(--accent) 7%, transparent) 0%, transparent 68%)',
      }}
    />
  );
}
