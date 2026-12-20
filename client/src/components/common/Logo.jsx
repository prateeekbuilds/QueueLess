import React from 'react';
import clsx from 'clsx';

/** Ticket-stub mark: three dots = a queue that keeps moving. */
export function LogoMark({ className = 'w-9 h-9', tone = 'dark' }) {
  const bg = tone === 'dark' ? '#1A1713' : '#FAF8F3';
  const dots = tone === 'dark' ? '#1A1713' : '#1A1713';
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="16" fill={bg} />
      <path
        d="M14 22a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v5a5 5 0 0 0 0 10v5a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4v-5a5 5 0 0 0 0-10z"
        fill="#F25C14"
      />
      <circle cx="25" cy="32" r="3" fill={dots} />
      <circle cx="34" cy="32" r="3" fill={dots} />
      <circle cx="43" cy="32" r="3" fill={dots} />
    </svg>
  );
}

export default function Logo({ className = '', textClass = 'text-gray-900', markClass, tone }) {
  return (
    <span className={clsx('inline-flex items-center gap-2.5', className)}>
      <LogoMark className={markClass || 'w-9 h-9'} tone={tone} />
      <span className={clsx('font-display font-extrabold text-xl tracking-tight', textClass)}>
        Queue<span className="text-brand-500">Less</span>
      </span>
    </span>
  );
}
