import HeroCarousel from "@/components/home/HeroCarousel";
import FlashSaleSection from "@/components/home/FlashSaleSection";
import ProductCard from "@/components/product/ProductCard";
import { Truck, ShieldCheck, RotateCcw, Headphones } from "lucide-react";
import Link from "next/link";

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

async function getProducts(): Promise<Product[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const res = await fetch(`${baseUrl}/api/products?limit=20`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed to fetch");
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return [];
  }
}

const trustBadges = [
  { icon: Truck, title: "Free Delivery", subtitle: "On orders above Rs. 2,000" },
  { icon: RotateCcw, title: "Easy Returns", subtitle: "15-day hassle-free return" },
  { icon: ShieldCheck, title: "Secure Payment", subtitle: "100% safe transactions" },
  { icon: Headphones, title: "24/7 Support", subtitle: "Always here to help" },
];

const categoryCards = [
  { name: "Electronics", href: "/products?category=Electronics", image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=400&auto=format&fit=crop", color: "from-blue-600 to-slate-900" },
  { name: "Fashion", href: "/products?category=Fashion", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=400&auto=format&fit=crop", color: "from-rose-500 to-orange-600" },
  { name: "Home & Living", href: "/products?category=Home", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400&auto=format&fit=crop", color: "from-emerald-600 to-teal-900" },
  { name: "Sports", href: "/products?category=Sports", image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=400&auto=format&fit=crop", color: "from-orange-500 to-red-700" },
];

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* ── Hero Carousel ── */}
      <HeroCarousel />

      {/* ── Trust Badges ── */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-gray-100">
            {trustBadges.map(({ icon: Icon, title, subtitle }) => (
              <div key={title} className="flex items-center gap-3 py-4 px-5">
                <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{title}</p>
                  <p className="text-xs text-gray-500">{subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Flash Sale ── */}
      <FlashSaleSection products={products} />

      {/* ── Shop by Category ── */}
      <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-black text-gray-900">
              Shop by <span className="text-orange-500">Category</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categoryCards.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${cat.color} aspect-[4/3] flex items-end p-4 group`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:scale-110 transition-transform duration-500"
                />
                <span className="relative z-10 text-white font-black text-lg drop-shadow-lg">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Just For You — Main Product Grid ── */}
      <section className="py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-black text-gray-900">
                Just <span className="text-orange-500">For You</span>
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">Curated picks based on what&apos;s trending</p>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-orange-500 hover:text-orange-700 transition-colors hidden sm:block"
            >
              View All Products →
            </Link>
          </div>

          {/* Responsive grid: 2 cols mobile → 3 sm → 4 md → 5 lg */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {products.map((product: Product, index: number) => (
              <ProductCard key={product._id} product={product} index={index} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/25"
            >
              See All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA Banner ── */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
            Sell on <span className="text-orange-500">NexShop</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            Reach millions of customers across Pakistan. Join thousands of successful sellers and grow your business online.
          </p>
          <Link
            href="/sell"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/30"
          >
            Start Selling Today →
          </Link>
        </div>
      </section>
    </div>
  );
}
