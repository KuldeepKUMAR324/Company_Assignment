import { fetchDeals } from "@/lib/api";
import DealCard from "@/components/DealCard";
import PageWrapper from "@/components/PageWrapper";

export default async function DealsPage() {
  const deals = await fetchDeals();

  return (
    <PageWrapper>
      <main className="min-h-screen bg-white px-8 py-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Available Deals
          </h1>

          <p className="text-gray-700 mb-10">
            Browse startup offers. Locked deals require verification.
          </p>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {deals.map((deal: any) => (
              <DealCard key={deal._id} deal={deal} />
            ))}
          </div>
        </div>
      </main>
    </PageWrapper>
  );
}
