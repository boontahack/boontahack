"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createRentalRequest(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const listingId = formData.get("listingId") as string;
  const startDate = new Date(formData.get("startDate") as string);
  const endDate = new Date(formData.get("endDate") as string);
  const note = formData.get("note") as string;

  const listing = await prisma.listing.findUnique({ where: { id: listingId } });
  if (!listing) throw new Error("Listing not found");
  if (listing.ownerId === session.user.id) {
    return { error: "You cannot rent your own gear" };
  }

  const days = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (days < 1) return { error: "Rental must be at least 1 day" };

  const totalPrice = days * listing.pricePerDay;

  await prisma.rental.create({
    data: {
      startDate,
      endDate,
      totalPrice,
      note: note || null,
      renterId: session.user.id,
      ownerId: listing.ownerId,
      listingId,
    },
  });

  revalidatePath("/dashboard/rentals");
  revalidatePath("/dashboard/requests");
  return { success: true };
}

export async function approveRental(rentalId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const rental = await prisma.rental.findUnique({ where: { id: rentalId } });
  if (!rental || rental.ownerId !== session.user.id) {
    throw new Error("Not authorized");
  }

  await prisma.rental.update({
    where: { id: rentalId },
    data: { status: "approved" },
  });

  revalidatePath("/dashboard/requests");
  revalidatePath("/dashboard/rentals");
}

export async function denyRental(rentalId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const rental = await prisma.rental.findUnique({ where: { id: rentalId } });
  if (!rental || rental.ownerId !== session.user.id) {
    throw new Error("Not authorized");
  }

  await prisma.rental.update({
    where: { id: rentalId },
    data: { status: "denied" },
  });

  revalidatePath("/dashboard/requests");
  revalidatePath("/dashboard/rentals");
}

export async function cancelRental(rentalId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const rental = await prisma.rental.findUnique({ where: { id: rentalId } });
  if (!rental || rental.renterId !== session.user.id) {
    throw new Error("Not authorized");
  }
  if (rental.status !== "pending" && rental.status !== "approved") {
    return { error: "Cannot cancel this rental" };
  }

  await prisma.rental.update({
    where: { id: rentalId },
    data: { status: "cancelled" },
  });

  revalidatePath("/dashboard/rentals");
  revalidatePath("/dashboard/requests");
}

export async function completeRental(rentalId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const rental = await prisma.rental.findUnique({ where: { id: rentalId } });
  if (!rental || rental.ownerId !== session.user.id) {
    throw new Error("Not authorized");
  }

  await prisma.rental.update({
    where: { id: rentalId },
    data: { status: "completed" },
  });

  revalidatePath("/dashboard/requests");
  revalidatePath("/dashboard/rentals");
}
