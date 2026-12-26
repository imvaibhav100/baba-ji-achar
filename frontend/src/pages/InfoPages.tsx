import React from 'react';
import { BRAND_CONFIG } from '../constants';

export const AboutPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-6">
    <h1 className="text-3xl font-black text-orange-950">About {BRAND_CONFIG.PARENT_BRAND} ({BRAND_CONFIG.PRODUCT_BRAND})</h1>
    <p className="text-sm text-stone-700 leading-relaxed">
      Rooted in the culinary heritage of {BRAND_CONFIG.PRIMARY_DISTRICT}, {BRAND_CONFIG.PARENT_BRAND} brings 100% homemade pickles, pure desi ghee sweets, and stone-ground spices crafted without artificial preservatives.
    </p>
    <div className="grid sm:grid-cols-2 gap-6 pt-4">
      <div className="bg-white p-6 rounded-2xl border border-amber-100">
        <h2 className="font-black text-lg text-orange-950">{BRAND_CONFIG.FOUNDERS.VANDITA_MISHRA.name}</h2>
        <p className="text-xs text-amber-700 font-bold">{BRAND_CONFIG.FOUNDERS.VANDITA_MISHRA.role}</p>
        <p className="text-xs text-stone-600 mt-2">{BRAND_CONFIG.FOUNDERS.VANDITA_MISHRA.location}</p>
      </div>
      <div className="bg-white p-6 rounded-2xl border border-amber-100">
        <h2 className="font-black text-lg text-orange-950">{BRAND_CONFIG.FOUNDERS.UTKARSH_PANDEY.name}</h2>
        <p className="text-xs text-amber-700 font-bold">{BRAND_CONFIG.FOUNDERS.UTKARSH_PANDEY.role}</p>
        <p className="text-xs text-stone-600 mt-2">{BRAND_CONFIG.FOUNDERS.UTKARSH_PANDEY.location}</p>
      </div>
    </div>
  </div>
);

export const B2BPage: React.FC = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-4">
    <h1 className="text-3xl font-black text-orange-950">Wholesale &amp; B2B Partnerships</h1>
    <p className="text-sm text-stone-700">
      Partner with {BRAND_CONFIG.PARENT_BRAND} for corporate gifting, retail distribution, and bulk festive hampers.
    </p>
    <div className="bg-white p-6 rounded-2xl border border-amber-100 text-sm space-y-2">
      <p><strong>Phone / WhatsApp:</strong> {BRAND_CONFIG.PHONE_DISPLAY}</p>
      <p><strong>Email:</strong> {BRAND_CONFIG.EMAIL}</p>
      <p><strong>Dispatch Hub:</strong> {BRAND_CONFIG.PRIMARY_DISTRICT}, Uttar Pradesh</p>
    </div>
  </div>
);

export const LegalPage: React.FC<{ title: string; body: string }> = ({ title, body }) => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-4">
    <h1 className="text-3xl font-black text-orange-950">{title}</h1>
    <p className="text-sm text-stone-700 leading-relaxed">{body}</p>
    <p className="text-xs text-stone-500">
      For questions, contact {BRAND_CONFIG.COMPANY_LEGAL_NAME} at {BRAND_CONFIG.EMAIL} or {BRAND_CONFIG.PHONE_DISPLAY}.
    </p>
  </div>
);
