import { NextResponse } from "next/server";
import { loftideApiFetch } from "@/lib/api/loftide-client";

export async function POST(
  _request: Request,
  context: RouteContext<"/api/orders/[orderCode]/confirm">
) {
  const { orderCode } = await context.params;

  const result = await loftideApiFetch<Record<string, unknown>>(
    `/api/v1/short/orders/${encodeURIComponent(orderCode)}/confirm`,
    {
      method: "POST",
    }
  );

  if (!result.ok) {
    return NextResponse.json(
      { message: result.error.message },
      { status: result.status }
    );
  }

  return NextResponse.json(result.data, { status: result.status });
}
