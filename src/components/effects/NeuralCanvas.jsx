import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const LAYER_COUNTS = [4, 6, 5, 3];

/**
 * Animated 4-layer feedforward neural network canvas background.
 * Pauses when tab is hidden and renders a static frame when reduced motion is enabled.
 */
export function NeuralCanvas({ theme }) {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animationId = 0;
    let isHidden = document.hidden;

    const pointer = { x: -9999, y: -9999, active: false };
    let nodes = [];
    let edges = [];
    let signals = [];

    const readThemeColors = () => {
      const styles = getComputedStyle(document.documentElement);
      return {
        accent: styles.getPropertyValue('--accent').trim() || '#5EEAD4',
        accent2: styles.getPropertyValue('--accent-2').trim() || '#A78BFA',
        muted: styles.getPropertyValue('--muted').trim() || '#8B90A0',
      };
    };

    let colors = readThemeColors();

    const buildNetwork = () => {
      nodes = [];
      edges = [];
      signals = [];

      const padX = width * 0.1;
      const usableW = width - padX * 2;
      const padY = height * 0.16;
      const usableH = height - padY * 2;

      const layers = LAYER_COUNTS.map((count, layerIdx) => {
        const x = padX + (usableW * layerIdx) / (LAYER_COUNTS.length - 1);
        const layerNodes = [];
        for (let i = 0; i < count; i += 1) {
          const step = count === 1 ? 0.5 : i / (count - 1);
          const jitterY = ((layerIdx * 17 + i * 29) % 11) - 5;
          const y = padY + step * usableH + jitterY;
          const node = {
            x,
            y,
            layerIdx,
            phase: (layerIdx * 1.1 + i * 0.7) % (Math.PI * 2),
            radius: layerIdx === 0 || layerIdx === LAYER_COUNTS.length - 1 ? 4.2 : 3.6,
          };
          layerNodes.push(node);
          nodes.push(node);
        }
        return layerNodes;
      });

      for (let l = 0; l < layers.length - 1; l += 1) {
        const fromLayer = layers[l];
        const toLayer = layers[l + 1];
        fromLayer.forEach((a, i) => {
          toLayer.forEach((b, j) => {
            // Connect each node to nearest 3-4 neighbors for clean editorial density
            if (Math.abs(i / fromLayer.length - j / toLayer.length) < 0.58) {
              const edge = { from: a, to: b };
              edges.push(edge);
            }
          });
        });
      }

      // Create travelling signals along a subset of edges
      const signalCount = Math.min(18, Math.max(8, Math.floor(edges.length * 0.32)));
      for (let s = 0; s < signalCount; s += 1) {
        const edgeIndex = (s * 7) % edges.length;
        signals.push({
          edgeIndex,
          progress: (s / signalCount) % 1,
          speed: 0.0032 + (s % 4) * 0.0007,
          useSecondary: s % 5 === 0,
        });
      }
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      colors = readThemeColors();
      buildNetwork();
    };

    const drawFrame = (timeMs) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.0014;

      // Draw edges
      ctx.lineWidth = 1;
      for (let i = 0; i < edges.length; i += 1) {
        const { from, to } = edges[i];
        const midX = (from.x + to.x) * 0.5;
        const midY = (from.y + to.y) * 0.5;
        const dist = pointer.active
          ? Math.hypot(midX - pointer.x, midY - pointer.y)
          : 9999;
        const boost = dist < 140 ? (1 - dist / 140) * 0.28 : 0;

        ctx.strokeStyle = colors.muted;
        ctx.globalAlpha = 0.16 + boost;
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
      }

      // Update and draw travelling signals
      if (!reducedMotion) {
        for (let i = 0; i < signals.length; i += 1) {
          const sig = signals[i];
          sig.progress += sig.speed;
          if (sig.progress >= 1) {
            sig.progress = 0;
            sig.edgeIndex = (sig.edgeIndex + 3) % edges.length;
          }

          const edge = edges[sig.edgeIndex];
          if (!edge) continue;
          const x = edge.from.x + (edge.to.x - edge.from.x) * sig.progress;
          const y = edge.from.y + (edge.to.y - edge.from.y) * sig.progress;

          ctx.globalAlpha = 0.85;
          ctx.fillStyle = sig.useSecondary ? colors.accent2 : colors.accent;
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = 0.22;
          ctx.beginPath();
          ctx.arc(x, y, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        const pulse = reducedMotion ? 0.5 : (Math.sin(t + node.phase) + 1) * 0.5;
        const dist = pointer.active
          ? Math.hypot(node.x - pointer.x, node.y - pointer.y)
          : 9999;
        const nearBoost = dist < 150 ? 1 - dist / 150 : 0;

        // Outer soft halo
        ctx.globalAlpha = 0.12 + pulse * 0.12 + nearBoost * 0.28;
        ctx.fillStyle = colors.accent;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + 4.5 + nearBoost * 3, 0, Math.PI * 2);
        ctx.fill();

        // Core node
        ctx.globalAlpha = 0.55 + pulse * 0.25 + nearBoost * 0.2;
        ctx.fillStyle = colors.accent;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius + nearBoost * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    };

    const loop = (timeMs) => {
      if (isHidden || reducedMotion) return;
      drawFrame(timeMs);
      animationId = requestAnimationFrame(loop);
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !reducedMotion) {
        cancelAnimationFrame(animationId);
        animationId = requestAnimationFrame(loop);
      } else if (isHidden) {
        cancelAnimationFrame(animationId);
      }
    };

    const handlePointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    drawFrame(0);

    if (!reducedMotion && !isHidden) {
      animationId = requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [reducedMotion, theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
    />
  );
}
