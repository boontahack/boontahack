import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const userId = session.user.id;

  const [listingCount, activeRentals, pendingRequests, completedRentals, reviews] =
    await Promise.all([
      prisma.listing.count({ where: { ownerId: userId } }),
      prisma.rental.count({
        where: {
          OR: [
            { renterId: userId, status: { in: ["approved", "active"] } },
            { ownerId: userId, status: { in: ["approved", "active"] } },
          ],
        },
      }),
      prisma.rental.count({
        where: { ownerId: userId, status: "pending" },
      }),
      prisma.rental.findMany({
        where: { ownerId: userId, status: "completed" },
        select: { totalPrice: true },
      }),
      prisma.review.findMany({
        where: { revieweeId: userId },
        select: { rating: true },
      }),
    ]);

  const totalEarnings = completedRentals.reduce((sum, r) => sum + r.totalPrice, 0);
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null;

  const stats = [
    {
      label: "My Listings",
      value: listingCount,
      href: "/dashboard/listings",
      icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
    },
    {
      label: "Active Rentals",
      value: activeRentals,
      href: "/dashboard/rentals",
      icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    },
    {
      label: "Pending Requests",
      value: pendingRequests,
      href: "/dashboard/requests",
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    },
    {
      label: "Total Earnings",
      value: formatCurrency(totalEarnings),
      href: "/dashboard/requests",
      icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-heading)] mb-6">
        Welcome back, {session.user.name?.split(" ")[0]}!
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="bg-white rounded-xl border border-gray-100 p-5 hover:shadow-sm transition"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-forest/10 flex items-center justify-center">
                <svg
                  className="h-5 w-5 text-forest"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={stat.icon}
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {avgRating && (
        <div className="bg-white rounded-xl border border-gray-100 p-5">
          <p className="text-sm text-gray-500 mb-1">Average Rating</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              {avgRating.toFixed(1)}
            </span>
            <span className="text-sm text-gray-400">
              from {reviews.length} reviews
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
