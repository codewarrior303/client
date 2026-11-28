import React from 'react';
import Link from 'next/link';
import { SearchX, Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-950 text-amber-600">
        <SearchX className="h-8 w-8" />
      </div>
      <p className="text-sm font-bold uppercase tracking-widest text-amber-600 mb-1">404 Error</p>
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-3">
        Page Not Found
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
        The equipment listing or page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link href="/" className="btn-primary">
          <Home className="h-4 w-4" />
          Go Home
        </Link>
        <Link href="/equipment" className="btn-secondary">
          Browse Equipment
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
