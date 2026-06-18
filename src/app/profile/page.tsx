"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { User, Mail, Shield, Package } from "lucide-react";
import { motion } from "framer-motion";

export default function ProfilePage() {
  const { userInfo, logout } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!userInfo) {
      router.push("/login");
    }
  }, [userInfo, router]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  if (!mounted || !userInfo) return null;

  return (
    <div className="min-h-[90vh] bg-gray-50 py-12 md:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
        >
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              My <span className="text-orange-500">Profile</span>
            </h1>
            <p className="mt-2 text-gray-500 font-medium">Manage your account details and orders.</p>
          </div>
          <button 
            onClick={handleLogout}
            className="px-6 py-2.5 bg-red-50 text-red-600 border border-red-200 hover:bg-red-500 hover:text-white rounded-lg transition-all font-semibold shadow-sm"
          >
            Sign Out
          </button>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* User Details Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-1 bg-white rounded-3xl border border-gray-200 shadow-sm p-8 h-fit"
          >
            <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-gray-100">
              <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200 shadow-sm">
                <span className="text-2xl font-bold text-orange-600">{userInfo.name.charAt(0).toUpperCase()}</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900 line-clamp-1">{userInfo.name}</h2>
                <div className="flex items-center text-sm text-gray-500 mt-1">
                  <Mail className="w-4 h-4 mr-2 text-gray-400" />
                  <span className="line-clamp-1">{userInfo.email}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 shadow-sm">
                <span className="text-gray-600 font-medium">Account Role</span>
                {userInfo.role === 'admin' ? (
                  <span className="flex items-center text-orange-700 font-bold bg-orange-100 px-3 py-1 rounded-full border border-orange-200 text-xs shadow-sm">
                    <Shield className="w-3 h-3 mr-1" /> Admin
                  </span>
                ) : (
                  <span className="flex items-center text-gray-700 font-bold bg-white px-3 py-1 rounded-full border border-gray-200 text-xs shadow-sm">
                    <User className="w-3 h-3 mr-1" /> Customer
                  </span>
                )}
              </div>
              
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200 shadow-sm">
                <span className="text-gray-600 font-medium">Account Status</span>
                <span className="text-green-600 font-bold flex items-center">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                  Active
                </span>
              </div>
            </div>
          </motion.div>

          {/* Order History */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-1 md:col-span-2 bg-white rounded-3xl border border-gray-200 shadow-sm p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Package className="w-6 h-6 text-orange-500" />
              <h2 className="text-2xl font-bold text-gray-900">Order History</h2>
            </div>
            
            <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50/50">
              <Package className="w-16 h-16 text-gray-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-700 mb-2">No orders found</h3>
              <p className="text-gray-500 max-w-sm">
                You haven't placed any orders yet. Browse our catalog and find something you love!
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
