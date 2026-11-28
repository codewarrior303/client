import React from 'react';
import Link from 'next/link';
import { Search, CalendarCheck, CreditCard, PackageCheck, ArrowRight } from 'lucide-react';

export default function HowItWorksPage() {
  const steps = [
    {
      step: '01',
      icon: Search,
      title: 'Search & Filter Gear',
      desc: 'Browse verified equipment across 6 categories. Filter by location, rental type, price range, and real-time availability.',
    },
    {
      step: '02',
      icon: CalendarCheck,
      title: 'Select Dates & Quantity',
      desc: 'Pick your rental start and end dates, specify required units, and review the transparent total cost.',
    },
    {
      step: '03',
      icon: CreditCard,
      title: 'Pay Securely via Stripe',
      desc: 'Complete checkout with Stripe-encrypted card processing. Your booking is confirmed automatically upon payment.',
    },
    {
      step: '04',
      icon: PackageCheck,
      title: 'Receive & Return',
      desc: 'Coordinate delivery or pickup with the verified owner, complete your project, and track status from your dashboard.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-block rounded-full bg-amber-100 dark:bg-amber-950 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
          Simple Process
        </span>
        <h1 className="section-heading">How EquipGrid Works</h1>
        <p className="section-subheading mx-auto">
          From discovery to delivery, renting professional equipment takes minutes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s) => (
          <div
            key={s.step}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600">
                <s.icon className="h-6 w-6" />
              </div>
              <span className="text-2xl font-extrabold text-slate-200 dark:text-slate-800">
                {s.step}
              </span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{s.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link href="/equipment" className="btn-primary">
          Browse All Equipment <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
