import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { StarRating } from "@/components/ui/StarRating";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export default async function ReviewsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const [received, given] = await Promise.all([
    prisma.review.findMany({
      where: { revieweeId: session.user.id },
      include: {
        reviewer: { select: { name: true, image: true } },
        listing: { select: { id: true, title: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.review.findMany({
      where: { reviewerId: session.user.id },
      include: {
        reviewee: { select: { name: true, image: true } },
        listing: { select: { id: true, title: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-heading)] mb-6">
        Reviews
      </h1>

      <div className="space-y-8">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Reviews Received ({received.length})
          </h2>
          {received.length === 0 ? (
            <p className="text-gray-400 text-sm">No reviews received yet</p>
          ) : (
            <div className="space-y-3">
              {received.map((review) => (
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
                  <Link
                    href={`/gear/${review.listing.id}`}
                    className="text-xs text-forest hover:underline mt-1 block"
                  >
                    {review.listing.title}
                  </Link>
                  <p className="mt-2 text-gray-600 text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Reviews Given ({given.length})
          </h2>
          {given.length === 0 ? (
            <p className="text-gray-400 text-sm">No reviews given yet</p>
          ) : (
            <div className="space-y-3">
              {given.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-xl border border-gray-100 p-4"
                >
                  <div className="flex items-center gap-3">
                    <Avatar
                      src={review.reviewee.image}
                      name={review.reviewee.name}
                      size="sm"
                    />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        To: {review.reviewee.name}
                      </p>
                      <div className="flex items-center gap-2">
                        <StarRating rating={review.rating} size="sm" />
                        <span className="text-xs text-gray-400">
                          {formatDate(review.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Link
                    href={`/gear/${review.listing.id}`}
                    className="text-xs text-forest hover:underline mt-1 block"
                  >
                    {review.listing.title}
                  </Link>
                  <p className="mt-2 text-gray-600 text-sm">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
