'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Equipment } from '@/types';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import {
  MapPin,
  Tag,
  Heart,
  Calendar,
  ShieldCheck,
  Layers,
  CheckCircle2,
  X,
  Loader2,
  CreditCard,
  ArrowLeft,
} from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

function calculateUnits(start: string, end: string, rentalType: string): number {
  if (!start || !end) return 1;
  const s = new Date(start);
  const e = new Date(end);
  if (isNaN(s.getTime()) || isNaN(e.getTime()) || e <= s) return 0;
  const days = Math.max(1, Math.ceil((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24)));
  if (rentalType === 'Weekly') return Math.max(1, Math.ceil(days / 7));
  if (rentalType === 'Monthly') return Math.max(1, Math.ceil(days / 30));
  return days;
}

function EquipmentDetailsContent() {
  const params = useParams();
  const id = String(params.id);
  const router = useRouter();
  const { user } = useAuth();

  const [equipment, setEquipment] = useState<Equipment | null>(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favLoading, setFavLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Booking form state
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [contactNumber, setContactNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [submittingBooking, setSubmittingBooking] = useState(false);

  useEffect(() => {
    apiFetch<{ success: boolean; data: Equipment }>(`/equipment/${id}`)
      .then((res) => {
        setEquipment(res.data);
        setIsFavorite(Boolean(res.data.isFavorite));
      })
      .catch((err) => {
        toast.error(err.message || 'Failed to load equipment details');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const units = useMemo(
    () => (equipment ? calculateUnits(startDate, endDate, equipment.rentalType) : 0),
    [startDate, endDate, equipment]
  );

  const totalAmount = useMemo(() => {
    if (!equipment || units <= 0) return 0;
    return Number((units * equipment.rentalPrice * quantity).toFixed(2));
  }, [equipment, units, quantity]);

  const handleToggleFavorite = async () => {
    if (!equipment) return;
    if (user?.role !== 'Customer') {
      toast.error('Only Customer accounts can save favorites');
      return;
    }
    setFavLoading(true);
    try {
      if (isFavorite) {
        await apiFetch(`/favorites/${equipment._id}`, { method: 'DELETE' });
        setIsFavorite(false);
        toast.success('Removed from favorites');
      } else {
        await apiFetch(`/favorites/${equipment._id}`, { method: 'POST' });
        setIsFavorite(true);
        toast.success('Added to favorites');
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to update favorites');
    } finally {
      setFavLoading(false);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!equipment) return;

    if (units <= 0) {
      toast.error('End date must be after start date');
      return;
    }
    if (quantity > equipment.availableQuantity) {
      toast.error(`Only ${equipment.availableQuantity} unit(s) available`);
      return;
    }

    setSubmittingBooking(true);
    try {
      const res = await apiFetch<{ success: boolean; checkoutUrl: string }>('/bookings/checkout', {
        method: 'POST',
        body: JSON.stringify({
          equipmentId: equipment._id,
          startDate,
          endDate,
          quantity,
          contactNumber,
          deliveryAddress,
          additionalNotes,
        }),
      });

      if (res.checkoutUrl) {
        window.location.href = res.checkoutUrl;
      } else {
        toast.error('Stripe checkout URL not received');
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to initiate Stripe checkout');
    } finally {
      setSubmittingBooking(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="h-[480px] rounded-3xl bg-slate-100 dark:bg-slate-900 animate-pulse" />
      </div>
    );
  }

  if (!equipment) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-bold">Equipment Not Found</h1>
        <Link href="/equipment" className="btn-primary">
          Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-amber-600 cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Equipment
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Image & Terms */}
        <div className="lg:col-span-7 space-y-6">
          <div className="overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
            <img
              src={equipment.image}
              alt={equipment.name}
              className="h-[340px] sm:h-[440px] w-full object-cover"
            />
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Description</h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {equipment.description}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-amber-600" />
              Rental Terms &amp; Conditions
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {equipment.terms}
            </p>
          </div>
        </div>

        {/* Right: Specs, Owner & Actions */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 shadow-sm space-y-6">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-950 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber-400">
                <Tag className="h-3.5 w-3.5" />
                {equipment.category}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {equipment.name}
              </h1>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <MapPin className="h-4 w-4 text-amber-600" />
                <span>{equipment.location}</span>
              </div>
            </div>

            <div className="flex items-baseline gap-2 border-y border-slate-100 dark:border-slate-800 py-4">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
                ${equipment.rentalPrice}
              </span>
              <span className="text-sm font-medium text-slate-500">/ {equipment.rentalType}</span>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">Available Qty</p>
                <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                  <Layers className="h-4 w-4 text-amber-600" />
                  {equipment.availableQuantity} unit(s)
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">Condition</p>
                <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mt-0.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  {equipment.condition}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">Brand</p>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">{equipment.brand}</p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3.5">
                <p className="text-xs text-slate-500 dark:text-slate-400">Model</p>
                <p className="font-bold text-slate-900 dark:text-white mt-0.5">{equipment.model}</p>
              </div>
            </div>

            {/* Owner Card */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
              <img
                src={
                  equipment.ownerPhoto ||
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80'
                }
                alt={equipment.ownerName}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">
                  Verified Owner
                </p>
                <p className="font-bold text-slate-900 dark:text-white truncate">
                  {equipment.ownerName}
                </p>
                <p className="text-xs text-slate-500 truncate">{equipment.ownerEmail}</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  if (user?.role !== 'Customer') {
                    toast.error('Please sign in as a Customer to book equipment');
                    return;
                  }
                  setModalOpen(true);
                }}
                disabled={equipment.availableQuantity <= 0}
                className="btn-primary flex-1 py-3"
              >
                <Calendar className="h-4 w-4" />
                {equipment.availableQuantity > 0 ? 'Book Now' : 'Out of Stock'}
              </button>

              <button
                onClick={handleToggleFavorite}
                disabled={favLoading}
                className={`btn-secondary py-3 px-4 ${
                  isFavorite ? 'border-rose-300 bg-rose-50 text-rose-600 dark:bg-rose-950/40' : ''
                }`}
              >
                <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
                {isFavorite ? 'Saved' : 'Favorite'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                Book {equipment.name}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                    Rental Start Date
                  </label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                    Rental End Date
                  </label>
                  <input
                    type="date"
                    required
                    min={startDate || new Date().toISOString().split('T')[0]}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                    Required Quantity (Max {equipment.availableQuantity})
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={equipment.availableQuantity}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                    Contact Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={contactNumber}
                    onChange={(e) => setContactNumber(e.target.value)}
                    placeholder="+1 555 123 4567"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                  Delivery Address
                </label>
                <input
                  type="text"
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="123 Jobsite Way, Austin, TX"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-500 mb-1">
                  Additional Notes
                </label>
                <textarea
                  rows={2}
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="Gate code, preferred delivery window, etc."
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3.5 py-2 text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              {/* Price Summary */}
              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 p-4 space-y-1.5 text-sm">
                <div className="flex justify-between text-slate-600 dark:text-slate-400">
                  <span>
                    Rate (${equipment.rentalPrice} / {equipment.rentalType}) &times; {units} unit(s) &times; {quantity} qty
                  </span>
                  <span>${totalAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900 dark:text-white pt-1 border-t border-slate-200 dark:border-slate-700">
                  <span>Total Rental Amount</span>
                  <span className="text-amber-600">${totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <button type="submit" disabled={submittingBooking} className="btn-primary w-full py-3">
                {submittingBooking ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CreditCard className="h-4 w-4" />
                )}
                Proceed to Stripe Checkout
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function EquipmentDetailsPage() {
  return (
    <ProtectedRoute>
      <EquipmentDetailsContent />
    </ProtectedRoute>
  );
}
