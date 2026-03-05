import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <svg
                className="h-8 w-8 text-sage"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 21l7.5-7.5M21 3l-7.5 7.5M3 21h6m-6 0v-6m18-12h-6m6 0v6M9.5 9.5l5 5"
                />
              </svg>
              <span className="text-xl font-bold text-white font-[family-name:var(--font-heading)]">
                GearShare
              </span>
            </div>
            <p className="text-gray-400 max-w-sm">
              Rent outdoor gear from local adventurers. Save money, reduce
              waste, and get outside more.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/gear" className="hover:text-white transition">
                  Browse Gear
                </Link>
              </li>
              <li>
                <Link
                  href="/gear?category=camping"
                  className="hover:text-white transition"
                >
                  Camping
                </Link>
              </li>
              <li>
                <Link
                  href="/gear?category=winter"
                  className="hover:text-white transition"
                >
                  Winter Sports
                </Link>
              </li>
              <li>
                <Link
                  href="/gear?category=water"
                  className="hover:text-white transition"
                >
                  Water Sports
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3">Account</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/login" className="hover:text-white transition">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link
                  href="/gear/new"
                  className="hover:text-white transition"
                >
                  List Your Gear
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} GearShare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
