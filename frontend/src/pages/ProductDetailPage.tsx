import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, ShoppingBag, Truck, Gift, CheckCircle2 } from 'lucide-react';
import { ProductService, ReviewService, DelhiveryService } from '../services/apiServices';
import { useCart, PACKAGING_FEE_PER_ITEM } from '../context/CartContext';
import type { Product, Review } from '../types';

export const ProductDetailPage: React.FC<{ lang: 'en' | 'hi' }> = ({ lang }) => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [premiumPkg, setPremiumPkg] = useState(false);
  const [pincode, setPincode] = useState('');
  const [pinStatus, setPinStatus] = useState<string | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    if (!id) return;
    ProductService.getById(id).then(setProduct);
    ReviewService.listByProduct(id).then(setReviews).catch(() => {});
  }, [id]);

  if (!product) {
    return <div className="max-w-5xl mx-auto px-4 py-16 text-center text-sm text-stone-500">Loading product...</div>;
  }

  const variant = product.variants[selectedIdx] || product.variants[0];
  const price = variant ? Number(variant.price ?? variant.mrp) : 0;

  const handleCheckPincode = async () => {
    if (pincode.length !== 6) {
      setPinStatus('Enter a valid 6-digit pincode');
      return;
    }
    const res = await DelhiveryService.checkServiceability(pincode);
    setPinStatus(res.is_serviceable ? 'Delivery available via Delhivery!' : 'Currently unserviceable.');
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim()) return;
    const created = await ReviewService.create({
      productId: product.id,
      userName: revName.trim(),
      rating: revRating,
      comment: revComment.trim(),
      date: new Date().toISOString().slice(0, 10),
    });
    setReviews((prev) => [created, ...prev]);
    setRevName('');
    setRevComment('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="bg-amber-50 rounded-3xl overflow-hidden border border-amber-100 aspect-square">
          <img src={product.mainImage} alt={product.name[lang] || product.name.en} className="w-full h-full object-cover" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">{product.category}</span>
          <h1 className="text-3xl font-black text-orange-950 mt-1">{product.name[lang] || product.name.en}</h1>
          <p className="mt-3 text-sm text-stone-600 leading-relaxed">{product.description[lang] || product.description.en}</p>

          {product.ingredients?.length > 0 && (
            <div className="mt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Key Ingredients</h3>
              <div className="flex flex-wrap gap-1.5">
                {product.ingredients.map((ing) => (
                  <span key={ing} className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs text-orange-950">
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">Select Pack Size</h3>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v, idx) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedIdx(idx)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    idx === selectedIdx
                      ? 'bg-orange-900 text-white border-orange-900'
                      : 'bg-white text-stone-700 border-amber-200'
                  }`}
                >
                  {v.size} — ₹{v.price ?? v.mrp}
                </button>
              ))}
            </div>
          </div>

          {product.allowPremiumPackaging && (
            <label className="mt-4 flex items-center gap-2 text-xs font-semibold text-amber-900 cursor-pointer">
              <input
                type="checkbox"
                checked={premiumPkg}
                onChange={(e) => setPremiumPkg(e.target.checked)}
                className="accent-orange-900"
              />
              <Gift size={15} className="text-amber-600" />
              Add Premium Heritage Gift Packaging (+₹{PACKAGING_FEE_PER_ITEM})
            </label>
          )}

          <div className="mt-6 flex items-center gap-4">
            <div className="text-3xl font-black text-orange-950">₹{price}</div>
            <button
              onClick={() => variant && addToCart(product, variant, 1, premiumPkg)}
              className="flex-1 py-3.5 px-6 rounded-xl bg-orange-900 hover:bg-orange-950 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag size={18} /> Add to Cart
            </button>
          </div>

          <div className="mt-6 p-4 rounded-2xl bg-white border border-amber-100">
            <div className="flex items-center gap-2 text-xs font-bold text-orange-950 mb-2">
              <Truck size={15} /> Check Delivery Availability
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                placeholder="Enter 6-digit pincode"
                className="flex-1 px-3 py-2 rounded-xl border border-amber-200 text-xs"
              />
              <button
                onClick={handleCheckPincode}
                className="px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-orange-950 text-xs font-bold cursor-pointer"
              >
                Check
              </button>
            </div>
            {pinStatus && (
              <p className="mt-2 text-xs font-medium text-emerald-700 flex items-center gap-1">
                <CheckCircle2 size={13} /> {pinStatus}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="border-t border-amber-100 pt-10 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-black text-orange-950 mb-4">Customer Reviews ({reviews.length})</h2>
          <div className="space-y-3">
            {reviews.map((r) => (
              <div key={r.id} className="p-4 rounded-xl bg-white border border-amber-100">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-orange-950">{r.userName}</span>
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-600">
                    <Star size={13} fill="currentColor" /> {r.rating}/5
                  </span>
                </div>
                {r.comment && <p className="text-xs text-stone-600 mt-1">{r.comment}</p>}
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmitReview} className="p-6 rounded-2xl bg-white border border-amber-100 space-y-3 h-fit">
          <h3 className="font-bold text-sm text-orange-950">Write a Review</h3>
          <input
            required
            value={revName}
            onChange={(e) => setRevName(e.target.value)}
            placeholder="Your Name"
            className="w-full px-3 py-2 rounded-xl border border-amber-200 text-xs"
          />
          <select
            value={revRating}
            onChange={(e) => setRevRating(Number(e.target.value))}
            className="w-full px-3 py-2 rounded-xl border border-amber-200 text-xs"
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>{n} Stars</option>
            ))}
          </select>
          <textarea
            rows={3}
            value={revComment}
            onChange={(e) => setRevComment(e.target.value)}
            placeholder="Share your experience..."
            className="w-full px-3 py-2 rounded-xl border border-amber-200 text-xs"
          />
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-orange-900 text-white text-xs font-bold cursor-pointer">
            Submit Review
          </button>
        </form>
      </div>
    </div>
  );
};
