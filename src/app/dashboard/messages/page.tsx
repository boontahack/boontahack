import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Avatar } from "@/components/ui/Avatar";
import Link from "next/link";

export default async function MessagesPage() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const conversations = await prisma.conversation.findMany({
    where: {
      participants: { some: { userId: session.user.id } },
    },
    include: {
      participants: {
        include: { user: { select: { id: true, name: true, image: true } } },
      },
      messages: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 font-[family-name:var(--font-heading)] mb-6">
        Messages
      </h1>

      {conversations.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <h3 className="text-lg font-medium text-gray-900">No messages yet</h3>
          <p className="mt-2 text-gray-500">
            Start a conversation by messaging a gear owner
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {conversations.map((conv) => {
            const otherUser = conv.participants.find(
              (p) => p.userId !== session.user!.id
            )?.user;
            const lastMessage = conv.messages[0];

            return (
              <Link
                key={conv.id}
                href={`/dashboard/messages/${conv.id}`}
                className="flex items-center gap-3 bg-white rounded-xl border border-gray-100 p-4 hover:bg-gray-50 transition"
              >
                <Avatar
                  src={otherUser?.image}
                  name={otherUser?.name}
                  size="md"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900">
                    {otherUser?.name || "Unknown User"}
                  </p>
                  {lastMessage && (
                    <p className="text-sm text-gray-500 truncate">
                      {lastMessage.content}
                    </p>
                  )}
                </div>
                {lastMessage && (
                  <span className="text-xs text-gray-400 shrink-0">
                    {new Date(lastMessage.createdAt).toLocaleDateString()}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
