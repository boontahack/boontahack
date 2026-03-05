import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { formatCurrency, formatDate } from "@/lib/utils";
import { RentalStatusBadge } from "@/components/rental/RentalStatusBadge";
import { RentalActionButtons } from "@/components/rental/RentalActionButtons";
import Link from "next/link";

export default async function RequestsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const rentals = await prisma.rental.findMany({
    where: { ownerId: session.user.id },
    include: {
      listing: { select: { id: true, title: true } },
      renter: { select: { name: true, image: true, email: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-heading)] mb-6">
        Rental Requests
      </h1>

      {rentals.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <h3 className="text-lg font-medium text-gray-900">No requests yet</h3>
          <p className="mt-2 text-gray-500">
            When someone requests your gear, it will appear here
          </p>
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
                    Requested by: {rental.renter.name} ({rental.renter.email})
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
              <RentalActionButtons
                rentalId={rental.id}
                status={rental.status}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
