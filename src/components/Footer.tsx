import React from 'react';
import Link from 'next/link';
import { Wrench, Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Mission */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="flex items-center gap-2.5 outline-none group">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-600 text-white shadow-sm transition-transform group-hover:scale-105">
                <Wrench className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Equip<span className="text-amber-600">Grid</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              The premier marketplace for professional-grade equipment rentals. We connect verified owners with contractors and creators to get the job done.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="EquipGrid on X" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:text-amber-600 transition-colors">
                {/* X Logo */}
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" aria-label="EquipGrid on LinkedIn" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:text-amber-600 transition-colors">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" aria-label="EquipGrid on GitHub" className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 hover:text-amber-600 transition-colors">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
              Marketplace
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/equipment" className="hover:text-amber-600 transition-colors">All Equipment</Link></li>
              <li><Link href="/equipment?category=Construction+Equipment" className="hover:text-amber-600 transition-colors">Construction</Link></li>
              <li><Link href="/equipment?category=Photography+Equipment" className="hover:text-amber-600 transition-colors">Photography</Link></li>
              <li><Link href="/equipment?category=Event+Equipment" className="hover:text-amber-600 transition-colors">Events</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
              Resources
            </h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/how-it-works" className="hover:text-amber-600 transition-colors">How It Works</Link></li>
              <li><Link href="/about" className="hover:text-amber-600 transition-colors">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-amber-600 transition-colors">Support Center</Link></li>
              <li><Link href="/register" className="hover:text-amber-600 transition-colors">List Your Gear</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-4 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-900 dark:text-white">
              Contact Us
            </h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-600 shrink-0" />
                <span>450 Fleet Depot Rd, Suite 200, Austin, TX 78701</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-amber-600 shrink-0" />
                <span>+1 (800) 555-0199</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-amber-600 shrink-0" />
                <span>hello@equipgrid.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] font-medium text-slate-400">
          <div className="flex items-center gap-6">
            <p>&copy; {currentYear} EquipGrid Marketplace Inc.</p>
            <Link href="#" className="hover:text-amber-600 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-amber-600 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
