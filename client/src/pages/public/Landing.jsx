import React from 'react';
import { Link } from 'react-router-dom';
import {
  QrCode,
  Zap,
  BarChart3,
  BellRing,
  ArrowRight,
  Users,
  Smartphone,
  Building2,
  Plus,
  Check,
} from 'lucide-react';
import Button from '../../components/common/Button';
import LiveTicket from '../../components/landing/LiveTicket';

const PLACES = [
  'Clinics',
  'Banks',
  'Salons',
  'Restaurants',
  'Government offices',
  'Repair shops',
  'Pharmacies',
  'Colleges',
  'Service centres',
];

const STEPS = [
  {
    n: '01',
    title: 'Scan',
    text: 'Customers scan your QR code with their normal phone camera. Nothing to install.',
  },
  {
    n: '02',
    title: 'Get a token',
    text: 'They enter a name and instantly get a numbered digital token.',
  },
  {
    n: '03',
    title: 'Go live their life',
    text: 'Position and wait time update in real time, so they can grab a coffee instead.',
  },
  {
    n: '04',
    title: 'Get called',
    text: 'Staff tap "Call next". The customer sees it on their phone right away.',
  },
];

const FAQ = [
  {
    q: 'Do my customers need to install an app?',
    a: 'No. They scan a QR code and everything runs in the phone browser.',
  },
  {
    q: 'What if a customer closes the page?',
    a: 'Their token is saved on that device. Opening the same queue link takes them straight back to their place in line.',
  },
  {
    q: 'How do customers know it is their turn?',
    a: 'The page updates live. They can also turn on browser alerts so the phone buzzes when they are almost up.',
  },
  {
    q: 'Can several staff members work one queue?',
    a: 'Yes. Add staff to your business and they can call, serve and skip tokens from their own dashboards.',
  },
  {
    q: 'Does it cost anything to try?',
    a: 'You can create an account and set up your first queue for free.',
  },
];

function Highlight({ children }) {
  return (
    <span className="relative inline-block isolate">
      <span className="absolute inset-x-[-0.12em] bottom-[0.06em] h-[0.42em] -z-10 -rotate-1 rounded-sm bg-signal-400" />
      {children}
    </span>
  );
}

