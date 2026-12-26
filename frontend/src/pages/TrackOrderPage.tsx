import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Package, Search, CheckCircle2 } from 'lucide-react';
import { OrderService } from '../services/apiServices';
import type { Order } from '../types';

export const TrackOrderPage: React.FC = () => {
  const [params] = useSearchParams();
  const initialId = params.get('orderId') || '';
  const [orderId, setOrderId] = useState(initialId);
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchOrder = async (idToFind: string) => {
    if (!idToFind.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await OrderService.trackOrder(idToFind.trim());
      setOrder(data);
    } catch {
      setOrder(null);
      setError('No order found with that Order ID or Delhivery AWB.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialId) fetchOrder(initialId);
  }, [initialId]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-3xl font-black text-orange-950 mb-2 flex items-center gap-2">
        <Package size={26} /> Track Your Order
      </h1>
      <p className="text-xs text-stone-500 mb-6">Enter your Babaji Achar Order ID (e.g. BA-123456) or Delhivery Waybill.</p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchOrder(orderId);
        }}
        className="flex gap-2 mb-8"
      >
        <input
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="Order ID or Waybill"
          className="flex-1 px-4 py-3 rounded-xl border border-amber-200 bg-white text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-xl bg-orange-900 text-white font-bold text-sm flex items-center gap-2 cursor-pointer"
        >
          <Search size={16} /> Track
        </button>
      </form>

      {error && <div className="p-4 rounded-xl bg-rose-50 text-rose-700 text-xs">{error}</div>}

      {order && (
        <div className="bg-white p-6 rounded-2xl border border-amber-100 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 pb-4">
            <div>
              <div className="text-xs text-stone-500">Order ID</div>
              <div className="text-xl font-black text-orange-950">{order.displayId || order.id}</div>
            </div>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-orange-950 text-xs font-bold">
              {order.status}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-xs">
            <div><span className="text-stone-500">Total Amount:</span> <strong>₹{order.totalAmount}</strong></div>
            <div><span className="text-stone-500">Payment:</span> <strong>{order.paymentMethod} ({order.paymentStatus})</strong></div>
            {order.delhivery_waybill && (
              <div className="sm:col-span-2">
                <span className="text-stone-500">Delhivery AWB:</span> <strong>{order.delhivery_waybill}</strong>
              </div>
            )}
          </div>

          {Array.isArray(order.trackingEvents) && order.trackingEvents.length > 0 && (
            <div className="pt-4 border-t border-amber-100">
              <h3 className="font-bold text-xs uppercase tracking-wider text-stone-500 mb-3">Live Timeline</h3>
              <div className="space-y-3">
                {order.trackingEvents.map((ev: any, idx: number) => (
                  <div key={ev.id || idx} className="flex items-start gap-3 text-xs">
                    <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                      <div className="font-bold text-orange-950">{ev.status} {ev.location ? `• ${ev.location}` : ''}</div>
                      {ev.instructions && <div className="text-stone-600">{ev.instructions}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
