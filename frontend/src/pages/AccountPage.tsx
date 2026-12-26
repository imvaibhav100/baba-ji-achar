import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Package, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { OrderService } from '../services/apiServices';
import type { Order } from '../types';

export const AccountPage: React.FC = () => {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
      return;
    }
    if (user) {
      OrderService.getCustomerOrders(user.phone, user.email).then(setOrders).catch(() => {});
    }
  }, [user, loading, navigate]);

  if (!user) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="bg-white p-6 rounded-2xl border border-amber-100 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-orange-950">
            <UserIcon size={22} />
          </div>
          <div>
            <h1 className="text-xl font-black text-orange-950">{user.name || 'Valued Customer'}</h1>
            <p className="text-xs text-stone-500">{user.email || user.phone}</p>
          </div>
        </div>
        <button
          onClick={async () => {
            await logout();
            navigate('/');
          }}
          className="px-4 py-2 rounded-xl border border-amber-200 text-xs font-bold text-stone-700 hover:bg-amber-50 flex items-center gap-1.5 cursor-pointer"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>

      <div>
        <h2 className="text-xl font-black text-orange-950 mb-4 flex items-center gap-2">
          <Package size={20} /> Your Orders ({orders.length})
        </h2>
        {orders.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl border border-amber-100 text-center text-sm text-stone-500">
            No orders yet. <Link to="/shop" className="text-orange-900 font-bold underline">Start shopping</Link>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((o) => (
              <div key={o.id} className="bg-white p-5 rounded-2xl border border-amber-100 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-black text-orange-950">{o.displayId || o.id}</div>
                  <div className="text-xs text-stone-500">
                    {o.items?.length || 0} items • ₹{o.totalAmount} • {o.paymentMethod}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-orange-950 text-xs font-bold">{o.status}</span>
                  <Link
                    to={`/track-order?orderId=${o.displayId || o.id}`}
                    className="px-3 py-1.5 rounded-xl bg-orange-900 text-white text-xs font-bold"
                  >
                    Track
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
