import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { StarRating } from "@/components/ui/StarRating";
import { GearCard } from "@/components/gear/GearCard";

interface Props {
  params: Promise<{ userId: string }>;
}

export default async function PublicProfilePage({ params }: Props) {
  const { userId } = await params;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      listings: {
        where: { available: true },
        include: {
          images: { take: 1, orderBy: { order: "asc" } },
          reviews: { select: { rating: true } },
        },
        orderBy: { createdAt: "desc" },
      },
      reviewsReceived: {
        include: {
          reviewer: { select: { name: true, image: true } },
          listing: { select: { title: true } },
        },
        orderBy: { createdAt: "desc" },
        take: 10,
      },
    },
  });

  if (!user) notFound();

  const avgRating =
    user.reviewsReceived.length > 0
      ? user.reviewsReceived.reduce((sum, r) => sum + r.rating, 0) /
        user.reviewsReceived.length
      : null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Profile Header */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 mb-8">
        <div className="flex items-start gap-6">
          <Avatar src={user.image} name={user.name} size="lg" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-heading)]">
              {user.name}
            </h1>
            {user.location && (
              <p className="text-gray-500 flex items-center gap-1 mt-1">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {user.location}
              </p>
            )}
            {user.bio && (
              <p className="mt-3 text-gray-600">{user.bio}</p>
            )}
            <div className="flex items-center gap-4 mt-3 text-sm text-gray-400">
              <span>Member since {formatDate(user.createdAt)}</span>
              {avgRating && (
                <span className="flex items-center gap-1">
                  <StarRating rating={Math.round(avgRating)} size="sm" />
                  {avgRating.toFixed(1)} ({user.reviewsReceived.length} reviews)
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Listings */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Gear ({user.listings.length})
        </h2>
        {user.listings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {user.listings.map((listing) => {
              const listingAvg =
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
                  avgRating={listingAvg}
                  reviewCount={listing.reviews.length}
                />
              );
            })}
          </div>
        ) : (
          <p className="text-gray-400 text-sm">No gear listed</p>
        )}
      </div>

      {/* Reviews */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Reviews ({user.reviewsReceived.length})
        </h2>
        {user.reviewsReceived.length > 0 ? (
          <div className="space-y-3">
            {user.reviewsReceived.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-xl border border-gray-100 p-4"
              >
                <div className="flex items-center gap-3">
                  <Avatar
                    src={review.reviewer.image}
                    name={review.reviewer.name}
                    size="sm"
                  />
                  <div>
                    <p className="font-medium text-gray-900 text-sm">
                      {review.reviewer.name}
                    </p>
                    <div className="flex items-center gap-2">
                      <StarRating rating={review.rating} size="sm" />
                      <span className="text-xs text-gray-400">
                        {formatDate(review.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {review.listing.title}
                </p>
                <p className="mt-2 text-gray-600 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-sm">No reviews yet</p>
        )}
      </div>
    </div>
  );
}
