'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardShell from '@/components/DashboardShell';
import { FavoriteItem } from '@/types';
import { apiFetch } from '@/lib/api';
import { Eye, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

function CustomerFavoritesContent() {
  const [favorites, setFavorites] = useState<FavoriteItem[]>([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = () => {
    setLoading(true);
    apiFetch<{ success: boolean; data: FavoriteItem[] }>('/favorites')
      .then((res) => setFavorites(res.data || []))
      .catch(() => setFavorites([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleRemove = async (equipmentId: string) => {
    try {
      await apiFetch(`/favorites/${equipmentId}`, { method: 'DELETE' });
      setFavorites((prev) => prev.filter((f) => f.equipmentId !== equipmentId));
      toast.success('Removed from favorites');
    } catch (err: any) {
      toast.error(err.message || 'Failed to remove favorite');
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Saved Favorites
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Equipment items you saved for quick access and booking
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Equipment</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Location</th>
                <th className="px-5 py-3.5">Rental Rate</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                    Loading favorites...
                  </td>
                </tr>
              ) : favorites.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-slate-500">
                    No favorite equipment saved yet.
                  </td>
                </tr>
              ) : (
                favorites.map((fav) => (
                  <tr key={fav._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {fav.equipment.name}
                    </td>
                    <td className="px-5 py-4">{fav.equipment.category}</td>
                    <td className="px-5 py-4">{fav.equipment.location}</td>
                    <td className="px-5 py-4 font-bold">
                      ${fav.equipment.rentalPrice} / {fav.equipment.rentalType}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/equipment/${fav.equipment._id}`}
                          className="btn-secondary py-1.5 px-3 text-xs"
                        >
                          <Eye className="h-3.5 w-3.5" /> View Details
                        </Link>
                        <button
                          onClick={() => handleRemove(fav.equipment._id)}
                          className="inline-flex items-center gap-1 rounded-xl bg-rose-50 dark:bg-rose-950/50 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      </div>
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

export default function CustomerFavoritesPage() {
  return (
    <ProtectedRoute allowedRoles={['Customer']}>
      <CustomerFavoritesContent />
    </ProtectedRoute>
  );
}
