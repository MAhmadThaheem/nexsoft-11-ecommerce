"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShoppingCart, Star, Heart } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import toast from "react-hot-toast";
import { useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  mainImage: string;
  category: string;
  brand: string;
  ratingsAverage: number;
  numReviews: number;
  stock: number;
}

interface ProductCardProps {
  product: Product;
  index?: number;
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-3.5 h-3.5 ${star <= Math.round(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-200"}`}
          />
        ))}
      </div>
      <span className="text-xs text-gray-400">({count})</span>
    </div>
  );
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);
  const { userInfo } = useAuthStore();
  const router = useRouter();
  const [isWishlisted, setIsWishlisted] = useState(false);

  const discountPercent =
    product.discountPrice
      ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
      : 0;

  const finalPrice = product.discountPrice ?? product.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!userInfo) {
      toast.error("Please login to add items to cart");
      router.push("/login");
      return;
    }

    addToCart({
      _id: product._id,
      name: product.title,
      price: finalPrice,
      image: product.mainImage,
      qty: 1,
    });
    toast.success(`${product.title.substring(0, 30)}... added!`);
    router.push("/cart");
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
    toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist ❤️");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
      className="group relative"
    >
      <Link href={`/products/${product.slug}`} className="block">
        {/* Fixed total card height — every card is exactly 420px */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden card-shadow hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
             style={{ height: "420px" }}>

          {/* ── Image — fixed 208px ── */}
          <div className="relative overflow-hidden bg-gray-50 shrink-0" style={{ height: "208px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.mainImage}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Discount Badge */}
            {discountPercent > 0 && (
              <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-black px-2 py-0.5 rounded-md">
                -{discountPercent}%
              </div>
            )}

            {/* Category Badge */}
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-600 text-xs font-medium px-2 py-0.5 rounded-full border border-gray-100">
              {product.category}
            </div>

            {/* Wishlist Button */}
            <button
              onClick={handleWishlist}
              aria-label="Add to wishlist"
              className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110"
            >
              <Heart
                className={`w-4 h-4 transition-colors ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400 hover:text-red-400"}`}
              />
            </button>

            {/* Out of Stock Overlay */}
            {product.stock === 0 && (
              <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                <span className="bg-gray-800 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  Out of Stock
                </span>
              </div>
            )}
          </div>

          {/* ── Content — fixed 212px, flex-col so bottom items are pinned ── */}
          <div className="flex flex-col p-4" style={{ height: "212px" }}>

            {/* Brand — fixed 1 line */}
            <p className="text-xs font-semibold text-orange-500 uppercase tracking-wide h-4 overflow-hidden">
              {product.brand}
            </p>

            {/* Title — always exactly 2 lines tall */}
            <h3
              className="text-sm font-semibold text-gray-900 leading-snug group-hover:text-orange-600 transition-colors mt-1 overflow-hidden"
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                height: "2.6rem",   /* exactly 2 lines */
              }}
            >
              {product.title}
            </h3>

            {/* Stars — fixed 1 line */}
            <div className="mt-2">
              <StarRating rating={product.ratingsAverage} count={product.numReviews} />
            </div>

            {/* Spacer pushes price + button to bottom */}
            <div className="flex-1" />

            {/* Price — fixed line */}
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-black text-orange-500">
                Rs. {finalPrice.toLocaleString()}
              </span>
              {product.discountPrice && (
                <span className="text-sm text-gray-400 line-through">
                  Rs. {product.price.toLocaleString()}
                </span>
              )}
            </div>

            {/* Add to Cart — always at very bottom */}
            <div className="mt-2 pt-2 border-t border-gray-100">
              <motion.button
                whileTap={{ scale: 0.96 }}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-300
                  ${product.stock === 0
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-gray-50 text-gray-700 border border-gray-200 hover:bg-orange-500 hover:text-white hover:border-orange-500 hover:shadow-md group-hover:bg-orange-500 group-hover:text-white group-hover:border-orange-500"
                  }`}
              >
                <ShoppingCart className="w-4 h-4" />
                {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
              </motion.button>
            </div>
          </div>

        </div>
      </Link>
    </motion.div>
  );
}
