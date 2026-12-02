import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!email || !email.includes("@") || !subject || !message) {
      return NextResponse.json(
        { error: "Valid email, subject, and message are required." },
        { status: 400 }
      );
    }

    // Wire Resend / Brevo / Webhook here when deploying to production
    console.log("[Portfolio Contact]", { email, subject, length: message.length });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
