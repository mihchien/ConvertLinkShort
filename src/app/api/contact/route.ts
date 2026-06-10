import { NextResponse } from "next/server";

export const runtime = "nodejs";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

/**
 * POST /api/contact
 * Body: { name: string, email: string, message: string }
 *
 * Validates and accepts a contact message. In production, wire this up to an
 * email service (Resend, SendGrid, etc.) or persist to a `ContactMessage`
 * table for the admin dashboard.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ContactPayload | null;

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { success: false, error: "Name, email and message are required." },
      { status: 400 },
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { success: false, error: "Please provide a valid email address." },
      { status: 422 },
    );
  }

  return NextResponse.json({ success: true });
}
