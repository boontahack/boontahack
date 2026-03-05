import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { formatCurrency, formatDate } from "@/lib/utils";
import { RentalStatusBadge } from "@/components/rental/RentalStatusBadge";
import { CancelRentalButton } from "@/components/rental/CancelRentalButton";
import { ReviewButton } from "@/components/review/ReviewButton";
import Link from "next/link";

export default async function MyRentalsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const rentals = await prisma.rental.findMany({
    where: { renterId: session.user.id },
    include: {
      listing: { select: { id: true, title: true, pricePerDay: true } },
      owner: { select: { name: true, image: true } },
      review: { select: { id: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-heading)] mb-6">
        My Rentals
      </h1>

      {rentals.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <h3 className="text-lg font-medium text-gray-900">No rentals yet</h3>
          <p className="mt-2 text-gray-500">Browse gear to find something to rent</p>
          <Link
            href="/gear"
            className="inline-block mt-4 bg-forest hover:bg-forest-light text-white font-medium text-sm px-6 py-2.5 rounded-lg transition"
          >
            Browse Gear
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {rentals.map((rental) => (
            <div
              key={rental.id}
              className="bg-white rounded-xl border border-gray-100 p-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <Link
                    href={`/gear/${rental.listing.id}`}
                    className="font-semibold text-gray-900 hover:text-forest transition"
                  >
                    {rental.listing.title}
                  </Link>
                  <p className="text-sm text-gray-500 mt-1">
                    Owner: {rental.owner.name}
                  </p>
                </div>
                <RentalStatusBadge status={rental.status} />
              </div>
              <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                <span>
                  {formatDate(rental.startDate)} — {formatDate(rental.endDate)}
                </span>
                <span className="font-medium text-gray-900">
                  {formatCurrency(rental.totalPrice)}
                </span>
              </div>
              {rental.note && (
                <p className="text-sm text-gray-400 mt-2 italic">
                  &quot;{rental.note}&quot;
                </p>
              )}
              <div className="flex gap-2 mt-3">
                {(rental.status === "pending" || rental.status === "approved") && (
                  <CancelRentalButton rentalId={rental.id} />
                )}
                {rental.status === "completed" && !rental.review && (
                  <ReviewButton
                    rentalId={rental.id}
                    listingTitle={rental.listing.title}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
