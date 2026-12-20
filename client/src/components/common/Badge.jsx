import React from 'react';
import clsx from 'clsx';

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className = '',
}) {
  const variantClasses = {
    default: 'bg-gray-100 text-gray-700 ring-gray-500/15',
    primary: 'bg-brand-50 text-brand-700 ring-brand-600/25',
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-600/25',
    warning: 'bg-amber-50 text-amber-800 ring-amber-600/25',
    error: 'bg-rose-50 text-rose-700 ring-rose-600/25',
    info: 'bg-violet-50 text-violet-700 ring-violet-600/20',
    live: 'bg-signal-400 text-gray-900 ring-gray-900/15',
  };

  const dotClasses = {
    default: 'bg-gray-400',
    primary: 'bg-brand-500',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    error: 'bg-rose-500',
    info: 'bg-violet-500',
    live: 'bg-gray-900',
  };

  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2',
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center font-semibold rounded-full ring-1 ring-inset',
        variantClasses[variant] || variantClasses.default,
        sizeClasses[size] || sizeClasses.md,
        className
      )}
    >
      {dot && (
        <span
          className={clsx(
            'w-1.5 h-1.5 rounded-full shrink-0',
            dotClasses[variant] || dotClasses.default
          )}
        />
      )}
      {children}
    </span>
  );
}
