"use client";

import { deleteListing } from "@/actions/gear";
import { useState } from "react";

export function DeleteListingButton({ listingId }: { listingId: string }) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="flex items-center gap-1">
        <button
          onClick={async () => {
            await deleteListing(listingId);
          }}
          className="text-xs text-red-600 hover:text-red-700 font-medium px-2 py-1"
        >
          Confirm
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="text-xs text-gray-400 hover:text-gray-500 px-2 py-1"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="text-sm text-gray-400 hover:text-red-600 transition px-2 py-1.5"
    >
      Delete
    </button>
  );
}
