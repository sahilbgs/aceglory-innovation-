import { NextResponse } from "next/server";
import { saveSubmission } from "@/lib/submissions";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const interest = String(body.interest ?? "").trim();
    const portfolioUrl = String(body.portfolioUrl ?? "").trim();
    const note = String(body.note ?? "").trim();

    if (!name || !email || !phone) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and phone are required." },
        { status: 400 }
      );
    }

    const record = await saveSubmission("careers", {
      name,
      email,
      phone,
      interest,
      portfolioUrl,
      note,
    });

    return NextResponse.json({
      ok: true,
      id: record.id,
      submittedAt: record.submittedAt,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit application right now." },
      { status: 500 }
    );
  }
}
