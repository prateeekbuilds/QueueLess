import React, { useEffect, useState } from 'react';
import { BellRing, Users, Clock } from 'lucide-react';

const MY_TOKEN = 46;
const START = 41;

/**
 * Animated sample of what a customer sees on their phone.
 * Purely illustrative: it loops through a fake queue.
 */
export default function LiveTicket() {
  const [serving, setServing] = useState(START);

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    const id = setInterval(() => {
      setServing((s) => (s >= MY_TOKEN ? START : s + 1));
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const called = serving >= MY_TOKEN;
  const ahead = Math.max(MY_TOKEN - serving - 1, 0);
  const wait = (ahead + 1) * 3;
  const progress = Math.round(((serving - START) / (MY_TOKEN - START)) * 100);

  return (
    <div className="relative mx-auto w-full max-w-[340px]">
      {/* floating chips */}
      <div
        className="hidden sm:flex absolute -left-14 top-10 z-20 items-center gap-2 rounded-2xl bg-white border-2 border-gray-900 shadow-pop-sm px-3.5 py-2.5 animate-float-slow"
        style={{ '--r': '-4deg' }}
      >
        <span className="w-8 h-8 rounded-lg bg-brand-500 text-white flex items-center justify-center">
          <BellRing className="w-4 h-4" />
        </span>
        <div className="leading-tight">
          <p className="text-xs font-bold text-gray-900">Almost your turn</p>
          <p className="text-[11px] text-gray-500">2 people ahead</p>
        </div>
      </div>

      <div
        className="hidden sm:flex absolute -right-10 bottom-24 z-20 items-center gap-2 rounded-full bg-signal-400 border-2 border-gray-900 shadow-pop-sm px-3.5 py-2 animate-float"
        style={{ '--r': '3deg' }}
      >
        <span className="w-2 h-2 rounded-full bg-gray-900 animate-pulse" />
        <span className="text-xs font-bold text-gray-900">No app needed</span>
      </div>

      {/* phone */}
      <div className="relative rounded-[2.5rem] bg-gray-900 p-3 shadow-lift border-2 border-gray-900">
        <div className="rounded-[2rem] bg-gray-100 p-4 pb-5 overflow-hidden" style={{ '--ticket-bg': '#F4F0E8' }}>
          <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-gray-300" />

          <div className="flex items-center justify-between px-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-500">City Dental Clinic</p>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-gray-900">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
          </div>

          <div className="ticket mt-3 rounded-3xl border-2 border-gray-900 px-5 pt-5 pb-6" style={{ '--cut': '58%' }}>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">Your token</p>
            <p className="font-mono font-bold text-6xl text-gray-900 leading-none mt-1">#{MY_TOKEN}</p>

            <div className="mt-[3.25rem] pt-4 border-t-2 border-dashed border-gray-300">
              {called ? (
                <div className="rounded-xl bg-brand-500 text-white px-4 py-3 text-center animate-pop" key="called">
                  <p className="font-display font-extrabold text-xl leading-none">It's your turn!</p>
                  <p className="text-xs text-white/85 mt-1">Head to counter 2</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-gray-100 p-3">
                      <p className="flex items-center gap-1 text-[11px] font-semibold text-gray-500">
                        <Users className="w-3 h-3" /> Ahead
                      </p>
                      <p key={ahead} className="font-display font-extrabold text-2xl text-gray-900 animate-tick">
                        {ahead}
                      </p>
                    </div>
                    <div className="rounded-xl bg-gray-100 p-3">
                      <p className="flex items-center gap-1 text-[11px] font-semibold text-gray-500">
                        <Clock className="w-3 h-3" /> Wait
                      </p>
                      <p key={wait} className="font-display font-extrabold text-2xl text-gray-900 animate-tick">
                        ~{wait}m
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-gray-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-500 transition-all duration-700"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          <p className="mt-3 text-center text-xs font-semibold text-gray-500">
            Now serving <span className="font-mono text-gray-900">#{Math.min(serving, MY_TOKEN)}</span>
          </p>
        </div>
      </div>

      <p className="mt-4 text-center text-[11px] font-medium text-gray-400">Live preview, sample data</p>
    </div>
  );
}
