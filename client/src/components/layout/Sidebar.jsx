import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
  LogOut,
  PlusCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import clsx from 'clsx';
import Logo from '../common/Logo';

export default function Sidebar({ onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const isBusinessAdmin = user?.role === 'BUSINESS_ADMIN' || user?.role === 'PLATFORM_ADMIN';
  const isStaff = user?.role === 'STAFF';

  const navItems = [
    { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard, visible: isBusinessAdmin || isStaff },
    { name: 'New queue', to: '/dashboard/queues/new', icon: PlusCircle, visible: isBusinessAdmin },
    { name: 'Staff', to: '/dashboard/staff', icon: Users, visible: isBusinessAdmin },
    { name: 'Analytics', to: '/dashboard/analytics', icon: BarChart3, visible: isBusinessAdmin || isStaff },
    { name: 'Settings', to: '/dashboard/settings', icon: Settings, visible: isBusinessAdmin },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className="w-64 h-full bg-gray-900 text-gray-300 flex flex-col">
      <div className="h-[68px] px-5 flex items-center border-b border-white/10">
        <NavLink to="/" aria-label="QueueLess home">
          <Logo textClass="text-white" tone="light" markClass="w-8 h-8" />
        </NavLink>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
          Workspace
        </div>

        {navItems
          .filter((item) => item.visible)
          .map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/dashboard'}
                onClick={onClose}
                className={({ isActive }) =>
                  clsx(
                    'group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150',
                    isActive
                      ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  )
                }
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3 p-2 rounded-xl bg-white/5">
          <div className="w-9 h-9 rounded-lg bg-signal-400 text-gray-900 flex items-center justify-center font-display font-extrabold text-sm">
            {user?.name ? user.name.slice(0, 2).toUpperCase() : 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">{user?.name || 'User'}</p>
            <p className="text-[11px] text-gray-400 truncate capitalize">
              {user?.role?.replace('_', ' ').toLowerCase()}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-gray-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
