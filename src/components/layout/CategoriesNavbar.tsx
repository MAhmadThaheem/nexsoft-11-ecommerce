"use client";

import Link from "next/link";
import {
  Smartphone,
  Shirt,
  Home,
  Monitor,
  Gamepad2,
  Baby,
  Car,
  BookOpen,
  Dumbbell,
  ShoppingBag,
  ChevronRight,
  Menu,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { name: "Electronics", href: "/products?category=Electronics", icon: Monitor },
  { name: "Fashion", href: "/products?category=Fashion", icon: Shirt },
  { name: "Home & Living", href: "/products?category=Home", icon: Home },
  { name: "Phones", href: "/products?category=Phones", icon: Smartphone },
  { name: "Gaming", href: "/products?category=Gaming", icon: Gamepad2 },
  { name: "Sports", href: "/products?category=Sports", icon: Dumbbell },
  { name: "Baby & Kids", href: "/products?category=Baby", icon: Baby },
  { name: "Automotive", href: "/products?category=Automotive", icon: Car },
  { name: "Books", href: "/products?category=Books", icon: BookOpen },
  { name: "All Deals", href: "/products?sale=true", icon: ShoppingBag },
];

export default function CategoriesNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm relative z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-10">

          {/* All Categories button (desktop) */}
          <button
            id="all-categories-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-gray-800 hover:text-orange-500 transition-colors mr-5 shrink-0"
          >
            <Menu className="w-4 h-4" />
            All Categories
          </button>

          {/* Divider */}
          <div className="hidden md:block w-px h-5 bg-gray-200 mr-5" />

          {/* Desktop Category Pills */}
          <div className="hidden md:flex items-center gap-1 overflow-hidden">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.name}
                  href={cat.href}
                  className="flex items-center gap-1 text-xs font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50 px-2.5 py-1 rounded-md transition-all whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.name}
                </Link>
              );
            })}
          </div>

          {/* Flash Sale Badge */}
          <Link
            href="/products?sale=true"
            className="ml-auto shrink-0 flex items-center gap-1 text-xs font-bold text-orange-500 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full hover:bg-orange-500 hover:text-white transition-all"
          >
            ⚡ Flash Sale
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Mobile / Expanded Category Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute left-0 right-0 top-full bg-white border-b border-gray-200 shadow-xl z-50 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 p-3 rounded-lg border border-gray-100 text-sm font-medium text-gray-700 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 transition-all"
                  >
                    <Icon className="w-4 h-4 text-orange-500" />
                    {cat.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
