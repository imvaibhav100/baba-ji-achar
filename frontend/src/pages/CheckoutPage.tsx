import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, Truck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BRAND_CONFIG } from '../constants';
import { OrderService, DelhiveryService } from '../services/apiServices';
import type { OrderStatus } from '../types';

export const CheckoutPage: React.FC = () => {
  const { items, itemsSubtotal, packagingFeeTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'RAZORPAY' | 'UPI'>('COD');
  const [utrNumber, setUtrNumber] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');
  const [deliveryFee, setDeliveryFee] = useState(itemsSubtotal >= BRAND_CONFIG.FREE_DELIVERY_THRESHOLD ? 0 : 70);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const finalTotal = Math.max(0, itemsSubtotal + packagingFeeTotal + deliveryFee - discountAmount);

  const handlePincodeBlur = async () => {
    if (pincode.length !== 6) return;
    if (itemsSubtotal >= BRAND_CONFIG.FREE_DELIVERY_THRESHOLD) {
      setDeliveryFee(0);
      return;
    }
    try {
      const rate = await DelhiveryService.calculateRate(pincode, 500, paymentMethod === 'COD');
      if (rate?.total_amount) {
        setDeliveryFee(Math.round(Number(rate.total_amount)));
      }
    } catch {
      // keep default rate
    }
  };

  const handleApplyCoupon = async () => {
    setCouponMessage('');
    if (!couponCode.trim()) return;
    try {
      const res = await OrderService.validateCoupon(couponCode.trim(), itemsSubtotal);
      if (res.valid) {
        setDiscountAmount(res.discountAmount);
        setCouponMessage(`Applied ${res.code}: -₹${res.discountAmount}`);
      }
    } catch (err: any) {
      setDiscountAmount(0);
      setCouponMessage(err?.response?.data?.error || 'Invalid coupon code.');
    }
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setError('');
    try {
      const status: OrderStatus = paymentMethod === 'COD' ? 'COD_Confirmed' : 'Pending_Verification';
      const orderPayload = {
        status,
        itemsSubtotal,
        deliveryFee,
        packagingFee: packagingFeeTotal,
        discountAmount,
        totalAmount: finalTotal,
        coupon_code: discountAmount > 0 ? couponCode.trim().toUpperCase() : '',
        paymentMethod,
        paymentStatus: paymentMethod === 'COD' ? 'COD' : 'PENDING',
        utrNumber: paymentMethod === 'UPI' ? utrNumber : '',
        customerDetails: { fullName, phone, email, address, city, state: stateName, pincode },
        items,
      };
      const created = await OrderService.createOrder(orderPayload);
      clearCart();
      navigate(`/track-order?orderId=${created.displayId || created.id}`);
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Could not place order. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-stone-600">
        Your cart is empty. Add items before checking out.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-3 gap-8">
      <form onSubmit={handlePlaceOrder} className="md:col-span-2 bg-white p-6 rounded-2xl border border-amber-100 space-y-5">
        <h1 className="text-2xl font-black text-orange-950">Checkout</h1>
        {error && <div className="p-3 rounded-xl bg-rose-50 text-rose-700 text-xs">{error}</div>}

        <div className="grid sm:grid-cols-2 gap-3">
          <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" className="px-3 py-2.5 rounded-xl border border-amber-200 text-sm" />
          <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="10-digit Mobile Number" className="px-3 py-2.5 rounded-xl border border-amber-200 text-sm" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email (for tracking)" className="px-3 py-2.5 rounded-xl border border-amber-200 text-sm sm:col-span-2" />
          <input required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House / Street / Landmark" className="px-3 py-2.5 rounded-xl border border-amber-200 text-sm sm:col-span-2" />
          <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="px-3 py-2.5 rounded-xl border border-amber-200 text-sm" />
          <input required value={stateName} onChange={(e) => setStateName(e.target.value)} placeholder="State" className="px-3 py-2.5 rounded-xl border border-amber-200 text-sm" />
          <input
            required
            maxLength={6}
            value={pincode}
            onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
            onBlur={handlePincodeBlur}
            placeholder="6-digit Pincode"
            className="px-3 py-2.5 rounded-xl border border-amber-200 text-sm sm:col-span-2"
          />
        </div>

        <div className="pt-3 border-t border-amber-100">
          <h3 className="font-bold text-sm text-orange-950 mb-3 flex items-center gap-2">
            <CreditCard size={16} /> Payment Method
          </h3>
          <div className="grid grid-cols-3 gap-2">
            {(['COD', 'UPI', 'RAZORPAY'] as const).map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => setPaymentMethod(m)}
                className={`py-2.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  paymentMethod === m
                    ? 'bg-orange-900 text-white border-orange-900'
                    : 'bg-white text-stone-700 border-amber-200'
                }`}
              >
                {m === 'COD' ? 'Cash on Delivery' : m === 'UPI' ? 'Direct UPI' : 'Razorpay'}
              </button>
            ))}
          </div>

          {paymentMethod === 'UPI' && (
            <div className="mt-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs space-y-2">
              <p className="font-bold text-orange-950">Pay via UPI ID: {BRAND_CONFIG.UPI_ID}</p>
              <input
                required
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                placeholder="Enter 12-digit UPI UTR / Reference Number"
                className="w-full px-3 py-2 rounded-lg border border-amber-300 bg-white"
              />
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3.5 rounded-xl bg-orange-900 hover:bg-orange-950 text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <ShieldCheck size={18} /> {submitting ? 'Placing Order...' : `Confirm Order • ₹${finalTotal}`}
        </button>
      </form>

      <div className="bg-white p-6 rounded-2xl border border-amber-100 h-fit space-y-4">
        <h2 className="font-black text-lg text-orange-950">Order Summary</h2>
        <div className="space-y-2 text-xs text-stone-700">
          {items.map((i) => (
            <div key={`${i.productId}-${i.variantId}`} className="flex justify-between">
              <span>{i.productName} ({i.size}) × {i.quantity}</span>
              <span>₹{i.price * i.quantity + (i.packagingFee || 0)}</span>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-amber-100 flex gap-2">
          <input
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder="Coupon code"
            className="flex-1 px-3 py-2 rounded-xl border border-amber-200 text-xs"
          />
          <button
            type="button"
            onClick={handleApplyCoupon}
            className="px-3 py-2 rounded-xl bg-amber-100 text-orange-950 text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <Tag size={13} /> Apply
          </button>
        </div>
        {couponMessage && <p className="text-[11px] text-amber-800 font-medium">{couponMessage}</p>}

        <div className="pt-3 border-t border-amber-100 space-y-1.5 text-xs">
          <div className="flex justify-between"><span>Items Subtotal</span><span>₹{itemsSubtotal}</span></div>
          {packagingFeeTotal > 0 && <div className="flex justify-between"><span>Gift Packaging</span><span>₹{packagingFeeTotal}</span></div>}
          <div className="flex justify-between">
            <span className="flex items-center gap-1"><Truck size={12} /> Delivery</span>
            <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
          </div>
          {discountAmount > 0 && (
            <div className="flex justify-between text-emerald-700 font-semibold">
              <span>Discount</span><span>-₹{discountAmount}</span>
            </div>
          )}
          <div className="flex justify-between font-black text-base text-orange-950 pt-2 border-t border-amber-100">
            <span>Total</span><span>₹{finalTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
