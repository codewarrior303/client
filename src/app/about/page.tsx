import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Users, Award, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-16">
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-block rounded-full bg-amber-100 dark:bg-amber-950 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          About EquipGrid
        </span>
        <h1 className="section-heading">Powering Projects Without Ownership Overhead</h1>
        <p className="section-subheading mx-auto">
          EquipGrid connects verified equipment owners with contractors, filmmakers, event producers, and agricultural teams through transparent pricing and Stripe-secured bookings.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: ShieldCheck,
            title: 'Verified Fleet & Owners',
            desc: 'Every listed machine and gear kit undergoes admin review before appearing on the marketplace.',
          },
          {
            icon: Users,
            title: 'Built for Owners & Renters',
            desc: 'Dedicated dashboards with real-time revenue analytics, booking status tracking, and favorite lists.',
          },
          {
            icon: Award,
            title: 'Transparent Pricing',
            desc: 'Clear daily, weekly, and monthly rates with instant total calculation and zero hidden fees.',
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-sm"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600">
              <item.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="rounded-3xl bg-slate-900 text-white p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Ready to rent or list equipment?</h2>
          <p className="text-slate-300 text-sm md:text-base">
            Join thousands of professionals already managing rentals on EquipGrid.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link href="/equipment" className="btn-primary">
            Explore Catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
