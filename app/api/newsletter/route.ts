import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email: z.string().email("Invalid email address"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = schema.parse(body);

    // In production: add to mailing list via email provider
    console.log("Newsletter signup:", email);

    return NextResponse.json({ success: true, message: "Subscribed successfully" });
  } catch {
    return NextResponse.json(
      { message: "Please enter a valid email address" },
      { status: 400 }
    );
  }
}
