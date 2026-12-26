import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Gift, Check } from 'lucide-react';
import type { Product } from '../types';
import { useCart, PACKAGING_FEE_PER_ITEM } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  lang: 'en' | 'hi';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, lang }) => {
  const { addToCart } = useCart();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [premiumPkg, setPremiumPkg] = useState(false);
  const [added, setAdded] = useState(false);

  const variants = product.variants || [];
  const activeVariant = variants[selectedIdx] || variants[0];
  const displayPrice = activeVariant ? Number(activeVariant.price ?? activeVariant.mrp) : 0;
  const mrp = activeVariant ? Number(activeVariant.mrp) : 0;
  const inStock = activeVariant ? activeVariant.stock > 0 : false;

  const handleAdd = () => {
    if (!activeVariant || !inStock) return;
    addToCart(product, activeVariant, 1, premiumPkg);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="bg-white rounded-2xl border border-amber-100 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col">
      <Link to={`/product/${product.id}`} className="relative aspect-[4/3] bg-amber-50 overflow-hidden block">
        <img
          src={product.mainImage}
          alt={product.name[lang] || product.name.en}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-orange-950 border border-amber-200">
          {product.category}
        </span>
      </Link>

      <div className="p-4 flex-1 flex flex-col">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-base text-orange-950 line-clamp-1 hover:text-amber-700">
            {product.name[lang] || product.name.en}
          </h3>
        </Link>
        <p className="text-xs text-stone-600 mt-1 line-clamp-2 flex-1">
          {product.tagline?.[lang] || product.tagline?.en || product.description[lang] || product.description.en}
        </p>

        {variants.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {variants.map((v, idx) => (
              <button
                key={v.id}
                onClick={() => setSelectedIdx(idx)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
                  idx === selectedIdx
                    ? 'bg-orange-900 text-white border-orange-900'
                    : 'bg-amber-50/60 text-stone-700 border-amber-200 hover:bg-amber-100'
                }`}
              >
                {v.size}
              </button>
            ))}
          </div>
        )}

        {product.allowPremiumPackaging && (
          <label className="mt-2.5 flex items-center gap-2 text-[11px] text-amber-900 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={premiumPkg}
              onChange={(e) => setPremiumPkg(e.target.checked)}
              className="accent-orange-900"
            />
            <Gift size={13} className="text-amber-600" />
            <span>Premium Gift Box (+₹{PACKAGING_FEE_PER_ITEM})</span>
          </label>
        )}

        <div className="mt-4 pt-3 border-t border-amber-50 flex items-center justify-between">
          <div>
            <span className="text-lg font-black text-orange-950">₹{displayPrice}</span>
            {mrp > displayPrice && (
              <span className="ml-1.5 text-xs text-stone-400 line-through">₹{mrp}</span>
            )}
          </div>
          <button
            onClick={handleAdd}
            disabled={!inStock}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
              !inStock
                ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                : added
                ? 'bg-emerald-600 text-white'
                : 'bg-orange-900 hover:bg-orange-950 text-white'
            }`}
          >
            {added ? <Check size={14} /> : <ShoppingBag size={14} />}
            {!inStock ? 'Out of Stock' : added ? 'Added' : lang === 'hi' ? 'जोड़ें' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
};
