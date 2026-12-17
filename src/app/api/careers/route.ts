import { NextResponse } from "next/server";
import { saveSubmission } from "@/lib/submissions";
import { syncToFirebaseAndNotify } from "@/lib/firebaseSync";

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

    const lower = interest.toLowerCase();
    const appKind = lower.includes("intern")
      ? "Internship"
      : lower.includes("training")
        ? "Training"
        : "Job";

    const record = await saveSubmission("careers", {
      name,
      email,
      phone,
      interest,
      position: interest,
      experience: appKind,
      portfolioUrl,
      portfolio_link: portfolioUrl,
      note,
      message: note,
    });

    const notifyResult = await syncToFirebaseAndNotify({
      collection: "careers",
      document: {
        id: record.id,
        name,
        email,
        phone,
        position: interest,
        interest,
        experience: appKind,
        portfolio_link: portfolioUrl,
        message: note,
        note,
        date: record.date,
        status: "new",
      },
      notificationTitle: `New ${appKind} Application`,
      notificationBody: `${name} applied for ${interest || appKind}`,
    });

    return NextResponse.json({
      ok: true,
      id: record.id,
      submittedAt: record.submittedAt,
      ...notifyResult,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to submit application right now." },
      { status: 500 }
    );
  }
}
