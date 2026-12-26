import React, { useEffect, useState } from 'react';
import { Shield, Truck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { OrderService, DelhiveryService } from '../services/apiServices';
import type { Order } from '../types';

export const AdminPage: React.FC = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [message, setMessage] = useState('');

  const loadOrders = () => {
    OrderService.listAdminOrders().then(setOrders).catch(() => {});
  };

  useEffect(() => {
    if (user?.role === 'ADMIN') loadOrders();
  }, [user]);

  if (!user || user.role !== 'ADMIN') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center text-sm text-rose-700">
        Admin access required. Sign in with an ADMIN account.
      </div>
    );
  }

  const handleStatusChange = async (id: string, status: string) => {
    await OrderService.updateStatus(id, status);
    setMessage(`Updated order status to ${status}`);
    loadOrders();
  };

  const handleManifestDelhivery = async (id: string) => {
    const res = await DelhiveryService.createShipment(id);
    setMessage(res.error || 'Delhivery manifest triggered.');
    loadOrders();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-black text-orange-950 flex items-center gap-2">
          <Shield size={24} /> Admin Orders Console
        </h1>
        {message && <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg">{message}</span>}
      </div>

      <div className="bg-white rounded-2xl border border-amber-100 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-amber-50 text-orange-950 font-bold">
            <tr>
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Total</th>
              <th className="p-3">Payment</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-amber-50">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="p-3 font-bold">{o.displayId || o.id}</td>
                <td className="p-3">{o.customerDetails?.fullName} ({o.customerDetails?.phone})</td>
                <td className="p-3 font-bold">₹{o.totalAmount}</td>
                <td className="p-3">{o.paymentMethod} ({o.paymentStatus})</td>
                <td className="p-3">
                  <select
                    value={o.status}
                    onChange={(e) => handleStatusChange(o.id, e.target.value)}
                    className="px-2 py-1 rounded-lg border border-amber-200 bg-white"
                  >
                    {['Pending', 'Paid', 'COD_Confirmed', 'Processing', 'Packed', 'Shipped', 'In_Transit', 'Delivered', 'Cancelled'].map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </td>
                <td className="p-3">
                  <button
                    onClick={() => handleManifestDelhivery(o.id)}
                    className="px-2.5 py-1 rounded-lg bg-orange-900 text-white font-bold flex items-center gap-1 cursor-pointer"
                  >
                    <Truck size={12} /> {o.delhivery_waybill ? o.delhivery_waybill : 'Ship Delhivery'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
