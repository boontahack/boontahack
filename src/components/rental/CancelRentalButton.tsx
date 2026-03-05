"use client";

import { cancelRental } from "@/actions/rental";
import { Button } from "@/components/ui/Button";
import { useTransition } from "react";

export function CancelRentalButton({ rentalId }: { rentalId: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      size="sm"
      variant="ghost"
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          await cancelRental(rentalId);
        })
      }
    >
      Cancel Rental
    </Button>
  );
}
