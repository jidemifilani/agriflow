import { NextResponse } from "next/server";
import { z } from "zod";
import { orders } from "@/lib/data-extended";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");

  let result = [...orders];
  if (status && status !== "all") {
    result = result.filter((o) => o.status === status);
  }

  return NextResponse.json({ orders: result, total: result.length });
}

const createOrderSchema = z.object({
  customer: z.string().min(2),
  items: z
    .array(
      z.object({
        productId: z.string(),
        quantity: z.number().positive(),
      })
    )
    .min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = createOrderSchema.parse(body);

    // In production: validate stock, create order, write audit log
    const orderId = `ORD-2026-${String(orders.length + 1).padStart(3, "0")}`;

    return NextResponse.json(
      { success: true, orderId, message: "Order created", data },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { message: "Invalid order data" },
      { status: 400 }
    );
  }
}
