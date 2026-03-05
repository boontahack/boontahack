import Link from "next/link";

const categories = [
  {
    name: "Camping",
    slug: "camping",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    color: "from-green-500 to-green-700",
  },
  {
    name: "Climbing",
    slug: "climbing",
    icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
    color: "from-orange-500 to-red-600",
  },
  {
    name: "Cycling",
    slug: "cycling",
    icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    color: "from-blue-500 to-blue-700",
  },
  {
    name: "Water Sports",
    slug: "water",
    icon: "M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5",
    color: "from-cyan-500 to-teal-600",
  },
  {
    name: "Winter Sports",
    slug: "winter",
    icon: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707",
    color: "from-indigo-500 to-purple-600",
  },
  {
    name: "Hiking",
    slug: "hiking",
    icon: "M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7",
    color: "from-amber-500 to-amber-700",
  },
];

export function CategoryShowcase() {
  return (
    <section className="py-16 md:py-24 bg-stone">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 font-[family-name:var(--font-heading)]">
            Explore by Category
          </h2>
          <p className="text-gray-500 mt-3 text-lg">
            Find the right gear for any outdoor activity
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/gear?category=${cat.slug}`}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br p-6 md:p-8 text-white transition hover:scale-[1.02] hover:shadow-lg"
              style={{
                backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))`,
              }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-90`}
              />
              <div className="relative">
                <svg
                  className="h-10 w-10 mb-4 opacity-80"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d={cat.icon}
                  />
                </svg>
                <h3 className="text-lg md:text-xl font-bold">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
