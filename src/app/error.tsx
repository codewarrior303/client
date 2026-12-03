'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 dark:bg-rose-950 text-rose-600">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
        Something went wrong
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
        {error.message || 'An unexpected error occurred while loading this page.'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button type="button" aria-label="Retry loading page" onClick={reset} className="btn-primary">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </button>
        <Link href="/" className="btn-secondary">
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
