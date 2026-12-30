import { NextResponse } from "next/server";
import { farms } from "@/lib/data-extended";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const state = searchParams.get("state");
  const organic = searchParams.get("organic");

  let result = [...farms];

  if (state) result = result.filter((f) => f.state.toLowerCase() === state.toLowerCase());
  if (organic === "true") result = result.filter((f) => f.organic);

  return NextResponse.json({ farms: result, total: result.length });
}
