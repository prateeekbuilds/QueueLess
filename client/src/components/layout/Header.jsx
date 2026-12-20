import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';
import Logo from '../common/Logo';

const NAV = [
  { label: 'Features', href: '/#features' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'FAQ', href: '/#faq' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const homeFor = user?.role === 'CUSTOMER' ? '/queue-history' : '/dashboard';
  const homeLabel = user?.role === 'CUSTOMER' ? 'My tokens' : 'Dashboard';

  return (
    <header className="sticky top-0 z-40 bg-gray-50/85 backdrop-blur-lg border-b border-gray-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px]">
          <Link to="/" aria-label="QueueLess home">
            <Logo />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-900/5 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <Link to={homeFor}>
                  <Button size="sm" icon={ArrowUpRight}>
                    {homeLabel}
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                >
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="accent" size="sm">
                    Get started free
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 -mr-2 rounded-lg text-gray-900 hover:bg-gray-900/5"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-gray-50 border-t border-gray-900/10 px-4 pt-3 pb-6 space-y-1 animate-fade-up">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-3 text-lg font-display font-bold text-gray-900 rounded-xl hover:bg-gray-900/5"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 flex flex-col gap-2">
            {user ? (
              <>
                <Link to={homeFor} onClick={() => setOpen(false)}>
                  <Button className="w-full">{homeLabel}</Button>
                </Link>
                <Button
                  variant="secondary"
                  className="w-full"
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                >
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)}>
                  <Button variant="secondary" className="w-full">
                    Sign in
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setOpen(false)}>
                  <Button variant="accent" className="w-full">
                    Get started free
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
