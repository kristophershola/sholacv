import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const attending =
      body?.attending === "yes" || body?.attending === "no"
        ? body.attending
        : "yes";

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide a valid name and email." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      ok: true,
      attending,
      receivedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
