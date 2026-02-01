const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchMyClaims(token: string) {
  const res = await fetch(`${API_URL}/api/claims/my`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch claims");
  }

  return res.json();
}
