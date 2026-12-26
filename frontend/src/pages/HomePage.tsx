import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Leaf, Truck, Sparkles, ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../constants';
import { ProductService, NotificationService } from '../services/apiServices';
import type { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  lang: 'en' | 'hi';
}

export const HomePage: React.FC<HomePageProps> = ({ lang }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<string>('All');
  const [loading, setLoading] = useState(true);
  const [aiQuery, setAiQuery] = useState('');
  const [aiReply, setAiReply] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    ProductService.list(category === 'All' ? undefined : category, false)
      .then(setProducts)
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [category]);

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category))).filter(Boolean)];

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    setAiLoading(true);
    try {
      const reply = await NotificationService.askAI(aiQuery.trim());
      setAiReply(reply);
    } catch {
      setAiReply('Unable to reach culinary assistant right now.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 via-[#FFFDFB] to-orange-50 border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-orange-950 text-xs font-bold mb-4">
              <Sparkles size={14} className="text-amber-600" />
              {BRAND_CONFIG.PARENT_BRAND} • {BRAND_CONFIG.PRIMARY_DISTRICT}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-orange-950 leading-tight">
              {lang === 'hi'
                ? 'दादी-नानी के हाथों का असली स्वाद, अब आपके घर तक'
                : 'Authentic Homemade Pickles & Pure Desi Ghee Sweets'}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
              {lang === 'hi'
                ? 'प्रयागराज की पावन धरा से 100% शुद्ध सरसों के तेल, देसी घी और जैविक मसालों से निर्मित पारंपरिक अचार व मिठाइयाँ।'
                : 'Handcrafted in small batches in Prayagraj using sun-dried spices, pure mustard oil, and authentic A2/Desi Ghee with zero artificial preservatives.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="px-6 py-3 rounded-xl bg-orange-900 hover:bg-orange-950 text-white font-bold text-sm flex items-center gap-2 shadow-md transition-colors"
              >
                {lang === 'hi' ? 'अभी खरीदें' : 'Explore Collection'} <ArrowRight size={16} />
              </Link>
              <Link
                to="/track-order"
                className="px-6 py-3 rounded-xl bg-white hover:bg-amber-50 text-orange-950 border border-amber-200 font-bold text-sm transition-colors"
              >
                {lang === 'hi' ? 'ऑर्डर ट्रैक करें' : 'Track Order'}
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 text-xs font-semibold text-stone-700">
              <div className="flex items-center gap-2"><Leaf size={16} className="text-emerald-600" /> 100% Natural</div>
              <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-amber-600" /> Zero Preservatives</div>
              <div className="flex items-center gap-2"><Truck size={16} className="text-orange-700" /> Pan-India Delivery</div>
            </div>
          </div>

          <div className="relative">
            <img
              src={BRAND_CONFIG.LOGO_URL}
              alt={BRAND_CONFIG.PRODUCT_BRAND}
              className="w-64 h-64 sm:w-80 sm:h-80 mx-auto rounded-full object-cover border-8 border-white shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-black text-orange-950">
              {lang === 'hi' ? 'हमारा विशेष संग्रह' : 'Our Heritage Collection'}
            </h2>
            <p className="text-xs text-stone-500">Freshly prepared &amp; delivered across India</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                  category === cat
                    ? 'bg-orange-900 text-white border-orange-900'
                    : 'bg-white text-stone-700 border-amber-200 hover:bg-amber-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 rounded-2xl bg-amber-50/70 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 12).map((product) => (
              <ProductCard key={product.id} product={product} lang={lang} />
            ))}
          </div>
        )}
      </section>

      {/* Culinary Assistant & Founders */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-xs">
          <h3 className="font-black text-lg text-orange-950 flex items-center gap-2 mb-2">
            <MessageCircle size={18} className="text-amber-600" /> Ask Babaji Culinary Assistant
          </h3>
          <p className="text-xs text-stone-600 mb-4">
            Ask about ingredients, shelf life, Ayurvedic benefits, or pairing recommendations.
          </p>
          <form onSubmit={handleAskAI} className="flex gap-2">
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder="e.g. Which pickle is best for digestion?"
              className="flex-1 px-3 py-2 rounded-xl border border-amber-200 text-sm focus:outline-none focus:border-orange-900"
            />
            <button
              type="submit"
              disabled={aiLoading}
              className="px-4 py-2 rounded-xl bg-orange-900 text-white text-xs font-bold cursor-pointer"
            >
              {aiLoading ? '...' : 'Ask'}
            </button>
          </form>
          {aiReply && (
            <div className="mt-4 p-3 rounded-xl bg-amber-50 text-xs text-stone-800 leading-relaxed">
              {aiReply}
            </div>
          )}
        </div>

        <div className="bg-white p-6 rounded-2xl border border-amber-100 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="font-black text-lg text-orange-950 mb-2">Our Founders</h3>
            <p className="text-xs text-stone-600 mb-4">
              {BRAND_CONFIG.PARENT_BRAND} is led by {BRAND_CONFIG.FOUNDERS.VANDITA_MISHRA.name} ({BRAND_CONFIG.FOUNDERS.VANDITA_MISHRA.role}) and{' '}
              {BRAND_CONFIG.FOUNDERS.UTKARSH_PANDEY.name} ({BRAND_CONFIG.FOUNDERS.UTKARSH_PANDEY.role}).
            </p>
          </div>
          <Link to="/about" className="text-xs font-bold text-orange-900 hover:underline flex items-center gap-1">
            Read Our Story <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </div>
  );
};
