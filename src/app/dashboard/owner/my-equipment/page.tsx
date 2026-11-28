'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import ProtectedRoute from '@/components/ProtectedRoute';
import DashboardShell from '@/components/DashboardShell';
import { Equipment } from '@/types';
import { apiFetch } from '@/lib/api';
import { Eye, Pencil, Trash2, PlusCircle, X } from 'lucide-react';
import toast from 'react-hot-toast';
import Swal from 'sweetalert2';

function OwnerMyEquipmentContent() {
  const [items, setItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Equipment | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editQty, setEditQty] = useState('');
  const [editLocation, setEditLocation] = useState('');

  const loadItems = () => {
    setLoading(true);
    apiFetch<{ success: boolean; data: Equipment[] }>('/equipment/owner/my-equipment')
      .then((res) => setItems(res.data || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Delete Equipment?',
      text: 'This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      confirmButtonText: 'Yes, delete it',
    });
    if (!result.isConfirmed) return;

    try {
      await apiFetch(`/equipment/${id}`, { method: 'DELETE' });
      setItems((prev) => prev.filter((item) => item._id !== id));
      toast.success('Equipment deleted');
    } catch (err: any) {
      toast.error(err.message || 'Delete failed');
    }
  };

  const openEdit = (item: Equipment) => {
    setEditing(item);
    setEditPrice(String(item.rentalPrice));
    setEditQty(String(item.availableQuantity));
    setEditLocation(item.location);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    try {
      const res = await apiFetch<{ success: boolean; data: Equipment }>(`/equipment/${editing._id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          rentalPrice: Number(editPrice),
          availableQuantity: Number(editQty),
          location: editLocation,
        }),
      });
      setItems((prev) => prev.map((it) => (it._id === editing._id ? res.data : it)));
      setEditing(null);
      toast.success('Equipment updated');
    } catch (err: any) {
      toast.error(err.message || 'Update failed');
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">My Equipment</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Manage your listed inventory, pricing, and approval status
            </p>
          </div>
          <Link href="/dashboard/owner/add-equipment" className="btn-primary">
            <PlusCircle className="h-4 w-4" /> Add Equipment
          </Link>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3.5">Equipment Name</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">Rental Price</th>
                <th className="px-5 py-3.5">Available Qty</th>
                <th className="px-5 py-3.5">Status</th>
                <th className="px-5 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    Loading your equipment...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    You have not listed any equipment yet.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </td>
                    <td className="px-5 py-4">{item.category}</td>
                    <td className="px-5 py-4 font-bold">
                      ${item.rentalPrice} / {item.rentalType}
                    </td>
                    <td className="px-5 py-4">{item.availableQuantity}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.status === 'Approved'
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400'
                            : item.status === 'Rejected'
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-400'
                            : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/equipment/${item._id}`}
                          className="btn-secondary py-1.5 px-2.5 text-xs"
                          title="View Details"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          onClick={() => openEdit(item)}
                          className="btn-secondary py-1.5 px-2.5 text-xs"
                          title="Update"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="rounded-xl bg-rose-50 dark:bg-rose-950/50 p-2 text-rose-600 hover:bg-rose-100 cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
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

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4">
          <form
            onSubmit={handleUpdate}
            className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Update {editing.name}</h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="h-5 w-5 text-slate-400" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                Rental Price ($)
              </label>
              <input
                type="number"
                required
                min="1"
                value={editPrice}
                onChange={(e) => setEditPrice(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                Available Quantity
              </label>
              <input
                type="number"
                required
                min="0"
                value={editQty}
                onChange={(e) => setEditQty(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                Location
              </label>
              <input
                type="text"
                required
                value={editLocation}
                onChange={(e) => setEditLocation(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3.5 py-2 text-sm"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Save Changes
            </button>
          </form>
        </div>
      )}
    </DashboardShell>
  );
}

export default function OwnerMyEquipmentPage() {
  return (
    <ProtectedRoute allowedRoles={['Owner']}>
      <OwnerMyEquipmentContent />
    </ProtectedRoute>
  );
}
