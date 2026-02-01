import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
          Startup Benefits Platform 🚀
        </h1>

        <p className="text-lg md:text-xl text-gray-300 mb-10">
          Exclusive SaaS deals for startups, founders, and indie hackers.
        </p>

        <div className="flex justify-center gap-4">
          <Link
            href="/deals"
            className="px-8 py-4 rounded-xl bg-white text-black font-semibold
                       hover:bg-gray-200 transition"
          >
            Explore Deals
          </Link>

          <Link
            href="/dashboard"
            className="px-8 py-4 rounded-xl border border-white text-white
                       hover:bg-white hover:text-black transition"
          >
            Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
