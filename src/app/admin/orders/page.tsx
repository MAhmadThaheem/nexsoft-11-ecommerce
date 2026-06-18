"use client";

import { useState, useEffect } from "react";
import { useAuthStore } from "@/store/authStore";
import { Loader2, Package, CheckCircle2, Clock } from "lucide-react";
import toast from "react-hot-toast";

interface UserInfo {
  _id: string;
  name: string;
  email: string;
}

interface Order {
  _id: string;
  user: UserInfo;
  totalPrice: number;
  totalAmount: number;
  isPaid: boolean;
  paymentStatus: string;
  deliveryStatus: string;
  isDelivered: boolean;
  createdAt: string;
}

export default function OrdersPage() {
  const { userInfo } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, [userInfo]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/admin/orders", {
        headers: { Authorization: `Bearer ${userInfo?.token}` }
      });
      if (res.ok) {
        setOrders(await res.json());
      }
    } catch (error) {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const updateDeliveryStatus = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo?.token}`
        },
        body: JSON.stringify({ deliveryStatus: newStatus })
      });

      if (res.ok) {
        toast.success("Order status updated");
        fetchOrders(); // Refresh to get the latest dates/statuses
      } else {
        toast.error("Failed to update status");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="w-8 h-8 animate-spin text-orange-500" /></div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Orders Management</h1>
        <p className="text-sm text-gray-500 mt-1">Track and update customer orders.</p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-50 text-gray-700 uppercase font-semibold text-xs border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Order ID & Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Delivery Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-900 line-clamp-1">{order._id}</p>
                    <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{order.user?.name || 'Guest'}</p>
                    <p className="text-xs text-gray-500">{order.user?.email || 'N/A'}</p>
                  </td>
                  <td className="px-6 py-4 font-bold text-gray-900">
                    Rs. {(order.totalPrice || order.totalAmount || 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    {order.isPaid || order.paymentStatus === 'paid' ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                        <CheckCircle2 className="w-3 h-3" /> Paid
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">
                        <Clock className="w-3 h-3" /> Pending
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                     <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold capitalize
                        ${order.deliveryStatus === 'delivered' ? 'bg-green-100 text-green-700' : 
                          order.deliveryStatus === 'shipped' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}
                     `}>
                        {order.deliveryStatus === 'delivered' ? <CheckCircle2 className="w-3 h-3" /> : <Package className="w-3 h-3" />}
                        {order.deliveryStatus || 'Processing'}
                     </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <select
                      disabled={updatingId === order._id}
                      value={order.deliveryStatus || 'processing'}
                      onChange={(e) => updateDeliveryStatus(order._id, e.target.value)}
                      className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-orange-500 outline-none disabled:opacity-50"
                    >
                      <option value="processing">Processing</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
