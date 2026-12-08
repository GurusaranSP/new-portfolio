import React from 'react';

/**
 * Reusable primary and ghost button supporting links, downloads, and click actions.
 */
export function Button({
  children,
  variant = 'primary',
  href,
  download,
  target,
  rel,
  onClick,
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  className = '',
  ...rest
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg';

  const variantClasses =
    variant === 'primary'
      ? 'bg-accent text-[#0A0B0F] hover:brightness-110 active:scale-[0.99] shadow-sm'
      : 'border border-border bg-surface/60 text-text hover:border-accent/50 hover:bg-surface-2/80 active:scale-[0.99]';

  const classes = `${baseClasses} ${variantClasses} ${className}`.trim();

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={target === '_blank' ? rel || 'noopener noreferrer' : rel}
        onClick={onClick}
        className={classes}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {content}
    </button>
  );
}
