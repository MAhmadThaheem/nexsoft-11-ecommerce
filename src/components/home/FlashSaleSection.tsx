"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Zap, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface FlashProduct {
  _id: string;
  title: string;
  price: number;
  discountPrice?: number;
  mainImage: string;
  ratingsAverage: number;
  numReviews: number;
  category: string;
  slug: string;
}

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function calculate() {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      const hours = Math.floor(diff / 1000 / 60 / 60);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ hours, minutes, seconds });
    }
    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} className={`w-3 h-3 ${star <= Math.round(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function FlashSaleSection({ products }: { products: FlashProduct[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const addToCart = useCartStore((state) => state.addToCart);
  const { userInfo } = useAuthStore();
  const router = useRouter();

  // Flash sale ends in ~8 hours from now
  const saleEnd = useRef(new Date(Date.now() + 8 * 60 * 60 * 1000));
  const { hours, minutes, seconds } = useCountdown(saleEnd.current);

  const flashProducts = products.filter((p) => p.discountPrice);

  const scrollBy = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  if (flashProducts.length === 0) return null;

  return (
    <section className="py-8 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-orange-500 text-white px-3 py-1.5 rounded-lg">
              <Zap className="w-4 h-4 fill-white" />
              <span className="font-black text-sm uppercase tracking-wide">Flash Sale</span>
            </div>

            {/* Countdown */}
            <div className="flex items-center gap-1 text-sm">
              <span className="text-gray-500 font-medium">Ends in:</span>
              <span className="countdown-box">{String(hours).padStart(2, "0")}</span>
              <span className="font-bold text-gray-700">:</span>
              <span className="countdown-box">{String(minutes).padStart(2, "0")}</span>
              <span className="font-bold text-gray-700">:</span>
              <span className="countdown-box">{String(seconds).padStart(2, "0")}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={() => scrollBy(-1)} aria-label="Scroll left" className="w-8 h-8 bg-gray-100 hover:bg-orange-100 hover:text-orange-600 rounded-full flex items-center justify-center transition-colors">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => scrollBy(1)} aria-label="Scroll right" className="w-8 h-8 bg-gray-100 hover:bg-orange-100 hover:text-orange-600 rounded-full flex items-center justify-center transition-colors">
              <ChevronRight className="w-4 h-4" />
            </button>
            <Link href="/products?sale=true" className="text-sm font-semibold text-orange-500 hover:text-orange-700 transition-colors hidden sm:block">
              See All →
            </Link>
          </div>
        </div>

        {/* Horizontal Scroll Row */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-2"
        >
          {flashProducts.map((product, index) => {
            const discount = product.discountPrice
              ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
              : 0;

            return (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="shrink-0 w-52 bg-white border border-gray-200 rounded-xl overflow-hidden hover:border-orange-300 hover:shadow-lg transition-all duration-300 group flex flex-col"
              >
                {/* Image */}
                <div className="relative h-40 bg-gray-50 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.mainImage}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Discount Badge */}
                  <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs font-black px-2 py-0.5 rounded">
                    -{discount}%
                  </div>
                </div>

                {/* Info */}
                <div className="p-3 flex flex-col flex-1">
                  <p className="text-xs text-gray-800 font-medium line-clamp-2 mb-1 min-h-[2rem]">{product.title}</p>
                  <StarRating rating={product.ratingsAverage} />
                  <div className="mt-auto pt-1.5 flex items-baseline gap-1.5">
                    <span className="text-orange-500 font-black text-base">
                      Rs. {product.discountPrice?.toLocaleString()}
                    </span>
                    <span className="text-gray-400 line-through text-xs">
                      Rs. {product.price.toLocaleString()}
                    </span>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      if (!userInfo) {
                        toast.error("Please login to add items to cart");
                        router.push("/login");
                        return;
                      }
                      addToCart({
                        _id: product._id,
                        name: product.title,
                        price: product.discountPrice ?? product.price,
                        image: product.mainImage,
                        qty: 1,
                      });
                      toast.success("Added to cart!");
                      router.push("/cart");
                    }}
                    className="mt-2 w-full bg-orange-500 hover:bg-orange-600 text-white text-xs font-semibold py-1.5 rounded-lg transition-colors"
                  >
                    Add to Cart
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
