"use client";

import { useState } from "react";
import { createRentalRequest } from "@/actions/rental";
import { Button } from "@/components/ui/Button";
import { formatCurrency } from "@/lib/utils";

interface Props {
  listingId: string;
  pricePerDay: number;
}

export function RentalRequestForm({ listingId, pricePerDay }: Props) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const days =
    startDate && endDate
      ? Math.ceil(
          (new Date(endDate).getTime() - new Date(startDate).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      : 0;
  const totalPrice = days > 0 ? days * pricePerDay : 0;

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);
    const result = await createRentalRequest(formData);
    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
    }
    setLoading(false);
  }

  if (success) {
    return (
      <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg text-sm">
        Rental request sent! The owner will review your request.
      </div>
    );
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <form action={handleSubmit} className="space-y-4">
      <input type="hidden" name="listingId" value={listingId} />

      {error && (
        <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Start Date
        </label>
        <input
          type="date"
          name="startDate"
          required
          min={today}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest focus:border-forest outline-none transition text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          End Date
        </label>
        <input
          type="date"
          name="endDate"
          required
          min={startDate || today}
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest focus:border-forest outline-none transition text-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Note to Owner (optional)
        </label>
        <textarea
          name="note"
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest focus:border-forest outline-none transition text-sm resize-none"
          placeholder="Tell the owner about your plans..."
        />
      </div>

      {days > 0 && (
        <div className="bg-stone rounded-lg p-3">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">
              {formatCurrency(pricePerDay)} x {days} days
            </span>
            <span className="font-semibold text-gray-900">
              {formatCurrency(totalPrice)}
            </span>
          </div>
        </div>
      )}

      <Button type="submit" loading={loading} className="w-full">
        Request Rental
      </Button>
    </form>
  );
}
