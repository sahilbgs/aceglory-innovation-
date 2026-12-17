import { NextResponse } from "next/server";
import { saveSubmission } from "@/lib/submissions";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const company = String(body.company ?? "").trim();
    const topic = String(body.topic ?? "General Inquiry").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const record = await saveSubmission("contacts", {
      name,
      email,
      phone,
      company,
      topic,
      message,
    });

    return NextResponse.json({
      ok: true,
      id: record.id,
      submittedAt: record.submittedAt,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process inquiry right now." },
      { status: 500 }
    );
  }
}
