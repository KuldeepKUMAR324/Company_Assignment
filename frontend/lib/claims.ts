const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchDealById(id: string) {
  const res = await fetch(`${API_URL}/api/deals/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch deal");
  }

  return res.json();
}

export async function claimDeal(dealId: string, token: string) {
  const res = await fetch(`${API_URL}/api/claims/${dealId}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  return res.json();
}
