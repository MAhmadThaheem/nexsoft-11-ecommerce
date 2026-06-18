export default function ProductCardSkeleton() {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden card-shadow">
      {/* Image Skeleton */}
      <div className="skeleton h-52 w-full" />

      {/* Content Skeleton */}
      <div className="p-4 space-y-3">
        {/* Brand */}
        <div className="skeleton h-3 w-16 rounded-md" />

        {/* Title */}
        <div className="space-y-1.5">
          <div className="skeleton h-4 w-full rounded-md" />
          <div className="skeleton h-4 w-3/4 rounded-md" />
        </div>

        {/* Stars */}
        <div className="skeleton h-3 w-24 rounded-md" />

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <div className="skeleton h-5 w-24 rounded-md" />
          <div className="skeleton h-3 w-16 rounded-md" />
        </div>

        {/* Button */}
        <div className="pt-3 border-t border-gray-100">
          <div className="skeleton h-9 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
