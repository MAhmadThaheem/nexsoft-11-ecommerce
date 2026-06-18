"use client";

import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartPage() {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = useCartStore();
  const { userInfo } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { 
    setMounted(true);
    if (!userInfo) {
      router.push("/login");
    }
  }, [userInfo, router]);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const shippingPrice = totalPrice >= 2000 ? 0 : 199;
  const grandTotal = totalPrice + shippingPrice;

  if (!mounted) return null;

  return (
    <div className="min-h-[85vh] bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <ShoppingCart className="w-7 h-7 text-orange-500" />
          <h1 className="text-2xl font-black text-gray-900">
            Shopping Cart
            {totalItems > 0 && (
              <span className="ml-2 text-base font-semibold text-gray-500">({totalItems} items)</span>
            )}
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-16 flex flex-col items-center text-center"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-5">
              <ShoppingBag className="w-12 h-12 text-gray-300" />
            </div>
            <h2 className="text-xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 text-sm mb-8 max-w-sm">
              Looks like you haven&apos;t added anything yet. Explore our collection and find something you love!
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-orange-500/25"
            >
              Start Shopping <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {/* Header row */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                  <h2 className="font-bold text-gray-900">Cart Items</h2>
                  <button
                    onClick={clearCart}
                    className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
                  >
                    Clear All
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {cartItems.map((item, index) => (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.07 }}
                      className="flex gap-4 p-5 hover:bg-gray-50 transition-colors"
                    >
                      {/* Image */}
                      <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-100 shrink-0">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-2">{item.name}</h3>
                          <button
                            onClick={() => removeFromCart(item._id)}
                            className="shrink-0 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-gray-500 mt-1">
                          Rs. {item.price.toLocaleString()} each
                        </p>

                        <div className="flex items-center justify-between mt-3">
                          {/* Qty */}
                          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                            <button
                              onClick={() => decreaseQuantity(item._id)}
                              className="px-3 py-2 text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-4 text-sm font-bold text-gray-900 border-x border-gray-200 py-2">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => increaseQuantity(item._id)}
                              className="px-3 py-2 text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-black text-orange-500 text-base">
                            Rs. {(item.price * item.qty).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 sticky top-28"
              >
                <h2 className="text-lg font-black text-gray-900 mb-5">Order Summary</h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold text-gray-900">Rs. {totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className={`font-semibold ${shippingPrice === 0 ? "text-green-600" : "text-gray-900"}`}>
                      {shippingPrice === 0 ? "FREE" : `Rs. ${shippingPrice}`}
                    </span>
                  </div>
                  {shippingPrice > 0 && (
                    <p className="text-xs text-gray-400 bg-orange-50 px-3 py-2 rounded-lg">
                      Add Rs. {(2000 - totalPrice).toLocaleString()} more for free shipping!
                    </p>
                  )}
                </div>

                <div className="border-t border-gray-100 mt-5 pt-5">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="text-2xl font-black text-orange-500">
                      Rs. {grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="mt-5 flex items-center justify-center gap-2 w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all hover:shadow-lg hover:shadow-orange-500/25"
                >
                  Proceed to Checkout <ArrowRight className="w-4 h-4" />
                </Link>

                <Link href="/" className="block text-center text-sm text-gray-500 hover:text-orange-500 mt-3 transition-colors">
                  ← Continue Shopping
                </Link>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
