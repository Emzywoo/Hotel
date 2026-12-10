import { initializeTestCheckout } from "@/lib/paystack-demo";

export async function POST(request: Request) {
  try {
    const url = await initializeTestCheckout(request.headers.get("origin"));
    if (url) return Response.json({ url });
    return Response.json({ error: "Test checkout is unavailable for this origin." }, { status: 403 });
  } catch {
    return Response.json({ error: "Test checkout is temporarily unavailable." }, { status: 502 });
  }
}
