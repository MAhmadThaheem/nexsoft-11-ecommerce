"use client";

import Link from "next/link";
import { ShoppingCart, Search, ChevronDown, User, Package, LogOut, Heart, MapPin, LayoutDashboard } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const { cartItems, toggleDrawer } = useCartStore();
  const { userInfo, logout } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const cartItemsCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* ── Main Navbar ── */}
      <div className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-16">

            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex items-center gap-1">
              <span className="text-2xl font-black tracking-tight text-white">
                Nex<span className="text-orange-500">Shop</span>
              </span>
            </Link>

            {/* Search Bar */}
            <form
              onSubmit={handleSearch}
              className="flex-1 hidden md:flex items-center max-w-2xl mx-auto"
            >
              <div className="flex w-full rounded-lg overflow-hidden shadow-lg ring-2 ring-orange-500/40 focus-within:ring-orange-500 transition-all">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, brands and more..."
                  className="flex-1 px-4 py-2.5 bg-white text-gray-900 text-sm outline-none placeholder:text-gray-400"
                  id="main-search-input"
                />
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-5 flex items-center justify-center transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </motion.button>
              </div>
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-5 ml-auto">

              {/* Sign In / User Dropdown */}
              <div className="relative hidden md:block" ref={dropdownRef}>
                <button
                  id="user-account-button"
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className="flex flex-col items-start leading-tight group"
                >
                  <span className="text-xs text-gray-300 group-hover:text-white transition-colors">
                    {mounted && userInfo ? `Hello, ${userInfo.name.split(" ")[0]}` : "Hello, Sign In"}
                  </span>
                  <span className="flex items-center gap-0.5 text-sm font-semibold text-white group-hover:text-orange-400 transition-colors">
                    Account &amp; Lists <ChevronDown className="w-3.5 h-3.5" />
                  </span>
                </button>

                <AnimatePresence>
                  {isUserDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-50"
                    >
                      {mounted && !userInfo && (
                        <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                          <Link
                            href="/login"
                            onClick={() => setIsUserDropdownOpen(false)}
                            className="block w-full text-center bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2 rounded-lg text-sm transition-colors"
                          >
                            Sign In
                          </Link>
                          <p className="text-xs text-gray-500 text-center mt-2">
                            New customer?{" "}
                            <Link href="/register" className="text-orange-500 hover:underline" onClick={() => setIsUserDropdownOpen(false)}>
                              Start here
                            </Link>
                          </p>
                        </div>
                      )}
                      <div className="py-1">
                        {mounted && userInfo && userInfo.role === 'admin' && (
                          <Link
                            href="/admin"
                            onClick={() => setIsUserDropdownOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-orange-600 hover:bg-orange-50 bg-orange-50/50 transition-colors border-b border-orange-100 mb-1"
                          >
                            <LayoutDashboard className="w-4 h-4" /> Admin Dashboard
                          </Link>
                        )}
                        <Link
                          href="/profile"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                        >
                          <User className="w-4 h-4" /> My Account
                        </Link>
                        <Link
                          href="/profile?tab=orders"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                        >
                          <Package className="w-4 h-4" /> My Orders
                        </Link>
                        <Link
                          href="/wishlist"
                          onClick={() => setIsUserDropdownOpen(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                        >
                          <Heart className="w-4 h-4" /> Wishlist
                        </Link>
                        {mounted && userInfo && (
                          <button
                            onClick={() => {
                              logout();
                              setIsUserDropdownOpen(false);
                            }}
                            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100"
                          >
                            <LogOut className="w-4 h-4" /> Sign Out
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Deliver to */}
              <div className="hidden lg:flex flex-col items-start leading-tight">
                <span className="text-xs text-gray-300">Deliver to</span>
                <span className="flex items-center gap-0.5 text-sm font-semibold text-white">
                  <MapPin className="w-3.5 h-3.5 text-orange-400" /> Pakistan
                </span>
              </div>

              {/* Cart */}
              <motion.button
                onClick={toggleDrawer}
                whileTap={{ scale: 0.9 }}
                className="relative flex items-end gap-1.5 group"
                aria-label="Shopping Cart"
                id="cart-button"
              >
                <div className="relative">
                  <ShoppingCart className="w-7 h-7 text-white group-hover:text-orange-400 transition-colors" />
                  {mounted && cartItemsCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-black rounded-full h-5 w-5 flex items-center justify-center cart-badge-pulse">
                      {cartItemsCount > 99 ? "99+" : cartItemsCount}
                    </span>
                  )}
                </div>
                <span className="hidden sm:block text-sm font-semibold text-white group-hover:text-orange-400 transition-colors">
                  Cart
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile Search ── */}
      <div className="md:hidden bg-slate-800 px-3 py-2">
        <form onSubmit={handleSearch} className="flex rounded-lg overflow-hidden ring-1 ring-orange-500/30">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="flex-1 px-3 py-2 bg-white text-sm text-gray-900 outline-none placeholder:text-gray-400"
          />
          <button type="submit" className="bg-orange-500 px-4 text-white">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>
    </header>
  );
}
