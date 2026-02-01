"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { fetchDealById, claimDeal } from "@/lib/claims";
import PageWrapper from "@/components/PageWrapper";

export default function DealDetailsPage() {
  const params = useParams();
  const dealId = params.id as string;

  const [deal, setDeal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadDeal() {
      try {
        const data = await fetchDealById(dealId);
        setDeal(data);
      } catch {
        setMessage("Failed to load deal");
      } finally {
        setLoading(false);
      }
    }

    loadDeal();
  }, [dealId]);

  const handleClaim = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      setMessage("Please login to claim this deal");
      return;
    }

    const result = await claimDeal(dealId, token);
    if (result.message) setMessage(result.message);
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading…</div>;
  }

  if (!deal) {
    return <div className="min-h-screen flex items-center justify-center">Deal not found</div>;
  }

  return (
    <PageWrapper>
      <main className="min-h-screen bg-gray-50 px-6 py-12">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {deal.title}
          </h1>

          <p className="text-gray-700 mb-8 text-lg">
            {deal.description}
          </p>

          <div className="space-y-3 mb-8">
            <p><strong>Category:</strong> {deal.category}</p>
            <p><strong>Partner:</strong> {deal.partnerName}</p>
            <p><strong>Eligibility:</strong> {deal.eligibility}</p>
          </div>

          {deal.isLocked ? (
            <p className="text-red-600 font-semibold mb-6">
              🔒 Verification required to claim this deal
            </p>
          ) : (
            <p className="text-green-600 font-semibold mb-6">
              ✅ This deal is available
            </p>
          )}

          <button
            onClick={handleClaim}
            className="px-8 py-4 rounded-xl bg-black text-white font-semibold
                       hover:bg-gray-800 active:scale-95 transition"
          >
            Claim Deal
          </button>

          {message && (
            <p className="mt-6 text-blue-600 font-medium">
              {message}
            </p>
          )}
        </div>
      </main>
    </PageWrapper>
  );
}
