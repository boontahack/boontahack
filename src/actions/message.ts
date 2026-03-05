"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function sendMessage(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const content = formData.get("content") as string;
  const conversationId = formData.get("conversationId") as string | null;
  const recipientId = formData.get("recipientId") as string | null;
  const listingId = formData.get("listingId") as string | null;

  if (!content?.trim()) return { error: "Message cannot be empty" };

  let convId = conversationId;

  if (!convId && recipientId) {
    // Find existing conversation between these users
    const existing = await prisma.conversation.findFirst({
      where: {
        AND: [
          { participants: { some: { userId: session.user.id } } },
          { participants: { some: { userId: recipientId } } },
        ],
        ...(listingId ? { listingId } : {}),
      },
    });

    if (existing) {
      convId = existing.id;
    } else {
      const conversation = await prisma.conversation.create({
        data: {
          listingId,
          participants: {
            create: [
              { userId: session.user.id },
              { userId: recipientId },
            ],
          },
        },
      });
      convId = conversation.id;
    }
  }

  if (!convId) return { error: "No conversation specified" };

  await prisma.message.create({
    data: {
      content,
      senderId: session.user.id,
      conversationId: convId,
    },
  });

  await prisma.conversation.update({
    where: { id: convId },
    data: { updatedAt: new Date() },
  });

  revalidatePath("/dashboard/messages");
  revalidatePath(`/dashboard/messages/${convId}`);
  return { success: true, conversationId: convId };
}

export async function markConversationRead(conversationId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await prisma.conversationParticipant.updateMany({
    where: {
      conversationId,
      userId: session.user.id,
    },
    data: { lastReadAt: new Date() },
  });

  revalidatePath("/dashboard/messages");
}
