import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, Gift, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart, PACKAGING_FEE_PER_ITEM } from '../context/CartContext';
import { BRAND_CONFIG } from '../constants';

export const CartDrawer: React.FC = () => {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    togglePremiumPackaging,
    removeFromCart,
    itemsSubtotal,
    packagingFeeTotal,
  } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const freeThreshold = BRAND_CONFIG.FREE_DELIVERY_THRESHOLD;
  const remainingForFree = Math.max(0, freeThreshold - itemsSubtotal);
  const grandTotal = itemsSubtotal + packagingFeeTotal;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl">
        <div className="px-5 py-4 border-b border-amber-100 flex items-center justify-between">
          <div className="flex items-center gap-2 font-black text-orange-950">
            <ShoppingBag size={18} /> Your Cart ({items.length})
          </div>
          <button onClick={() => setIsCartOpen(false)} className="p-1.5 rounded-lg hover:bg-stone-100 cursor-pointer">
            <X size={18} />
          </button>
        </div>

        <div className="px-5 py-2.5 bg-amber-50 border-b border-amber-100 text-xs text-amber-950 font-medium">
          {remainingForFree === 0
            ? '🎉 You qualify for Free Pan-India Delivery!'
            : `Add ₹${remainingForFree} more for Free Delivery (Threshold ₹${freeThreshold})`}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 text-stone-500 text-sm">
              Your cart is empty. Explore our homemade pickles &amp; pure desi ghee sweets!
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-3 p-3 rounded-xl border border-amber-100 bg-[#FFFDFB]"
              >
                <img src={item.image} alt={item.productName} className="w-16 h-16 rounded-lg object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-sm text-orange-950 truncate">{item.productName}</h4>
                    <button
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      className="text-stone-400 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p className="text-xs text-stone-500">{item.size} • ₹{item.price}</p>
                  <label className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] text-amber-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(item.isPremiumPackaging)}
                      onChange={() => togglePremiumPackaging(item.productId, item.variantId)}
                      className="accent-orange-900"
                    />
                    <Gift size={12} /> Gift Packaging (+₹{PACKAGING_FEE_PER_ITEM}/ea)
                  </label>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center border border-amber-200 rounded-lg bg-white">
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                        className="p-1.5 hover:bg-amber-50 cursor-pointer"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2.5 text-xs font-bold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                        className="p-1.5 hover:bg-amber-50 cursor-pointer"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <span className="font-bold text-sm text-orange-950">
                      ₹{item.price * item.quantity + (item.packagingFee || 0)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-amber-100 bg-white space-y-3">
            <div className="flex justify-between text-xs text-stone-600">
              <span>Items Subtotal</span>
              <span>₹{itemsSubtotal}</span>
            </div>
            {packagingFeeTotal > 0 && (
              <div className="flex justify-between text-xs text-stone-600">
                <span>Premium Gift Packaging</span>
                <span>₹{packagingFeeTotal}</span>
              </div>
            )}
            <div className="flex justify-between font-black text-base text-orange-950 pt-2 border-t border-amber-50">
              <span>Estimated Total</span>
              <span>₹{grandTotal}</span>
            </div>
            <button
              onClick={() => {
                setIsCartOpen(false);
                navigate('/checkout');
              }}
              className="w-full py-3 rounded-xl bg-orange-900 hover:bg-orange-950 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
