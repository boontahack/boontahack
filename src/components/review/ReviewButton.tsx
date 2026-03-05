"use client";

import { useState } from "react";
import { createReview } from "@/actions/review";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";

interface Props {
  rentalId: string;
  listingTitle: string;
}

export function ReviewButton({ rentalId, listingTitle }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [rating, setRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(formData: FormData) {
    setError(null);
    setLoading(true);
    formData.set("rentalId", rentalId);
    formData.set("rating", String(rating));
    const result = await createReview(formData);
    if (result?.error) {
      setError(result.error);
    } else {
      setSuccess(true);
    }
    setLoading(false);
  }

  if (success) {
    return (
      <span className="text-sm text-green-600 font-medium">Review submitted!</span>
    );
  }

  if (!showForm) {
    return (
      <Button size="sm" variant="secondary" onClick={() => setShowForm(true)}>
        Leave Review
      </Button>
    );
  }

  return (
    <div className="mt-2 bg-stone rounded-lg p-4 w-full">
      <h4 className="font-medium text-sm text-gray-900 mb-2">
        Review: {listingTitle}
      </h4>
      <form action={handleSubmit} className="space-y-3">
        {error && (
          <p className="text-sm text-red-600">{error}</p>
        )}
        <div>
          <label className="block text-xs text-gray-500 mb-1">Rating</label>
          <StarRating
            rating={rating}
            interactive
            onChange={setRating}
          />
        </div>
        <textarea
          name="comment"
          required
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest focus:border-forest outline-none transition text-sm resize-none"
          placeholder="How was your experience?"
        />
        <div className="flex gap-2">
          <Button type="submit" size="sm" loading={loading}>
            Submit Review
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
    </div>
  );
}
