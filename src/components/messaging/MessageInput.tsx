"use client";

import { sendMessage } from "@/actions/message";
import { useRef, useState } from "react";

export function MessageInput({ conversationId }: { conversationId: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(formData: FormData) {
    setSending(true);
    formData.set("conversationId", conversationId);
    await sendMessage(formData);
    formRef.current?.reset();
    setSending(false);
  }

  return (
    <form
      ref={formRef}
      action={handleSubmit}
      className="flex gap-2 pt-4 border-t border-gray-100"
    >
      <input
        name="content"
        type="text"
        required
        placeholder="Type a message..."
        className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest focus:border-forest outline-none transition text-sm"
        autoComplete="off"
      />
      <button
        type="submit"
        disabled={sending}
        className="bg-forest hover:bg-forest-light text-white px-4 py-2.5 rounded-lg transition disabled:opacity-50"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
          />
        </svg>
      </button>
    </form>
  );
}
