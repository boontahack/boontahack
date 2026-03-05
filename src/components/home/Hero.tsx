import Link from "next/link";

export function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-forest-dark via-forest to-sage overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="mountains"
              x="0"
              y="0"
              width="120"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 120 L60 30 L120 120Z"
                fill="none"
                stroke="white"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#mountains)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white font-[family-name:var(--font-heading)] leading-tight">
            Rent Outdoor Gear from{" "}
            <span className="text-sage-light">Local Adventurers</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl">
            Why buy expensive gear you&apos;ll use once a year? Borrow from your
            community, save money, and reduce waste. From tents to kayaks,
            find everything you need for your next adventure.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Link
              href="/gear"
              className="inline-flex items-center justify-center bg-white text-forest font-semibold px-8 py-3.5 rounded-lg hover:bg-stone transition text-lg"
            >
              Browse Gear
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center border-2 border-white text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-white/10 transition text-lg"
            >
              Start Sharing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
