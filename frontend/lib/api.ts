const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchDeals() {
  const res = await fetch(`${API_URL}/api/deals`, {
    cache: "no-store"
  });

  if (!res.ok) {
    throw new Error("Failed to fetch deals");
  }

  return res.json();
}
