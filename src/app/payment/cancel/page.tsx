import React from 'react';
import Link from 'next/link';
import { XCircle, ArrowLeft } from 'lucide-react';

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto flex min-h-[65vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center shadow-sm space-y-5">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-600">
          <XCircle className="h-9 w-9" />
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
          Payment Cancelled
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Your Stripe checkout session was cancelled and you have not been charged.
        </p>
        <Link href="/equipment" className="btn-primary w-full">
          <ArrowLeft className="h-4 w-4" />
          Return to Equipment Catalog
        </Link>
      </div>
    </div>
  );
}
