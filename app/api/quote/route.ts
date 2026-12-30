import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  items: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        qty: z.number().positive(),
      })
    )
    .min(1, "At least one item is required"),
  contact: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = schema.parse(body);

    // In production: persist inquiry, notify sales team, write audit log
    const quoteId = `QT-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      success: true,
      quoteId,
      message: "Quote request received",
      itemCount: data.items.length,
    });
  } catch {
    return NextResponse.json(
      { message: "Invalid quote request" },
      { status: 400 }
    );
  }
}
