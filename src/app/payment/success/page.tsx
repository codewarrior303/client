'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { apiFetch } from '@/lib/api';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Booking } from '@/types';
import { CheckCircle2, Loader2, ArrowRight, AlertCircle } from 'lucide-react';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError('Missing Stripe session ID');
      setLoading(false);
      return;
    }

    apiFetch<{ success: boolean; booking: Booking }>('/bookings/verify-payment', {
      method: 'POST',
      body: JSON.stringify({ sessionId }),
    })
      .then((res) => setBooking(res.booking))
      .catch((err) => setError(err.message || 'Failed to verify payment'))
      .finally(() => setLoading(false));
  }, [sessionId]);

  if (loading) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-md flex-col items-center justify-center gap-3 px-4 text-center">
        <Loader2 className="h-10 w-10 animate-spin text-amber-600" />
        <p className="font-semibold">Confirming your Stripe payment...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
        <AlertCircle className="h-12 w-12 text-rose-500" />
        <h1 className="text-2xl font-bold">Payment Verification Issue</h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">{error}</p>
        <Link href="/dashboard/customer/rentals" className="btn-primary">
          View My Rentals
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg items-center px-4 py-12">
      <div className="w-full rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center shadow-sm space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment Successful!
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Your rental booking for <strong>{booking?.equipmentName}</strong> is confirmed and your transaction has been recorded.
        </p>

        {booking && (
          <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-4 text-left text-sm space-y-1.5">
            <div className="flex justify-between">
              <span className="text-slate-500">Total Paid</span>
              <span className="font-bold text-emerald-600">${booking.totalAmount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Quantity</span>
              <span className="font-semibold">{booking.quantity} unit(s)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Booking Status</span>
              <span className="font-semibold text-amber-600">{booking.bookingStatus}</span>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link href="/dashboard/customer/rentals" className="btn-primary flex-1">
            Go to My Rentals
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/equipment" className="btn-secondary flex-1">
            Browse More Gear
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <ProtectedRoute>
      <Suspense fallback={<div className="min-h-[60vh]" />}>
        <PaymentSuccessContent />
      </Suspense>
    </ProtectedRoute>
  );
}
