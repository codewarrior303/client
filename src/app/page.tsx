'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  HardHat,
  Camera,
  Truck,
  Tractor,
  Cpu,
  Music,
  ShieldCheck,
  DollarSign,
  Clock,
  Lock,
  Star,
  CheckCircle2,
  Search,
  CalendarCheck,
  CreditCard,
} from 'lucide-react';
import { Equipment } from '@/types';
import { apiFetch } from '@/lib/api';
import EquipmentCard from '@/components/EquipmentCard';

const CATEGORIES = [
  {
    name: 'Construction Equipment',
    icon: HardHat,
    desc: 'Excavators, scissor lifts, compactors & jobsite power.',
    color: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400',
  },
  {
    name: 'Photography Equipment',
    icon: Camera,
    desc: '8K cinema cameras, G-Master lenses, lighting & gimbals.',
    color: 'bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400',
  },
  {
    name: 'Vehicles & Transportation',
    icon: Truck,
    desc: 'Cargo vans, utility trailers, box trucks & fleet haulers.',
    color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400',
  },
  {
    name: 'Agriculture Equipment',
    icon: Tractor,
    desc: 'Utility tractors, harvesters, augers & irrigation gear.',
    color: 'bg-lime-100 text-lime-700 dark:bg-lime-950 dark:text-lime-400',
  },
  {
    name: 'Electronics',
    icon: Cpu,
    desc: 'Portable power stations, field servers, drones & test gear.',
    color: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-400',
  },
  {
    name: 'Event Equipment',
    icon: Music,
    desc: 'Line array PA systems, marquee tents, staging & LEDs.',
    color: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400',
  },
];

const REVIEWS = [
  {
    name: 'Daniel Carter',
    role: 'Site Superintendent',
    rating: 5,
    comment:
      'Booked a Cat 308 mini excavator in Austin in under five minutes. Verified owner, spotless machine, and transparent daily pricing.',
  },
  {
    name: 'Sofia Alvarez',
    role: 'Commercial Director',
    rating: 5,
    comment:
      'The RED V-RAPTOR package arrived fully charged with every cable labeled. Stripe checkout and instant confirmation saved our shoot.',
  },
  {
    name: 'Liam O’Connor',
    role: 'Event Producer',
    rating: 5,
    comment:
      'Rented QSC PA systems and a 40x60 marquee tent for our outdoor summit. Everything was delivered on time and in mint condition.',
  },
  {
    name: 'Priya Nair',
    role: 'Fleet Operations Lead',
    rating: 4,
    comment:
      'As an equipment owner, the analytics dashboard lets us track monthly earnings and active rentals effortlessly.',
  },
];

