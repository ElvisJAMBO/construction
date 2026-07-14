import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { nom, email, telephone, type } = body;

  if (!nom || !email || !type) {
    return NextResponse.json({ error: "Champs requis manquants" }, { status: 400 });
  }

  // TODO: en production, transmettre au back-end Laravel pour traitement et notification admin
  console.log("Devis request:", body);

  return NextResponse.json({ success: true });
}
