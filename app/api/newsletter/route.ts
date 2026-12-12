import { NextResponse } from "next/server";
import { loftideApiFetch } from "@/lib/api/loftide-client";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { message: "Payload email tidak valid." },
      { status: 400 }
    );
  }

  const result = await loftideApiFetch<Record<string, unknown>>(
    "/api/v1/short/newsletter",
    {
      method: "POST",
      body: JSON.stringify(body),
    }
  );

  if (!result.ok) {
    return NextResponse.json(
      {
        message: result.error.message,
        errors: result.error.errors,
      },
      { status: result.status }
    );
  }

  return NextResponse.json(result.data, { status: result.status });
}
