'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X, Sun, Moon, LayoutDashboard, LogOut, Wrench } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { user, logout, loading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/equipment', label: 'Marketplace' },
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  const getDashboardHref = () => {
    if (!user) return '/dashboard';
    if (user.role === 'Admin') return '/dashboard/admin';
    if (user.role === 'Owner') return '/dashboard/owner';
    return '/dashboard/customer/rentals';
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Signed out successfully');
    setMobileOpen(false);
    router.push('/');
  };

  return (
    <header 
      className={`sticky top-0 z-50 transition-[padding,background-color,border-color,box-shadow] duration-300 border-b ${
        scrolled 
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl py-2.5 border-slate-200/60 dark:border-slate-800/60 shadow-sm' 
          : 'bg-white dark:bg-slate-950 py-4 border-slate-200 dark:border-slate-800'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group outline-none">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600 text-white shadow-sm group-hover:bg-amber-700 transition-[background-color,transform] duration-200 group-active:scale-90">
            <Wrench className="h-5 w-5" />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Equip<span className="text-amber-600">Grid</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-200 outline-none hover:text-slate-900 dark:hover:text-white ${
                  active
                    ? 'text-amber-600 dark:text-amber-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {link.label}
                {active && (
                  <motion.div 
                    layoutId="nav-active"
                    className="absolute -bottom-1.5 left-0 right-0 h-0.5 bg-amber-600 dark:bg-amber-500 rounded-full"
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-[background-color,border-color,transform] duration-200 cursor-pointer active:scale-90 outline-none focus-visible:ring-2 focus-visible:ring-amber-500/50"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>

          {loading ? (
            <div className="h-10 w-28 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800" />
          ) : user ? (
            <div className="flex items-center gap-2.5">
              <Link href={getDashboardHref()} className="btn-secondary px-4 h-10">
                <LayoutDashboard className="h-4 w-4 text-amber-600" />
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn-primary px-4 h-10">
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <Link href="/login" className="btn-secondary px-5 h-10">
                Sign In
              </Link>
              <Link href="/register" className="btn-primary px-5 h-10">
                Join Now
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 active:scale-90 transition-transform"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 active:scale-90 transition-transform"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
          >
            <div className="px-4 py-6 space-y-4">
              <div className="grid grid-cols-1 gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      pathname === link.href
                        ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-3">
                {user ? (
                  <>
                    <Link
                      href={getDashboardHref()}
                      onClick={() => setMobileOpen(false)}
                      className="btn-secondary w-full h-12 justify-center"
                    >
                      <LayoutDashboard className="h-5 w-5 text-amber-600" />
                      Dashboard ({user.role})
                    </Link>
                    <button onClick={handleLogout} className="btn-primary w-full h-12 justify-center">
                      <LogOut className="h-5 w-5" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-secondary w-full h-12 justify-center">
                      Sign In
                    </Link>
                    <Link href="/register" onClick={() => setMobileOpen(false)} className="btn-primary w-full h-12 justify-center">
                      Create Account
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
