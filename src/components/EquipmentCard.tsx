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
    const url = `/equipment/${equipment._id}`;
    if (!user) {
      router.push(`/login?redirect=${url}`);
    } else {
      router.push(url);
    }
  };

  return (
    <div className="group flex flex-col h-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-black/50 hover:-translate-y-1.5 transition-[transform,box-shadow,border-color] duration-300">
      {/* Image Container */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0">
        <img
          src={equipment.image}
          alt={equipment.name || 'Equipment listing'}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="badge-amber bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm shadow-sm border-none px-2.5 py-1">
            <Tag className="h-3 w-3" />
            {equipment.category}
          </span>
        </div>

        {/* Availability Overlay */}
        <div className="absolute top-4 right-4">
          {isAvailable ? (
            <span className="badge-emerald bg-emerald-600/90 backdrop-blur-sm text-white border-none px-2.5 py-1">
              <CheckCircle2 className="h-3 w-3" />
              Available
            </span>
          ) : (
            <span className="badge-rose bg-rose-600/90 backdrop-blur-sm text-white border-none px-2.5 py-1">
              <XCircle className="h-3 w-3" />
              Unavailable
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1 mb-2 group-hover:text-amber-600 transition-colors">
          {equipment.name}
        </h3>

        <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 mb-6">
          <MapPin className="h-4 w-4 text-amber-600 shrink-0" />
          <span className="truncate">{equipment.location}</span>
        </div>

        {/* Price & Action */}
        <div className="mt-auto pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight">
              ${equipment.rentalPrice}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Per {equipment.rentalType}
            </span>
          </div>

          <button 
            onClick={handleViewDetails} 
            className="btn-primary py-2 px-4 text-xs h-9"
          >
            Details
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