export default function HomePage() {
  const [featured, setFeatured] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ success: boolean; data: Equipment[] }>('/equipment/featured')
      .then((res) => setFeatured(res.data || []))
      .catch(() => setFeatured([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-24 pb-20">
      {/* 1. Banner Section */}
      <section className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(245,158,11,0.18),_transparent_55%)]" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
                Verified Equipment Rental Marketplace
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                Rent Pro-Grade Gear <span className="text-amber-500">On Demand.</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
                EquipGrid connects contractors, creators, and teams with verified equipment owners. Browse transparent daily, weekly, or monthly rates and book securely with Stripe.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link href="/equipment" className="btn-primary px-6 py-3 text-base">
                  Browse All Equipment
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-6 py-3 text-base font-semibold text-white hover:bg-slate-700 transition-colors"
                >
                  List Your Equipment
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-800 max-w-lg">
                <div>
                  <p className="text-2xl font-extrabold text-white">500+</p>
                  <p className="text-xs text-slate-400">Verified Machines</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white">99.4%</p>
                  <p className="text-xs text-slate-400">On-Time Handover</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold text-white">100%</p>
                  <p className="text-xs text-slate-400">Stripe Protected</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1000&q=80"
                  alt="Heavy construction equipment ready for rent"
                  className="h-[360px] sm:h-[420px] w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800 p-4 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                      Instant Booking
                    </p>
                    <p className="text-sm font-bold text-white">
                      Insured Fleet &bull; Flexible Terms
                    </p>
                  </div>
                  <span className="rounded-xl bg-emerald-600/20 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-400">
                    Live Availability
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Featured Equipment Section (6 items via MongoDB .limit(6)) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              Top Picks
            </span>
            <h2 className="section-heading">Featured Equipment</h2>
            <p className="section-subheading">
              Approved, high-demand machinery and production gear ready for immediate dispatch.
            </p>
          </div>
          <Link href="/equipment" className="btn-secondary shrink-0">
            View All Equipment
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 animate-pulse"
              />
            ))}
          </div>
        ) : featured.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {featured.map((item) => (
              <EquipmentCard key={item._id} equipment={item} />
            ))}
          </motion.div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center">
            <p className="text-slate-600 dark:text-slate-400">
              No featured equipment available yet. Start the backend server &amp; run the seed script to populate listings.
            </p>
          </div>
        )}
      </section>

      {/* 3. Categories Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            Browse By Industry
          </span>
          <h2 className="section-heading">Equipment Categories</h2>
          <p className="section-subheading mx-auto">
            Find specialized tools and heavy-duty assets tailored to your exact project workflow.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/equipment?category=${encodeURIComponent(cat.name)}`}
              className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-amber-500/60 hover:shadow-md transition-all flex items-start gap-4"
            >
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl shrink-0 ${cat.color}`}>
                <cat.icon className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-slate-900 dark:text-white group-hover:text-amber-600 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cat.desc}
                </p>
              </div>
            </Link>
          ))}
        </motion.div>
      </section>

      {/* 4. Extra Section 1: How It Works */}
      <section className="bg-slate-100/80 dark:bg-slate-900/60 py-20 border-y border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
              3-Step Workflow
            </span>
            <h2 className="section-heading">How It Works</h2>
            <p className="section-subheading mx-auto">
              Book verified equipment in minutes with real-time availability and instant confirmation.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Search,
                step: '1. Search & Compare',
                desc: 'Filter by category, location, rental period, and budget to find the right machine.',
              },
              {
                icon: CalendarCheck,
                step: '2. Reserve Your Dates',
                desc: 'Choose your start/end dates and quantity with automatic transparent cost calculation.',
              },
              {
                icon: CreditCard,
                step: '3. Pay & Dispatch',
                desc: 'Checkout securely via Stripe and coordinate pickup or delivery directly with the owner.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-7 shadow-sm"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-600 text-white">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  {item.step}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. Why Choose Us Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            The EquipGrid Advantage
          </span>
          <h2 className="section-heading">Why Choose Us</h2>
          <p className="section-subheading mx-auto">
            Built for reliability, cost efficiency, and complete peace of mind on every rental.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: DollarSign,
              title: 'Affordable Rental Prices',
              desc: 'Competitive daily, weekly, and monthly rates directly from local fleet owners.',
            },
            {
              icon: ShieldCheck,
              title: 'Verified Equipment Owners',
              desc: 'Every listing is reviewed and approved by our admin team before going live.',
            },
            {
              icon: Clock,
              title: 'Flexible Rental Periods',
              desc: 'Rent for a single day, a full week, or multi-month commercial projects.',
            },
            {
              icon: Lock,
              title: 'Secure Stripe Payments',
              desc: 'PCI-compliant Stripe Checkout with instant receipts and transaction records.',
            },
          ].map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600">
                <benefit.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Extra Section 2: Trusted Equipment Owners CTA */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 text-white p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <span className="inline-block rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-amber-400">
              For Equipment Owners
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Turn Idle Machinery Into Steady Monthly Revenue
            </h2>
            <p className="text-slate-300 text-sm md:text-base max-w-2xl leading-relaxed">
              List your equipment in minutes, track bookings and earnings in real time, and get paid automatically after every confirmed Stripe checkout.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-sm text-slate-300">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Owner Analytics Dashboard
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Admin-Verified Listings
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Automated Status Updates
              </span>
            </div>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link href="/register" className="btn-primary px-7 py-3.5 text-base">
              Become an Owner
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Customer Reviews Section (At least 4 reviews) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            Testimonials
          </span>
          <h2 className="section-heading">Customer Reviews</h2>
          <p className="section-subheading mx-auto">
            Hear from contractors, filmmakers, and event teams who rely on EquipGrid.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-4 w-4 ${
                        idx < review.rating
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300 dark:text-slate-700'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <p className="text-sm font-bold text-slate-900 dark:text-white">{review.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{review.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </section>
    </div>
  );
}
