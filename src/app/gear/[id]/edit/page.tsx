import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { notFound, redirect } from "next/navigation";
import { updateListing } from "@/actions/gear";
import { GearForm } from "@/components/gear/GearForm";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditGearPage({ params }: Props) {
  const { id } = await params;
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const listing = await prisma.listing.findUnique({
    where: { id },
    include: { images: { orderBy: { order: "asc" } } },
  });

  if (!listing || listing.ownerId !== session.user.id) notFound();

  const boundAction = updateListing.bind(null, id);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 font-[family-name:var(--font-heading)] mb-8">
        Edit Listing
      </h1>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <GearForm
          action={boundAction}
          initialData={{
            title: listing.title,
            description: listing.description,
            pricePerDay: listing.pricePerDay,
            category: listing.category,
            condition: listing.condition,
            location: listing.location,
            imageUrls: listing.images.map((img) => img.url),
          }}
          submitLabel="Update Listing"
        />
      </div>
    </div>
  );
}
