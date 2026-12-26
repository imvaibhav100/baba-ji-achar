import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Package, BookOpen, MapPin, Globe, Shield } from 'lucide-react';
import { BRAND_CONFIG } from '../constants';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  lang: 'en' | 'hi';
  setLang: (l: 'en' | 'hi') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, setLang }) => {
  const { totalItems, setIsCartOpen } = useCart();
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-amber-100 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={BRAND_CONFIG.LOGO_URL}
            alt={BRAND_CONFIG.PRODUCT_BRAND}
            className="w-10 h-10 rounded-full object-cover border border-amber-300"
          />
          <div>
            <div className="font-black text-base sm:text-lg text-orange-950 leading-tight">
              {BRAND_CONFIG.PRODUCT_BRAND}
            </div>
            <div className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">
              {BRAND_CONFIG.PARENT_BRAND}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-stone-700">
          <Link to="/shop" className="hover:text-orange-800 transition-colors">
            {lang === 'hi' ? 'दुकान' : 'Shop'}
          </Link>
          <Link to="/blog" className="hover:text-orange-800 transition-colors flex items-center gap-1">
            <BookOpen size={15} /> {lang === 'hi' ? 'ब्लॉग' : 'Blog'}
          </Link>
          <Link to="/track-order" className="hover:text-orange-800 transition-colors flex items-center gap-1">
            <Package size={15} /> {lang === 'hi' ? 'ऑर्डर ट्रैक' : 'Track Order'}
          </Link>
          <Link to="/find-stores" className="hover:text-orange-800 transition-colors flex items-center gap-1">
            <MapPin size={15} /> {lang === 'hi' ? 'स्टोर्स' : 'Stores'}
          </Link>
          <Link to="/b2b" className="hover:text-orange-800 transition-colors">
            B2B
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="px-2.5 py-1.5 rounded-lg border border-amber-200 text-xs font-bold text-orange-950 hover:bg-amber-50 flex items-center gap-1 cursor-pointer"
            title="Switch Language"
          >
            <Globe size={14} /> {lang === 'en' ? 'हिन्दी' : 'EN'}
          </button>

          {user?.role === 'ADMIN' && (
            <Link
              to="/admin"
              className="p-2 rounded-lg text-orange-900 hover:bg-amber-50"
              title="Admin Dashboard"
            >
              <Shield size={18} />
            </Link>
          )}

          <Link
            to={user ? '/my-account' : '/login'}
            className="p-2 rounded-lg text-stone-700 hover:bg-amber-50 flex items-center gap-1 text-xs font-semibold"
          >
            <User size={18} />
            <span className="hidden sm:inline">{user ? user.name || 'Account' : 'Login'}</span>
          </Link>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative px-3 py-2 rounded-xl bg-orange-900 hover:bg-orange-950 text-white text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors"
          >
            <ShoppingCart size={16} />
            <span className="hidden sm:inline">{lang === 'hi' ? 'कार्ट' : 'Cart'}</span>
            {totalItems > 0 && (
              <span className="bg-amber-400 text-orange-950 px-1.5 py-0.5 rounded-full text-[10px] font-black">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
