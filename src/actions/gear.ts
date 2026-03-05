"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createListing(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const pricePerDay = Number(formData.get("pricePerDay"));
  const category = formData.get("category") as string;
  const condition = formData.get("condition") as string;
  const location = formData.get("location") as string;
  const imageUrlsRaw = formData.get("imageUrls") as string;

  if (!title || !description || !pricePerDay || !category || !condition || !location) {
    return { error: "All fields are required" };
  }

  const imageUrls: string[] = imageUrlsRaw ? JSON.parse(imageUrlsRaw) : [];

  const listing = await prisma.listing.create({
    data: {
      title,
      description,
      pricePerDay,
      category,
      condition,
      location,
      ownerId: session.user.id,
      images: {
        create: imageUrls.map((url: string, i: number) => ({ url, order: i })),
      },
    },
  });

  revalidatePath("/gear");
  revalidatePath("/dashboard/listings");
  redirect(`/gear/${listing.id}`);
}

export async function updateListing(id: string, formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const listing = await prisma.listing.findUnique({ where: { id } });
  if (!listing || listing.ownerId !== session.user.id) {
    throw new Error("Not authorized to edit this listing");
  }

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const pricePerDay = Number(formData.get("pricePerDay"));
  const category = formData.get("category") as string;
  const condition = formData.get("condition") as string;
  const location = formData.get("location") as string;
  const imageUrlsRaw = formData.get("imageUrls") as string;
  const imageUrls: string[] = imageUrlsRaw ? JSON.parse(imageUrlsRaw) : [];

  await prisma.listingImage.deleteMany({ where: { listingId: id } });

  await prisma.listing.update({
    where: { id },
    data: {
      title,
      description,
      pricePerDay,
      category,
      condition,
      location,
      images: {
        create: imageUrls.map((url: string, i: number) => ({ url, order: i })),
      },
    },
  });

  revalidatePath("/gear");
  revalidatePath(`/gear/${id}`);
  revalidatePath("/dashboard/listings");
  redirect(`/gear/${id}`);
}

export async function deleteListing(id: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const listing = await prisma.listing.findUnique({ where: { id } });
  if (!listing || listing.ownerId !== session.user.id) {
    throw new Error("Not authorized to delete this listing");
  }

  await prisma.listing.delete({ where: { id } });

  revalidatePath("/gear");
  revalidatePath("/dashboard/listings");
  redirect("/dashboard/listings");
}

export async function toggleListingAvailability(id: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const listing = await prisma.listing.findUnique({ where: { id } });
  if (!listing || listing.ownerId !== session.user.id) {
    throw new Error("Not authorized");
  }

  await prisma.listing.update({
    where: { id },
    data: { available: !listing.available },
  });

  revalidatePath("/gear");
  revalidatePath(`/gear/${id}`);
  revalidatePath("/dashboard/listings");
}
