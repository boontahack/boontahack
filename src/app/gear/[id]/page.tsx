import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { notFound } from "next/navigation";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { RentalRequestForm } from "@/components/rental/RentalRequestForm";
import { MessageOwnerButton } from "@/components/messaging/MessageOwnerButton";
import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function GearDetailPage({ params }: Props) {
  const { id } = await params;
  const session = await auth();

  const listing = await prisma.listing.findUnique({
    where: { id },
    include: {
      images: { orderBy: { order: "asc" } },
      owner: {
        select: { id: true, name: true, image: true, location: true, createdAt: true },
      },
      reviews: {
        include: {
          reviewer: { select: { name: true, image: true } },
        },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!listing) notFound();

  const avgRating =
    listing.reviews.length > 0
      ? listing.reviews.reduce((sum, r) => sum + r.rating, 0) /
        listing.reviews.length
      : null;

  const isOwner = session?.user?.id === listing.ownerId;

  const conditionLabels: Record<string, string> = {
    "like-new": "Like New",
    good: "Good",
    fair: "Fair",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Image */}
          <div className="aspect-[16/9] bg-gradient-to-br from-sage/20 to-forest/10 rounded-2xl overflow-hidden flex items-center justify-center">
            <svg
              className="h-24 w-24 text-forest/20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>

          {/* Details */}
          <div>
            <div className="flex items-start justify-between">
              <div>
                <div className="flex gap-2 mb-2">
                  <Badge className="capitalize">{listing.category}</Badge>
                  <Badge variant={listing.available ? "success" : "warning"}>
                    {listing.available ? "Available" : "Unavailable"}
                  </Badge>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 font-[family-name:var(--font-heading)]">
                  {listing.title}
                </h1>
              </div>
              {isOwner && (
                <Link
                  href={`/gear/${listing.id}/edit`}
                  className="text-sm text-forest font-medium hover:underline"
                >
                  Edit
                </Link>
              )}
            </div>

            <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {listing.location}
              </span>
              <span>Condition: {conditionLabels[listing.condition] || listing.condition}</span>
              {avgRating && (
                <span className="flex items-center gap-1">
                  <StarRating rating={Math.round(avgRating)} size="sm" />
                  {avgRating.toFixed(1)} ({listing.reviews.length} reviews)
                </span>
              )}
            </div>

            <div className="mt-6 prose prose-gray max-w-none">
              <p className="text-gray-600 whitespace-pre-line">{listing.description}</p>
            </div>
          </div>

          {/* Reviews */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Reviews ({listing.reviews.length})
            </h2>
            {listing.reviews.length > 0 ? (
              <div className="space-y-4">
                {listing.reviews.map((review) => (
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
                    <p className="mt-3 text-gray-600 text-sm">{review.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-400 text-sm">No reviews yet</p>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Price Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24">
            <div className="text-3xl font-bold text-forest">
              {formatCurrency(listing.pricePerDay)}
              <span className="text-base font-normal text-gray-400">/day</span>
            </div>

            {!isOwner && session && listing.available && (
              <div className="mt-6">
                <RentalRequestForm
                  listingId={listing.id}
                  pricePerDay={listing.pricePerDay}
                />
              </div>
            )}

            {!session && (
              <div className="mt-6">
                <Link
                  href="/login"
                  className="block w-full text-center bg-forest hover:bg-forest-light text-white font-medium py-2.5 px-4 rounded-lg transition"
                >
                  Sign in to rent
                </Link>
              </div>
            )}

            {!isOwner && session && (
              <div className="mt-4">
                <MessageOwnerButton
                  ownerId={listing.ownerId}
                  listingId={listing.id}
                />
              </div>
            )}
          </div>

          {/* Owner Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 mb-4">Listed by</h3>
            <Link
              href={`/profile/${listing.owner.id}`}
              className="flex items-center gap-3 hover:bg-gray-50 -mx-2 px-2 py-2 rounded-lg transition"
            >
              <Avatar
                src={listing.owner.image}
                name={listing.owner.name}
                size="md"
              />
              <div>
                <p className="font-medium text-gray-900">{listing.owner.name}</p>
                <p className="text-sm text-gray-500">
                  {listing.owner.location || "Location not set"}
                </p>
              </div>
            </Link>
            <p className="text-xs text-gray-400 mt-3">
              Member since {formatDate(listing.owner.createdAt)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
