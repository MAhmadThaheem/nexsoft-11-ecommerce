"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    badge: "New Arrivals",
    title: "Samsung Galaxy\nS25 Ultra",
    subtitle: "200MP AI Camera • Snapdragon 8 Elite • Built-in S Pen",
    cta: "Shop Now",
    ctaHref: "/products?category=Electronics",
    discount: "10% OFF",
    bg: "from-slate-900 via-blue-950 to-slate-900",
    accentColor: "text-sky-400",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?q=80&w=700&auto=format&fit=crop",
    imgAlt: "Samsung Galaxy S25 Ultra",
  },
  {
    id: 2,
    badge: "Flash Deal",
    title: "MacBook Pro M4\n14-inch",
    subtitle: "Up to 22 hrs battery • M4 Pro Chip • Liquid Retina XDR",
    cta: "Grab the Deal",
    ctaHref: "/products?category=Electronics",
    discount: "Save Rs. 50,000",
    bg: "from-gray-900 via-gray-800 to-gray-900",
    accentColor: "text-orange-400",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=700&auto=format&fit=crop",
    imgAlt: "MacBook Pro M4",
  },
  {
    id: 3,
    badge: "Summer Fashion",
    title: "Style Without\nLimits",
    subtitle: "Thousands of new fashion arrivals — shop the latest trends",
    cta: "Explore Fashion",
    ctaHref: "/products?category=Fashion",
    discount: "Up to 50% OFF",
    bg: "from-rose-900 via-orange-900 to-slate-900",
    accentColor: "text-orange-400",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=700&auto=format&fit=crop",
    imgAlt: "Fashion Collection",
  },
  {
    id: 4,
    badge: "Audio Week",
    title: "Sony WH-1000XM6\nNoise Cancelling",
    subtitle: "40 hr battery • Industry-leading ANC • Hi-Res Audio",
    cta: "Listen Now",
    ctaHref: "/products?category=Electronics",
    discount: "Rs. 15,000 OFF",
    bg: "from-neutral-900 via-neutral-800 to-black",
    accentColor: "text-emerald-400",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=700&auto=format&fit=crop",
    imgAlt: "Sony Headphones",
  },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = useCallback(
    (index: number) => {
      setDirection(index > current ? 1 : -1);
      setCurrent(index);
    },
    [current]
  );

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({
      x: dir > 0 ? "-100%" : "100%",
      opacity: 0,
    }),
  };

  return (
    <div className="relative w-full overflow-hidden select-none" style={{ height: "clamp(300px, 50vw, 500px)" }}>
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={slide.id}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
          className={`absolute inset-0 bg-gradient-to-r ${slide.bg} flex items-center`}
        >
          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 w-full flex items-center justify-between gap-8">
            {/* Text Content */}
            <div className="flex-1 max-w-xl z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-block"
              >
                <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {slide.badge}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight whitespace-pre-line"
              >
                {slide.title}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-3 text-sm sm:text-base text-gray-300 max-w-sm"
              >
                {slide.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 flex items-center gap-4"
              >
                <Link
                  href={slide.ctaHref}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-6 py-3 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/30 text-sm sm:text-base"
                >
                  {slide.cta}
                </Link>
                <span className={`text-sm font-bold ${slide.accentColor} bg-white/10 px-3 py-1 rounded-full`}>
                  {slide.discount}
                </span>
              </motion.div>
            </div>

            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="hidden sm:flex flex-1 justify-center items-center"
            >
              {/* Layered glow + wide rectangular image */}
              <div className="relative">

                {/* Layer 1 — large blurred colour glow behind image */}
                <div
                  className="absolute -inset-6 rounded-3xl opacity-50"
                  style={{
                    background: "radial-gradient(ellipse at center, rgba(255,255,255,0.25) 0%, transparent 70%)",
                    filter: "blur(24px)",
                  }}
                />

                {/* Layer 2 — medium sharp glow ring */}
                <div
                  className="absolute -inset-1 rounded-2xl opacity-60"
                  style={{
                    boxShadow: "0 0 30px 8px rgba(255,255,255,0.12)",
                  }}
                />

                {/* Layer 3 — the actual image container: wide 16:9 rectangle */}
                <div
                  className="relative overflow-hidden rounded-2xl"
                  style={{
                    width: "clamp(260px, 36vw, 440px)",
                    height: "clamp(160px, 22vw, 270px)",
                    boxShadow:
                      "0 0 0 1.5px rgba(255,255,255,0.18), 0 8px 32px rgba(0,0,0,0.55), 0 24px 64px rgba(0,0,0,0.35)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.image}
                    alt={slide.imgAlt}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />

                  {/* Bottom fade — image melts into the slide gradient */}
                  <div
                    className="absolute bottom-0 left-0 right-0 h-16"
                    style={{
                      background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent)",
                    }}
                  />

                  {/* Subtle inner border overlay */}
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 pointer-events-none" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/40 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`carousel-dot ${i === current ? "active" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
