import ProductsGrid from "@/components/product/ProductsGrid";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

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

async function getProducts(searchParams: { [key: string]: string | string[] | undefined }): Promise<Product[]> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const url = new URL(`${baseUrl}/api/products`);
    
    if (searchParams.category) {
      url.searchParams.append("category", searchParams.category as string);
    }
    if (searchParams.sale === "true") {
      url.searchParams.append("sale", "true");
    }
    url.searchParams.append("limit", "100"); // Fetch up to 100 products for the products page

    const res = await fetch(url.toString(), {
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

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const products = await getProducts(resolvedParams);
  
  let categoryName = "All Products";
  if (typeof resolvedParams.category === 'string') {
    categoryName = resolvedParams.category;
  } else if (resolvedParams.sale === 'true') {
    categoryName = "Flash Sale";
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-orange-500 transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/products" className="hover:text-orange-500 transition-colors">Products</Link>
          {resolvedParams.category && (
            <>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-900 font-medium">{resolvedParams.category}</span>
            </>
          )}
          {resolvedParams.sale === 'true' && !resolvedParams.category && (
             <>
              <ChevronRight className="w-4 h-4" />
              <span className="text-orange-500 font-bold">Flash Sale</span>
            </>
          )}
        </nav>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-black text-gray-900">
            {categoryName}
          </h1>
          <p className="text-gray-500 mt-2 text-lg">
            Explore our collection of top quality {categoryName.toLowerCase()}
          </p>
        </div>

        {/* Products Grid Component */}
        <ProductsGrid products={products} categoryName={categoryName} />
        
      </div>
    </div>
  );
}
