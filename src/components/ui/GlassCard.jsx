import React from 'react';
import SpotlightCard from '../effects/SpotlightCard';

/**
 * Editorial card surface powered by SpotlightCard for every section card
 * (Hero loss curve card remains standalone), preserving inner padding and flex layout.
 */
export function GlassCard({
  children,
  className = '',
  tiltStrength: _tiltStrength,
  radius: _radius,
  enableTilt: _enableTilt,
  intro: _intro,
  ...rest
}) {
  const hasCustomPadding = /(?:^|\s)(?:[a-z]+:)?p(?:x|y|t|r|b|l)?-(?:\d+|\[[^\]]+\])/.test(
    className
  );
  const defaultPadding = hasCustomPadding ? '' : 'p-6 md:p-7';

  return (
    <SpotlightCard
      intensity={0.08}
      spotlightSize={260}
      softness={0.75}
      shape="circle"
      borderGlow={0.55}
      proximity={80}
      smoothing={0.3}
      grain={0}
      ambient={false}
      flare
      className={`backdrop-blur-md rounded-2xl transition-transform duration-200 hover:-translate-y-0.5 ${defaultPadding} ${className}`.trim()}
      {...rest}
    >
      <div className="relative z-10 flex flex-col flex-1 h-full">{children}</div>
    </SpotlightCard>
  );
}
