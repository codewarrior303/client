'use client';

import React, { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardShell from '@/components/DashboardShell';
import { Booking } from '@/types';
import { apiFetch } from '@/lib/api';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

function CustomerRentalsContent() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setLoading(true);
    apiFetch<{
      success: boolean;
      data: Booking[];
      pagination: { totalPages: number };
    }>(`/bookings/my-rentals?page=${page}&limit=8`)
      .then((res) => {
        setBookings(res.data || []);
        setTotalPages(res.pagination?.totalPages || 1);
      })
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">My Rentals</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Track your equipment bookings, payment status, and rental dates
            </p>
          </div>
          <Link href="/equipment" className="btn-primary">
            Rent Equipment
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Equipment Name</th>
                <th className="px-5 py-3.5">Start Date</th>
                <th className="px-5 py-3.5">End Date</th>
                <th className="px-5 py-3.5">Booking Date</th>
                <th className="px-5 py-3.5">Total Amount</th>
                <th className="px-5 py-3.5">Payment Status</th>
                <th className="px-5 py-3.5">Booking Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-slate-500">
                    Loading your rentals...
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-slate-500">
                    No rental bookings found yet.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {b.equipmentName}
                    </td>
                    <td className="px-5 py-4">{new Date(b.startDate).toLocaleDateString()}</td>
                    <td className="px-5 py-4">{new Date(b.endDate).toLocaleDateString()}</td>
                    <td className="px-5 py-4">{new Date(b.createdAt).toLocaleDateString()}</td>
                    <td className="px-5 py-4 font-bold">${b.totalAmount.toFixed(2)}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                          b.paymentStatus === 'paid'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400'
                        }`}
                      >
                        {b.paymentStatus}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-xs font-semibold">
                        {b.bookingStatus}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              aria-label="Previous page"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="btn-secondary py-1.5 px-3 text-xs"
            >
              <ChevronLeft className="h-4 w-4" /> Prev
            </button>
            <span className="text-xs font-medium">
              Page {page} of {totalPages}
            </span>
            <button
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="btn-secondary py-1.5 px-3 text-xs"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

export default function CustomerRentalsPage() {
  return (
    <ProtectedRoute allowedRoles={['Customer']}>
      <CustomerRentalsContent />
    </ProtectedRoute>
  );
}