export default function Landing() {
  return (
    <div className="bg-gray-50 overflow-x-clip">
      {/* HERO */}
      <section className="relative bg-dots">
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-24 lg:pb-28 grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-gray-900 bg-white px-3.5 py-1.5 text-xs font-bold text-gray-900 shadow-pop-sm">
              <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
              Virtual queues for real places
            </span>

            <h1 className="mt-7 font-display font-extrabold text-gray-900 text-[2.9rem] sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight">
              Skip the line.
              <br />
              Keep the <Highlight>service.</Highlight>
            </h1>

            <p className="mt-7 text-lg sm:text-xl text-gray-600 max-w-xl leading-relaxed">
              Customers scan a QR code, get a live digital token and wait wherever they like. Your
              team calls the next person with one tap.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link to="/register">
                <Button variant="accent" size="lg" className="w-full sm:w-auto shadow-pop hover:shadow-pop-sm hover:translate-x-[2px] hover:translate-y-[2px] border-2 border-gray-900">
                  Start free
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto border-2 border-gray-900">
                  See how it works
                </Button>
              </a>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-gray-700">
              {['No customer app', 'Live updates', 'Set up in minutes'].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-gray-900 text-signal-400 flex items-center justify-center">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up [animation-delay:150ms]">
            <LiveTicket />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section aria-label="Places that use queues" className="relative -rotate-1 scale-[1.02] bg-gray-900 border-y-2 border-gray-900 py-4 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0" aria-hidden={dup === 1}>
              {PLACES.map((p) => (
                <span key={`${dup}-${p}`} className="flex items-center">
                  <span className="px-7 font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-gray-50">
                    {p}
                  </span>
                  <span className="text-brand-500 text-2xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="py-24 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-600">Why QueueLess</p>
            <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl text-gray-900 leading-[1.02] tracking-tight">
              Everything a busy lobby needs. Nothing it doesn't.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-6 gap-5 md:auto-rows-fr">
            {/* big orange */}
            <div className="md:col-span-3 relative overflow-hidden rounded-3xl border-2 border-gray-900 bg-brand-500 p-8 text-white shadow-pop">
              <QrCode className="w-10 h-10" />
              <h3 className="mt-16 font-display font-extrabold text-3xl leading-tight">
                One QR code. Zero friction.
              </h3>
              <p className="mt-3 text-white/90 max-w-sm leading-relaxed">
                Print it, stick it on the door, put it on your site. Scanning opens the queue instantly in any phone browser.
              </p>
              <QrCode className="absolute -right-8 -bottom-8 w-44 h-44 text-white/15" strokeWidth={1.2} />
            </div>

            {/* ink */}
            <div className="md:col-span-3 relative overflow-hidden rounded-3xl border-2 border-gray-900 bg-gray-900 p-8 text-white shadow-pop">
              <Zap className="w-10 h-10 text-signal-400" />
              <h3 className="mt-16 font-display font-extrabold text-3xl leading-tight">
                Live to the second.
              </h3>
              <p className="mt-3 text-gray-300 max-w-sm leading-relaxed">
                Positions, wait times and calls sync across every phone and staff screen as they happen.
              </p>
              <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full bg-signal-400 text-gray-900 px-3 py-1 text-xs font-bold">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-900 animate-pulse" /> Live
              </div>
            </div>

            <div className="md:col-span-2 rounded-3xl border-2 border-gray-900 bg-signal-400 p-7 shadow-pop">
              <BellRing className="w-8 h-8 text-gray-900" />
              <h3 className="mt-8 font-display font-extrabold text-2xl text-gray-900 leading-tight">Turn alerts</h3>
              <p className="mt-2 text-sm text-gray-800 leading-relaxed">
                Customers can switch on browser alerts and get nudged when they are nearly up.
              </p>
            </div>

            <div className="md:col-span-2 rounded-3xl border-2 border-gray-900 bg-white p-7 shadow-pop">
              <Users className="w-8 h-8 text-brand-600" />
              <h3 className="mt-8 font-display font-extrabold text-2xl text-gray-900 leading-tight">Built for teams</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                Add staff, run multiple queues, and pause or close one with a click.
              </p>
            </div>

            <div className="md:col-span-2 rounded-3xl border-2 border-gray-900 bg-white p-7 shadow-pop">
              <BarChart3 className="w-8 h-8 text-brand-600" />
              <h3 className="mt-8 font-display font-extrabold text-2xl text-gray-900 leading-tight">Know your rush hour</h3>
              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                See peak times, average service time and who was served, all in your own time zone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24 bg-gray-900 text-white scroll-mt-16 relative overflow-hidden">
        <div className="absolute -top-40 right-0 w-[30rem] h-[30rem] rounded-full bg-brand-500/20 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-signal-400">How it works</p>
          <h2 className="mt-3 font-display font-extrabold text-4xl sm:text-5xl leading-[1.02] tracking-tight max-w-2xl">
            Four taps from crowded to calm.
          </h2>

          <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((s) => (
              <li key={s.n} className="relative rounded-3xl border border-white/15 bg-white/[0.04] p-7 hover:bg-white/[0.08] transition-colors">
                <span className="font-mono font-bold text-5xl text-stroke text-brand-400">{s.n}</span>
                <h3 className="mt-6 font-display font-extrabold text-2xl">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TWO SIDES */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl border-2 border-gray-900 bg-white p-9 shadow-pop">
            <span className="w-12 h-12 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center">
              <Smartphone className="w-6 h-6" />
            </span>
            <h3 className="mt-6 font-display font-extrabold text-3xl text-gray-900">For customers</h3>
            <ul className="mt-5 space-y-3 text-gray-600">
              {['See your exact place in line', 'Know roughly how long you will wait', 'Leave the lobby, stay in the queue', 'Rejoin your token any time on the same phone'].map((t) => (
                <li key={t} className="flex gap-3"><Check className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" strokeWidth={3} />{t}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border-2 border-gray-900 bg-brand-500 p-9 text-white shadow-pop">
            <span className="w-12 h-12 rounded-2xl bg-white text-brand-700 flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </span>
            <h3 className="mt-6 font-display font-extrabold text-3xl">For businesses</h3>
            <ul className="mt-5 space-y-3 text-white/90">
              {['Call, serve or skip from one screen', 'Pause a queue when you need a break', 'Print a ready-made QR poster', 'Spot busy hours with built-in analytics'].map((t) => (
                <li key={t} className="flex gap-3"><Check className="w-5 h-5 text-gray-900 shrink-0 mt-0.5" strokeWidth={3} />{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="pb-24 scroll-mt-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-gray-900 tracking-tight">
            Quick answers.
          </h2>
          <div className="mt-10 divide-y-2 divide-gray-900/10 border-y-2 border-gray-900/10">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold text-lg text-gray-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="w-8 h-8 shrink-0 rounded-full border-2 border-gray-900 flex items-center justify-center transition-transform group-open:rotate-45 group-open:bg-brand-500 group-open:text-white">
                    <Plus className="w-4 h-4" />
                  </span>
                </summary>
                <p className="mt-3 text-gray-600 leading-relaxed pr-12">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pb-24">
        <div className="relative max-w-7xl mx-auto overflow-hidden rounded-[2rem] border-2 border-gray-900 bg-gray-900 px-6 py-16 sm:px-14 sm:py-20 text-center shadow-pop">
          <div className="absolute -left-24 -top-24 w-48 h-48 sm:-left-16 sm:-top-16 sm:w-64 sm:h-64 rounded-full bg-brand-500" />
          <div className="absolute -right-24 -bottom-24 w-48 h-48 sm:-right-10 sm:-bottom-20 sm:w-72 sm:h-72 rounded-full bg-signal-400" />
          <div className="relative z-10">
            <h2 className="font-display font-extrabold text-4xl sm:text-6xl text-white leading-[1.02] tracking-tight max-w-3xl mx-auto">
              Give your customers their time back.
            </h2>
            <p className="mt-5 text-gray-300 text-lg max-w-xl mx-auto">
              Create your first virtual queue in a couple of minutes.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
              <Link to="/register">
                <Button variant="accent" size="lg" className="w-full sm:w-auto border-2 border-white">
                  Create your free account
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto border-2 border-white !bg-transparent !text-white hover:!bg-white/10">
                  Sign in
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
