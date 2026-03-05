"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createReview(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const rentalId = formData.get("rentalId") as string;
  const rating = Number(formData.get("rating"));
  const comment = formData.get("comment") as string;

  if (!rating || rating < 1 || rating > 5) {
    return { error: "Rating must be between 1 and 5" };
  }
  if (!comment?.trim()) {
    return { error: "Please write a comment" };
  }

  const rental = await prisma.rental.findUnique({
    where: { id: rentalId },
    include: { review: true },
  });

  if (!rental) throw new Error("Rental not found");
  if (rental.renterId !== session.user.id) {
    return { error: "You can only review rentals you made" };
  }
  if (rental.status !== "completed") {
    return { error: "You can only review completed rentals" };
  }
  if (rental.review) {
    return { error: "You already reviewed this rental" };
  }

  await prisma.review.create({
    data: {
      rating,
      comment,
      reviewerId: session.user.id,
      revieweeId: rental.ownerId,
      listingId: rental.listingId,
      rentalId,
    },
  });

  revalidatePath(`/gear/${rental.listingId}`);
  revalidatePath("/dashboard/reviews");
  return { success: true };
}
