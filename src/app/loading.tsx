import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-4">
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800">
        <Loader2 className="h-8 w-8 animate-spin text-amber-600" />
      </div>
      <div className="text-center">
        <p className="text-base font-semibold text-slate-900 dark:text-white">
          Loading EquipGrid...
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Preparing equipment inventory and workspace
        </p>
      </div>
    </div>
  );
}
