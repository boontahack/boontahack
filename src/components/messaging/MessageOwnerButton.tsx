"use client";

import { useState } from "react";
import { sendMessage } from "@/actions/message";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

interface Props {
  ownerId: string;
  listingId: string;
}

export function MessageOwnerButton({ ownerId, listingId }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    formData.set("recipientId", ownerId);
    formData.set("listingId", listingId);
    const result = await sendMessage(formData);
    if (result?.conversationId) {
      router.push(`/dashboard/messages/${result.conversationId}`);
    }
    setLoading(false);
  }

  if (!showForm) {
    return (
      <Button
        variant="secondary"
        className="w-full"
        onClick={() => setShowForm(true)}
      >
        Message Owner
      </Button>
    );
  }

  return (
    <form action={handleSubmit} className="space-y-3">
      <textarea
        name="content"
        required
        rows={3}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest focus:border-forest outline-none transition text-sm resize-none"
        placeholder="Hi! I'm interested in renting this gear..."
      />
      <div className="flex gap-2">
        <Button type="submit" loading={loading} size="sm" className="flex-1">
          Send
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setShowForm(false)}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
