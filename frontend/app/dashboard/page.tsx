"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { fetchMyClaims } from "@/lib/dashboard";
import PageWrapper from "@/components/PageWrapper";

export default function DashboardPage() {
  const router = useRouter();
  const [claims, setClaims] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    async function loadClaims(authToken: string) {
      try {
        const data = await fetchMyClaims(authToken);
        setClaims(data);
      } catch (error) {
        setMessage("Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    }

    loadClaims(token);
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading dashboard...
      </div>
    );
  }

return (
  <PageWrapper>
    <main className="min-h-screen p-10 bg-gray-100">
      ...
    </main>
  </PageWrapper>
);

}
