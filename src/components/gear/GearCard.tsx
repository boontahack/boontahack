import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

interface GearCardProps {
  id: string;
  title: string;
  pricePerDay: number;
  category: string;
  condition: string;
  location: string;
  imageUrl?: string | null;
  avgRating?: number | null;
  reviewCount?: number;
  available?: boolean;
}

export function GearCard({
  id,
  title,
  pricePerDay,
  category,
  condition,
  location,
  avgRating,
  reviewCount,
  available = true,
}: GearCardProps) {
  return (
    <Link
      href={`/gear/${id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition"
    >
      <div className="aspect-[4/3] bg-gradient-to-br from-sage/20 to-forest/10 relative overflow-hidden flex items-center justify-center">
        <svg
          className="h-16 w-16 text-forest/20"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
          />
        </svg>
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-medium text-gray-700 capitalize">
            {category}
          </span>
        </div>
        {!available && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <Badge variant="warning">Unavailable</Badge>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 group-hover:text-forest transition line-clamp-1">
          {title}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          <p className="text-sm text-gray-500 flex items-center gap-1">
            <svg
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {location}
          </p>
          <span className="text-gray-300">·</span>
          <span className="text-xs text-gray-400 capitalize">{condition}</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-forest">
            {formatCurrency(pricePerDay)}
            <span className="text-sm font-normal text-gray-400">/day</span>
          </span>
          {avgRating != null && reviewCount != null && reviewCount > 0 && (
            <div className="flex items-center gap-1 text-sm">
              <svg
                className="h-4 w-4 text-earth"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-gray-600">
                {avgRating.toFixed(1)} ({reviewCount})
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
