'use client';

import React, { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardShell from '@/components/DashboardShell';
import { AdminAnalytics } from '@/types';
import { apiFetch } from '@/lib/api';
import { Users, Package, CalendarClock, Clock, CheckCircle2, DollarSign } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

function AdminAnalyticsContent() {
  const [analytics, setAnalytics] = useState<AdminAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ success: boolean; data: AdminAnalytics }>('/admin/analytics')
      .then((res) => setAnalytics(res.data))
      .catch(() => setAnalytics(null))
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Total Users', value: analytics?.totalUsers ?? 0, icon: Users, color: 'text-sky-600 bg-sky-100 dark:bg-sky-950' },
    { label: 'Total Equipment', value: analytics?.totalEquipment ?? 0, icon: Package, color: 'text-amber-600 bg-amber-100 dark:bg-amber-950' },
    { label: 'Total Bookings', value: analytics?.totalBookings ?? 0, icon: CalendarClock, color: 'text-indigo-600 bg-indigo-100 dark:bg-indigo-950' },
    { label: 'Pending Approvals', value: analytics?.pendingApprovals ?? 0, icon: Clock, color: 'text-rose-600 bg-rose-100 dark:bg-rose-950' },
    { label: 'Completed Rentals', value: analytics?.completedRentals ?? 0, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-950' },
    { label: 'Total Revenue', value: `$${(analytics?.totalRevenue ?? 0).toFixed(2)}`, icon: DollarSign, color: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-950' },
  ];

  return (
    <DashboardShell>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Admin Platform Analytics
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Real-time metrics across users, equipment inventory, bookings, and Stripe revenue
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {cards.map((c) => (
            <div
              key={c.label}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex items-center justify-between"
            >
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{c.label}</p>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                  {loading ? '...' : c.value}
                </p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${c.color}`}>
                <c.icon className="h-6 w-6" />
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Monthly Booking Volume
            </h2>
            {analytics && analytics.monthlyStats.length > 0 ? (
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={analytics.monthlyStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="bookings" fill="#d97706" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="py-12 text-center text-sm text-slate-500">No monthly booking data yet.</p>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Monthly Revenue ($)
            </h2>
            {analytics && analytics.monthlyStats.length > 0 ? (
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={analytics.monthlyStats}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" fontSize={12} />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Area type="monotone" dataKey="revenue" stroke="#059669" fill="#10b98133" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="py-12 text-center text-sm text-slate-500">No monthly revenue data yet.</p>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

export default function AdminDashboardPage() {
  return (
    <ProtectedRoute allowedRoles={['Admin']}>
      <AdminAnalyticsContent />
    </ProtectedRoute>
  );
}
