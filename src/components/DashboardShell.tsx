'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  CalendarClock,
  Heart,
  UserCircle,
  Users,
  ClipboardList,
  Menu,
  X,
} from 'lucide-react';

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getNavItems = (): NavItem[] => {
    if (user?.role === 'Admin') {
      return [
        { href: '/dashboard/admin', label: 'Analytics', icon: LayoutDashboard },
        { href: '/dashboard/admin/users', label: 'All Users', icon: Users },
        { href: '/dashboard/admin/equipment', label: 'All Equipment', icon: Package },
        { href: '/dashboard/admin/rentals', label: 'All Rentals', icon: ClipboardList },
        { href: '/dashboard/profile', label: 'My Profile', icon: UserCircle },
      ];
    }
    if (user?.role === 'Owner') {
      return [
        { href: '/dashboard/owner', label: 'Analytics', icon: LayoutDashboard },
        { href: '/dashboard/owner/add-equipment', label: 'Add Equipment', icon: PlusCircle },
        { href: '/dashboard/owner/my-equipment', label: 'My Equipment', icon: Package },
        { href: '/dashboard/owner/rentals', label: 'My Rentals', icon: CalendarClock },
        { href: '/dashboard/profile', label: 'My Profile', icon: UserCircle },
      ];
    }
    return [
      { href: '/dashboard/customer/rentals', label: 'My Rentals', icon: CalendarClock },
      { href: '/dashboard/customer/favorites', label: 'Favorites', icon: Heart },
      { href: '/dashboard/profile', label: 'Profile', icon: UserCircle },
    ];
  };

  const navItems = getNavItems();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex min-h-[calc(100vh-73px)] w-full overflow-x-clip bg-slate-50 dark:bg-slate-950">
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:flex w-72 shrink-0 flex-col border-r transition-[border-color] duration-300 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 ${
        scrolled 
          ? 'border-slate-200/60 dark:border-slate-800/60 shadow-sm' 
          : 'border-slate-200 dark:border-slate-800'
      }`}>
        {/* User Profile Summary */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3.5 transition-[background-color,border-color] duration-300"
          >
            <img
              src={user.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80'}
              alt={user.name}
              className="h-11 w-11 rounded-full object-cover shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
              <span className="inline-block rounded-full bg-amber-100 dark:bg-amber-950 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                {user.role}
              </span>
            </div>
          </motion.div>
        )}

        <nav className="space-y-1.5 flex-1">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors outline-none duration-200 ${
                  active
                    ? 'bg-amber-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                onMouseEnter={() => setSidebarOpen(!sidebarOpen)}
              >
                <item.icon className="text-amber-600 shrink-0" />
                <span className="transition-transform duration-200">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className={`flex-1 min-w-0 flex flex-col ${
        scrolled 
          ? 'pt-8' 
          : 'pt-4'
      }`}>
        {/* Mobile/Tablet Dashboard Header */}
        <div className={`lg:hidden flex items-center justify-between border-b transition-[border-color,background-color] duration-300 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 ${scrolled ? 'bg-white/80 dark:bg-slate-950/80' : ''}`}>
          <div className="flex items-center gap-2.5">
            {user && (
              <img
                src={user.photo || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80'}
                alt={user.name}
                className="h-8 w-8 rounded-full object-cover flex-shrink-0 transition-[opacity] duration-200 ${scrolled ? 'opacity-50' : ''}"
              />
            )}
            <span className="text-sm font-bold text-slate-900 dark:text-white transition-[color] duration-200 ${scrolled ? 'text-slate-500 dark:text-slate-400' : ''}">
              {user?.role} Dashboard
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`rounded-lg border border-slate-200 dark:border-slate-700 px-3 ${scrolled ? 'p-1.5' : 'p-2'} text-slate-600 dark:text-slate-300 transition-[background-color,border-color,transform] duration-200 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-90 outline-none`}
          >
            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile/Tablet Nav Drawer */}
        {sidebarOpen && (
          <div className="lg:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors outline-none duration-200 ${
                    active
                      ? 'bg-amber-600 text-white'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  <span className="transition-transform duration-200">{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}

        <div className="flex-1 p-4 sm:p-6 lg:p-8 outline-none">{children}</div>
      </div>
    </div>
  );
}