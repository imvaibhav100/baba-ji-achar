import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram } from 'lucide-react';
import { BRAND_CONFIG } from '../constants';
import { NotificationService } from '../services/apiServices';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'done' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await NotificationService.subscribeNewsletter(email.trim());
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer className="bg-orange-950 text-amber-100 mt-16 border-t border-amber-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <img
              src={BRAND_CONFIG.LOGO_URL}
              alt={BRAND_CONFIG.PRODUCT_BRAND}
              className="w-10 h-10 rounded-full object-cover border border-amber-400"
            />
            <div>
              <h3 className="font-black text-lg text-white">{BRAND_CONFIG.PRODUCT_BRAND}</h3>
              <p className="text-xs text-amber-300">{BRAND_CONFIG.PARENT_BRAND}</p>
            </div>
          </div>
          <p className="text-xs text-amber-200/80 leading-relaxed">
            Authentic homemade Indian pickles, pure desi ghee sweets, and traditional spices crafted in{' '}
            {BRAND_CONFIG.PRIMARY_DISTRICT}. {BRAND_CONFIG.DELIVERY_AREA}.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-white text-sm mb-3 uppercase tracking-wider">Explore</h4>
          <ul className="space-y-2 text-xs text-amber-200/90">
            <li><Link to="/shop" className="hover:text-white">All Products</Link></li>
            <li><Link to="/blog" className="hover:text-white">Culinary Blog</Link></li>
            <li><Link to="/track-order" className="hover:text-white">Track Your Order</Link></li>
            <li><Link to="/find-stores" className="hover:text-white">Find Retail Stores</Link></li>
            <li><Link to="/about" className="hover:text-white">About {BRAND_CONFIG.PARENT_BRAND}</Link></li>
            <li><Link to="/b2b" className="hover:text-white">Wholesale &amp; B2B</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white text-sm mb-3 uppercase tracking-wider">Policies &amp; Contact</h4>
          <ul className="space-y-2 text-xs text-amber-200/90">
            <li className="flex items-center gap-2">
              <Phone size={13} />
              <a href={`tel:+${BRAND_CONFIG.PHONE}`} className="hover:text-white">
                {BRAND_CONFIG.PHONE_DISPLAY}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={13} />
              <a href={`mailto:${BRAND_CONFIG.EMAIL}`} className="hover:text-white">
                {BRAND_CONFIG.EMAIL}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={13} /> {BRAND_CONFIG.PRIMARY_DISTRICT}, Uttar Pradesh
            </li>
            <li className="flex items-center gap-2">
              <Instagram size={13} />
              <a href={BRAND_CONFIG.INSTAGRAM_URL} target="_blank" rel="noreferrer" className="hover:text-white">
                @babajiachar
              </a>
            </li>
            <li className="pt-2 flex gap-3">
              <Link to="/privacy" className="hover:text-white underline">Privacy</Link>
              <Link to="/terms" className="hover:text-white underline">Terms</Link>
              <Link to="/refund" className="hover:text-white underline">Refunds</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white text-sm mb-3 uppercase tracking-wider">Newsletter</h4>
          <p className="text-xs text-amber-200/80 mb-3">
            Receive seasonal harvest updates and traditional recipes from {BRAND_CONFIG.PARENT_BRAND}.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              className="flex-1 px-3 py-2 rounded-lg bg-orange-900/70 border border-amber-700 text-xs text-white placeholder:text-amber-300/60 focus:outline-none"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-orange-950 font-bold text-xs cursor-pointer"
            >
              Join
            </button>
          </form>
          {status === 'done' && <p className="text-[11px] text-emerald-300 mt-2">Subscribed! Thank you.</p>}
          {status === 'error' && <p className="text-[11px] text-rose-300 mt-2">Could not subscribe right now.</p>}
        </div>
      </div>
      <div className="border-t border-orange-900/80 py-4 text-center text-xs text-amber-300/70">
        © {new Date().getFullYear()} {BRAND_CONFIG.COMPANY_LEGAL_NAME} ({BRAND_CONFIG.PRODUCT_BRAND}). All rights reserved.
      </div>
    </footer>
  );
};
