import React, { useEffect, useState } from 'react';
import { MapPin, Phone, ExternalLink } from 'lucide-react';
import { StoreService } from '../services/apiServices';
import type { Store } from '../types';

export const StoresPage: React.FC = () => {
  const [stores, setStores] = useState<Store[]>([]);

  useEffect(() => {
    StoreService.list().then(setStores).catch(() => {});
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-black text-orange-950 mb-2 flex items-center gap-2">
        <MapPin size={26} /> Find Our Stores
      </h1>
      <p className="text-xs text-stone-500 mb-8">Visit our flagship kitchen &amp; retail partners.</p>

      <div className="grid sm:grid-cols-2 gap-6">
        {stores.map((s) => (
          <div key={s.id} className="bg-white p-6 rounded-2xl border border-amber-100 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 text-orange-950">
              {s.type || 'Store'}
            </span>
            <h2 className="font-black text-lg text-orange-950">{s.name}</h2>
            <p className="text-xs text-stone-600">{s.address}</p>
            {s.phone && (
              <p className="text-xs text-stone-700 flex items-center gap-1.5">
                <Phone size={13} /> {s.phone}
              </p>
            )}
            {s.googleMapsUrl && (
              <a
                href={s.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold text-orange-900 hover:underline pt-2"
              >
                Open in Google Maps <ExternalLink size={12} />
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
