"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function CartDrawer() {
  const {
    cartItems,
    isDrawerOpen,
    toggleDrawer,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCartStore();

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleDrawer}
            className="fixed inset-0 bg-black/50 z-[60] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-[70] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-gray-200 flex items-center justify-between bg-white">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-orange-500" />
                <h2 className="text-lg font-black text-gray-900">
                  Cart
                  {totalItems > 0 && (
                    <span className="ml-2 bg-orange-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                      {totalItems}
                    </span>
                  )}
                </h2>
              </div>
              <button
                onClick={toggleDrawer}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-900 transition-all"
                aria-label="Close cart"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-4">
                  <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
                    <ShoppingBag className="w-10 h-10 text-gray-300" />
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-gray-600">Your cart is empty</p>
                    <p className="text-sm text-gray-400 mt-1">Add items to get started</p>
                  </div>
                  <Link
                    href="/products"
                    onClick={toggleDrawer}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-colors"
                  >
                    Start Shopping
                  </Link>
                </div>
              ) : (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
                  className="space-y-3"
                >
                  {cartItems.map((item) => (
                    <motion.div
                      key={item._id}
                      layout
                      variants={{
                        hidden: { opacity: 0, x: 30 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      exit={{ opacity: 0, x: 30 }}
                      className="flex gap-3 bg-gray-50 border border-gray-100 p-3 rounded-xl"
                    >
                      {/* Image */}
                      <div className="w-18 h-18 rounded-lg overflow-hidden bg-gray-200 flex-shrink-0" style={{ width: 70, height: 70 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.name} className="object-cover w-full h-full" />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-gray-900 truncate">{item.name}</h4>
                        <p className="text-orange-500 font-bold text-sm mt-0.5">
                          Rs. {(item.price * item.qty).toLocaleString()}
                        </p>

                        <div className="flex items-center justify-between mt-2">
                          {/* Qty Controls */}
                          <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                            <button
                              onClick={() => decreaseQuantity(item._id)}
                              className="px-2.5 py-1 text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-sm font-semibold text-gray-900 border-x border-gray-200">
                              {item.qty}
                            </span>
                            <button
                              onClick={() => increaseQuantity(item._id)}
                              className="px-2.5 py-1 text-gray-500 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Remove */}
                          <button
                            onClick={() => removeFromCart(item._id)}
                            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="px-5 py-4 border-t border-gray-200 bg-white space-y-3">
                {/* Subtotal */}
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 font-medium">Subtotal ({totalItems} items)</span>
                  <span className="text-xl font-black text-gray-900">
                    Rs. {totalPrice.toLocaleString()}
                  </span>
                </div>

                <p className="text-xs text-gray-400">Shipping & taxes calculated at checkout</p>

                {/* CTA Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={clearCart}
                    className="px-4 py-3 rounded-xl border border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-500 hover:bg-red-50 transition-all text-sm font-medium"
                  >
                    Clear
                  </button>
                  <Link
                    href="/checkout"
                    onClick={toggleDrawer}
                    className="flex-1 flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/25 text-sm"
                  >
                    Checkout <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <Link
                  href="/cart"
                  onClick={toggleDrawer}
                  className="block text-center text-sm text-gray-500 hover:text-orange-500 transition-colors"
                >
                  View Full Cart
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
