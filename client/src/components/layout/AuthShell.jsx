import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import Logo from '../common/Logo';

const POINTS = [
  'Customers scan a QR code. No app to install.',
  'Live position and wait time on every phone.',
  'One tap for staff to call the next token.',
];

/** Split-screen frame shared by Login and Register. */
export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-[1.05fr_1fr] bg-gray-50">
      {/* Brand panel */}
      <aside className="hidden lg:flex relative overflow-hidden bg-gray-900 text-white p-12 flex-col justify-between">
        <div className="absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full bg-brand-500/25 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 w-[26rem] h-[26rem] rounded-full bg-signal-400/10 blur-3xl" />

        <Link to="/" className="relative z-10 w-fit">
          <Logo textClass="text-white" tone="light" />
        </Link>

        <div className="relative z-10 max-w-md">
          <h2 className="font-display font-extrabold text-5xl leading-[1.02] tracking-tight">
            Waiting is optional <span className="text-signal-400">now.</span>
          </h2>
          <ul className="mt-8 space-y-4">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-3 text-gray-300">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-signal-400 text-gray-900 flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Tilted token */}
        <div
          className="relative z-10 w-56 rotate-[-5deg] animate-float"
          style={{ '--r': '-5deg', '--ticket-bg': '#1A1713' }}
        >
          <div className="ticket rounded-2xl text-gray-900 p-5 pb-10" style={{ '--cut': '70%' }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Your token</p>
            <p className="font-mono font-bold text-5xl mt-1">#042</p>
            <div className="mt-6 pt-4 border-t-2 border-dashed border-gray-200 flex items-center justify-between text-xs font-semibold">
              <span className="text-gray-500">3 ahead</span>
              <span className="text-brand-600">~9 min</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex flex-col px-4 sm:px-10 py-8">
        <div className="flex items-center justify-between lg:justify-end">
          <Link to="/" className="lg:hidden" aria-label="QueueLess home">
            <Logo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center py-8">
          <div className="w-full max-w-md animate-fade-up">
            <h1 className="font-display font-extrabold text-4xl tracking-tight text-gray-900">{title}</h1>
            {subtitle && <p className="mt-2 text-gray-600">{subtitle}</p>}
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-8 text-sm text-gray-600">{footer}</div>}
          </div>
        </div>
      </main>
    </div>
  );
}
