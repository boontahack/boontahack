import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { formatCurrency } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { DeleteListingButton } from "@/components/gear/DeleteListingButton";
import { ToggleAvailabilityButton } from "@/components/gear/ToggleAvailabilityButton";
import Link from "next/link";

export default async function MyListingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const listings = await prisma.listing.findMany({
    where: { ownerId: session.user.id },
    include: {
      images: { take: 1, orderBy: { order: "asc" } },
      _count: { select: { rentals: true, reviews: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-heading)]">
          My Listings
        </h1>
        <Link
          href="/gear/new"
          className="bg-forest hover:bg-forest-light text-white font-medium text-sm px-4 py-2 rounded-lg transition"
        >
          + New Listing
        </Link>
      </div>

      {listings.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900">No listings yet</h3>
          <p className="mt-2 text-gray-500">Start sharing your gear with the community</p>
          <Link
            href="/gear/new"
            className="inline-block mt-4 bg-forest hover:bg-forest-light text-white font-medium text-sm px-6 py-2.5 rounded-lg transition"
          >
            List Your First Gear
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {listings.map((listing) => (
            <div
              key={listing.id}
              className="bg-white rounded-xl border border-gray-100 p-4 flex items-center gap-4"
            >
              <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-sage/20 to-forest/10 flex items-center justify-center shrink-0">
                <svg className="h-8 w-8 text-forest/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/gear/${listing.id}`}
                  className="font-semibold text-gray-900 hover:text-forest transition line-clamp-1"
                >
                  {listing.title}
                </Link>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm font-medium text-forest">
                    {formatCurrency(listing.pricePerDay)}/day
                  </span>
                  <Badge className="capitalize">{listing.category}</Badge>
                  <Badge variant={listing.available ? "success" : "warning"}>
                    {listing.available ? "Available" : "Unavailable"}
                  </Badge>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  {listing._count.rentals} rentals · {listing._count.reviews} reviews
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <ToggleAvailabilityButton
                  listingId={listing.id}
                  available={listing.available}
                />
                <Link
                  href={`/gear/${listing.id}/edit`}
                  className="text-sm text-gray-500 hover:text-forest transition px-3 py-1.5"
                >
                  Edit
                </Link>
                <DeleteListingButton listingId={listing.id} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
