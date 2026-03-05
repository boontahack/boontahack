"use client";

import { toggleListingAvailability } from "@/actions/gear";
import { useTransition } from "react";

export function ToggleAvailabilityButton({
  listingId,
  available,
}: {
  listingId: string;
  available: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <button
      onClick={() => {
        startTransition(async () => {
          await toggleListingAvailability(listingId);
        });
      }}
      disabled={isPending}
      className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors disabled:opacity-50"
      style={{ backgroundColor: available ? "#2D5016" : "#d1d5db" }}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          available ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}
