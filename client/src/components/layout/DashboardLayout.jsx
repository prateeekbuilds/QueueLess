import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Sidebar from './Sidebar';
import { useSocket } from '../../context/SocketContext';
import Badge from '../common/Badge';

export default function DashboardLayout({ children, title, subtitle, actions }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { isConnected } = useSocket();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="hidden lg:flex lg:shrink-0">
        <Sidebar />
      </div>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-gray-950/60 backdrop-blur-sm"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative z-10 w-64 max-w-xs flex-1">
            <Sidebar onClose={() => setMobileSidebarOpen(false)} />
          </div>
          <div className="shrink-0 w-14">
            <button
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close menu"
              className="mt-4 ml-2 p-2 rounded-lg text-white hover:bg-white/10"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-[68px] bg-gray-50/90 backdrop-blur border-b border-gray-900/10 px-4 sm:px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-4 min-w-0">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 -ml-2 rounded-lg text-gray-900 hover:bg-gray-900/5"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              {title && (
                <h1 className="text-xl font-extrabold text-gray-900 truncate font-display tracking-tight">
                  {title}
                </h1>
              )}
              {subtitle && <p className="text-xs text-gray-500 hidden sm:block truncate">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant={isConnected ? 'live' : 'default'} dot size="md">
              <span className="hidden sm:inline">{isConnected ? 'Live' : 'Connecting'}</span>
              <span className="sm:hidden">{isConnected ? 'Live' : '...'}</span>
            </Badge>
            {actions}
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
