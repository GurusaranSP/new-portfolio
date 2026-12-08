import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Animated SVG training loss curve card showing convergence.
 */
export function LossCurve({ data, embedded = false }) {
  const reducedMotion = useReducedMotion();
  const width = 340;
  const height = 160;
  const padLeft = 36;
  const padRight = 14;
  const padTop = 14;
  const padBottom = 28;

  const { linePath, areaPath, lastPoint } = useMemo(() => {
    const pts = data.points || [];
    if (pts.length === 0) {
      return { linePath: '', areaPath: '', lastPoint: { x: padLeft, y: height - padBottom } };
    }

    const innerW = width - padLeft - padRight;
    const innerH = height - padTop - padBottom;

    const coords = pts.map((val, idx) => {
      const x = padLeft + (idx / Math.max(1, pts.length - 1)) * innerW;
      const clamped = Math.max(0, Math.min(1, val));
      const y = padTop + (1 - clamped) * innerH;
      return { x, y };
    });

    // Smooth quadratic polyline through sample points
    let d = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
    for (let i = 1; i < coords.length; i += 1) {
      const prev = coords[i - 1];
      const curr = coords[i];
      const midX = ((prev.x + curr.x) / 2).toFixed(1);
      const midY = ((prev.y + curr.y) / 2).toFixed(1);
      d += ` Q ${prev.x.toFixed(1)} ${prev.y.toFixed(1)}, ${midX} ${midY}`;
    }
    const last = coords[coords.length - 1];
    d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;

    const area = `${d} L ${last.x.toFixed(1)} ${(height - padBottom).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(height - padBottom).toFixed(1)} Z`;

    return { linePath: d, areaPath: area, lastPoint: last };
  }, [data.points]);

  const containerClass = embedded
    ? 'w-full'
    : 'rounded-2xl border border-border bg-surface/90 backdrop-blur-md p-6 shadow-[inset_0_1px_0_0_var(--card-highlight)]';

  return (
    <div className={containerClass}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="font-mono text-xs text-muted">{data.title}</span>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-accent/35 bg-accent/10 font-mono text-[11px] text-accent-text">
          {data.status}
        </span>
      </div>

      {/* SVG Plot */}
      <div className="relative w-full">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label={`Training loss curve converging to ${data.finalLoss}`}
        >
          <defs>
            <linearGradient id="loss-area-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Subtle horizontal grid lines */}
          {[0.25, 0.5, 0.75, 1].map((tick) => {
            const y = padTop + (1 - tick) * (height - padTop - padBottom);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="var(--border)"
                  strokeDasharray="3 4"
                  strokeWidth="1"
                />
                <text
                  x={padLeft - 6}
                  y={y + 3}
                  textAnchor="end"
                  fill="var(--muted)"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {tick.toFixed(1)}
                </text>
              </g>
            );
          })}

          {/* Axes */}
          <line
            x1={padLeft}
            y1={padTop}
            x2={padLeft}
            y2={height - padBottom}
            stroke="var(--border)"
            strokeWidth="1"
          />
          <line
            x1={padLeft}
            y1={height - padBottom}
            x2={width - padRight}
            y2={height - padBottom}
            stroke="var(--border)"
            strokeWidth="1"
          />

          {/* Area fill */}
          {areaPath && (
            <motion.path
              d={areaPath}
              fill="url(#loss-area-gradient)"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            />
          )}

          {/* Animated Curve */}
          {linePath && (
            <motion.path
              d={linePath}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.25"
              strokeLinecap="round"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            />
          )}

          {/* Final point marker */}
          <motion.circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="4"
            fill="var(--accent)"
            initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: reducedMotion ? 0 : 1.2 }}
          />
          <motion.circle
            cx={lastPoint.x}
            cy={lastPoint.y}
            r="8"
            fill="var(--accent)"
            fillOpacity="0.18"
            initial={reducedMotion ? false : { scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: reducedMotion ? 0 : 1.2 }}
          />

          {/* Axis Labels */}
          <text
            x={padLeft + (width - padLeft - padRight) / 2}
            y={height - 6}
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            {data.xLabel}
          </text>
          <text
            x={10}
            y={padTop + (height - padTop - padBottom) / 2}
            textAnchor="middle"
            fill="var(--muted)"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
            transform={`rotate(-90 10 ${padTop + (height - padTop - padBottom) / 2})`}
          >
            {data.yLabel}
          </text>
        </svg>
      </div>

      {/* Footer stats */}
      <div className="mt-3 pt-3 border-t border-border/80 flex items-center justify-between text-xs font-mono">
        <div className="flex items-center gap-3 text-muted">
          <span>
            epochs: <span className="text-text">{data.epochs}</span>
          </span>
          <span>
            batch: <span className="text-text">{data.batchSize}</span>
          </span>
        </div>
        <div>
          <span className="text-muted">final {data.yLabel}: </span>
          <span className="text-accent-text font-medium">{data.finalLoss}</span>
        </div>
      </div>
    </div>
  );
}
