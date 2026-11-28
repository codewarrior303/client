'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Tag, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { Equipment } from '@/types';
import { useAuth } from '@/context/AuthContext';

interface EquipmentCardProps {
  equipment: Equipment;
}

export default function EquipmentCard({ equipment }: EquipmentCardProps) {
  const { user } = useAuth();
  const router = useRouter();

  const isAvailable = equipment.availableQuantity > 0;

  const handleViewDetails = () => {
    if (!user) {
      router.push(`/login?redirect=/equipment/${equipment._id}`);
    } else {
      router.push(`/equipment/${equipment._id}`);
    }
  };

  return (
    <div className="group flex flex-col h-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      {/* Uniform Image Container */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
        <img
          src={equipment.image}
          alt={equipment.name}
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 backdrop-blur-sm px-3 py-1 text-xs font-medium text-white">
            <Tag className="h-3 w-3 text-amber-400" />
            {equipment.category}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          {isAvailable ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/90 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-white">
              <CheckCircle2 className="h-3 w-3" />
              Available
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-600/90 backdrop-blur-sm px-2.5 py-1 text-xs font-semibold text-white">
              <XCircle className="h-3 w-3" />
              Unavailable
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 mb-1.5">
          {equipment.name}
        </h3>

        <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mb-4">
          <MapPin className="h-4 w-4 text-amber-600 shrink-0" />
          <span className="truncate">{equipment.location}</span>
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
          <div>
            <span className="text-xl font-extrabold text-slate-900 dark:text-white">
              ${equipment.rentalPrice}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {' '}
              / {equipment.rentalType}
            </span>
          </div>

          <button onClick={handleViewDetails} className="btn-primary py-2 px-4 text-xs">
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
