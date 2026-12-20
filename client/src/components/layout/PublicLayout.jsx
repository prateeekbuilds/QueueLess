import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Logo from '../common/Logo';

export default function PublicLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1">{children}</main>

      <footer className="relative overflow-hidden bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 relative z-10">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10">
            <div className="max-w-xs">
              <Logo textClass="text-white" tone="light" />
              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                Digital queues for places that are tired of crowded waiting rooms.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-16 gap-y-3 text-sm">
              <a href="/#features" className="hover:text-white transition-colors">Features</a>
              <Link to="/login" className="hover:text-white transition-colors">Sign in</Link>
              <a href="/#how-it-works" className="hover:text-white transition-colors">How it works</a>
              <Link to="/register" className="hover:text-white transition-colors">Create account</Link>
              <a href="/#faq" className="hover:text-white transition-colors">FAQ</a>
            </div>
          </div>

          <p className="mt-12 pt-6 border-t border-white/10 text-xs text-gray-500">
            &copy; {new Date().getFullYear()} QueueLess. Built so nobody has to stand in line.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-10 sm:-bottom-16 left-1/2 -translate-x-1/2 font-display font-extrabold text-[22vw] leading-none tracking-tighter text-white/[0.04] whitespace-nowrap"
        >
          QueueLess
        </div>
      </footer>
    </div>
  );
}
