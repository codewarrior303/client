'use client';

import React, { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardShell from '@/components/DashboardShell';
import { Booking } from '@/types';
import { apiFetch } from '@/lib/api';
import toast from 'react-hot-toast';

function AdminRentalsContent() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch<{ success: boolean; data: Booking[] }>('/admin/rentals')
      .then((res) => setBookings(res.data || []))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id: string, bookingStatus: string) => {
    try {
      await apiFetch(`/bookings/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ bookingStatus }),
      });
      setBookings((prev) =>
        prev.map((b) => (b._id === id ? { ...b, bookingStatus: bookingStatus as any } : b))
      );
      toast.success('Rental status updated');
    } catch (err: any) {
      toast.error(err.message || 'Failed to update status');
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">All Rentals</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monitor and manage all rental bookings across the marketplace
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Customer</th>
                <th className="px-5 py-3.5">Owner</th>
                <th className="px-5 py-3.5">Equipment</th>
                <th className="px-5 py-3.5">Duration</th>
                <th className="px-5 py-3.5">Amount</th>
                <th className="px-5 py-3.5">Payment</th>
                <th className="px-5 py-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-slate-500">
                    Loading rentals...
                  </td>
                </tr>
              ) : bookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-10 text-center text-slate-500">
                    No rental records found.
                  </td>
                </tr>
              ) : (
                bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 text-xs">
                      <p className="font-semibold text-slate-900 dark:text-white">{b.customerName}</p>
                      <p className="text-slate-500">{b.customerEmail}</p>
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <p className="font-semibold text-slate-900 dark:text-white">{b.ownerName}</p>
                      <p className="text-slate-500">{b.ownerEmail}</p>
                    </td>
                    <td className="px-5 py-4 font-medium">{b.equipmentName}</td>
                    <td className="px-5 py-4 text-xs">
                      {new Date(b.startDate).toLocaleDateString()} &rarr;{' '}
                      {new Date(b.endDate).toLocaleDateString()}
                    </td>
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
                      <select
                        value={b.bookingStatus}
                        onChange={(e) => handleStatusChange(b._id, e.target.value)}
                        className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1 text-xs font-semibold"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Confirmed">Confirmed</option>
                        <option value="Active">Active</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardShell>
  );
}

export default function AdminRentalsPage() {
  return (
    <ProtectedRoute allowedRoles={['Admin']}>
      <AdminRentalsContent />
    </ProtectedRoute>
  );
}
