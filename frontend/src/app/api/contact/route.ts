import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { nom, email, telephone, message } = body;

  if (!nom || !email || !message) {
    return NextResponse.json({ error: "Champs requis manquants" }, { status: 400 });
  }

  // TODO: en production, transmettre au back-end Laravel ou envoyer par email (Resend, SMTP, etc.)
  console.log("Contact form submission:", { nom, email, telephone, message });

  return NextResponse.json({ success: true });
}
