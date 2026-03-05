"use client";

import { approveRental, denyRental, completeRental } from "@/actions/rental";
import { Button } from "@/components/ui/Button";
import { useTransition } from "react";

interface Props {
  rentalId: string;
  status: string;
}

export function RentalActionButtons({ rentalId, status }: Props) {
  const [isPending, startTransition] = useTransition();

  if (status === "pending") {
    return (
      <div className="flex gap-2 mt-3">
        <Button
          size="sm"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await approveRental(rentalId);
            })
          }
        >
          Approve
        </Button>
        <Button
          size="sm"
          variant="danger"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await denyRental(rentalId);
            })
          }
        >
          Deny
        </Button>
      </div>
    );
  }

  if (status === "approved") {
    return (
      <div className="flex gap-2 mt-3">
        <Button
          size="sm"
          disabled={isPending}
          onClick={() =>
            startTransition(async () => {
              await completeRental(rentalId);
            })
          }
        >
          Mark Completed
        </Button>
      </div>
    );
  }

  return null;
}
