import { prisma } from "@/lib/prisma";
import { GearCard } from "@/components/gear/GearCard";
import { GearFilters } from "@/components/gear/GearFilters";
import { Suspense } from "react";

interface Props {
  searchParams: Promise<{
    category?: string;
    q?: string;
    page?: string;
  }>;
}

export default async function BrowseGearPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const take = 12;

  const where: Record<string, unknown> = { available: true };
  if (params.category) where.category = params.category;
  if (params.q) where.title = { contains: params.q };

  const [listings, total] = await Promise.all([
    prisma.listing.findMany({
      where,
      include: {
        images: { take: 1, orderBy: { order: "asc" } },
        reviews: { select: { rating: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * take,
      take,
    }),
    prisma.listing.count({ where }),
  ]);

  const totalPages = Math.ceil(total / take);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 font-[family-name:var(--font-heading)]">
          Browse Gear
        </h1>
        <p className="text-gray-500 mt-2">
          {total} {total === 1 ? "item" : "items"} available
        </p>
      </div>

      <Suspense>
        <GearFilters />
      </Suspense>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {listings.map((listing) => {
          const avgRating =
            listing.reviews.length > 0
              ? listing.reviews.reduce((sum, r) => sum + r.rating, 0) /
                listing.reviews.length
              : null;

          return (
            <GearCard
              key={listing.id}
              id={listing.id}
              title={listing.title}
              pricePerDay={listing.pricePerDay}
              category={listing.category}
              condition={listing.condition}
              location={listing.location}
              imageUrl={listing.images[0]?.url}
              avgRating={avgRating}
              reviewCount={listing.reviews.length}
            />
          );
        })}
      </div>

      {listings.length === 0 && (
        <div className="text-center py-16">
          <svg
            className="mx-auto h-16 w-16 text-gray-300"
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
          <h3 className="mt-4 text-lg font-medium text-gray-900">
            No gear found
          </h3>
          <p className="mt-2 text-gray-500">
            Try adjusting your search or filters
          </p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <a
              key={p}
              href={`/gear?${new URLSearchParams({
                ...(params.category ? { category: params.category } : {}),
                ...(params.q ? { q: params.q } : {}),
                page: String(p),
              }).toString()}`}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                p === page
                  ? "bg-forest text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {p}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
