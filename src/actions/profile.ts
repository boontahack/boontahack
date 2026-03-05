"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const name = formData.get("name") as string;
  const bio = formData.get("bio") as string;
  const location = formData.get("location") as string;
  const phone = formData.get("phone") as string;
  const image = formData.get("image") as string;

  await prisma.user.update({
    where: { id: session.user.id },
    data: {
      name: name || undefined,
      bio: bio || null,
      location: location || null,
      phone: phone || null,
      image: image || undefined,
    },
  });

  revalidatePath("/dashboard/profile");
  revalidatePath(`/profile/${session.user.id}`);
  return { success: true };
}
