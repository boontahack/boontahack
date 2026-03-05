import { createListing } from "@/actions/gear";
import { GearForm } from "@/components/gear/GearForm";

export default function NewGearPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 font-[family-name:var(--font-heading)] mb-8">
        List Your Gear
      </h1>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <GearForm action={createListing} />
      </div>
    </div>
  );
}
