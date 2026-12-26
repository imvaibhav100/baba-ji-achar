import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { ProductService } from '../services/apiServices';
import type { Product } from '../types';
import { ProductCard } from '../components/ProductCard';

export const ShopPage: React.FC<{ lang: 'en' | 'hi' }> = ({ lang }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    ProductService.list(undefined, false)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category))).filter(Boolean)];
  const filtered = products.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (p.name.en || '').toLowerCase().includes(q) ||
      (p.name.hi || '').toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-orange-950">
            {lang === 'hi' ? 'सभी उत्पाद' : 'Shop All Products'}
          </h1>
          <p className="text-xs text-stone-500 mt-1">{filtered.length} authentic homemade items</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pickles, sweets..."
              className="pl-9 pr-4 py-2 rounded-xl border border-amber-200 text-xs bg-white focus:outline-none focus:border-orange-900"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  category === c
                    ? 'bg-orange-900 text-white border-orange-900'
                    : 'bg-white text-stone-700 border-amber-200'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-stone-500 text-sm">Loading catalog...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
};
