import { NextResponse } from "next/server";
import {
  listSubmissions,
  updateSubmission,
  type LeadBucket,
  type LeadStatus,
} from "@/lib/submissions";

function isAuthorized(request: Request): boolean {
  const expected = (process.env.ADMIN_API_KEY || "aceglory-admin-2026").trim();
  const headerKey = request.headers.get("x-admin-key")?.trim();
  const auth = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "").trim();
  return headerKey === expected || auth === expected;
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const [contacts, careers] = await Promise.all([
    listSubmissions("contacts"),
    listSubmissions("careers"),
  ]);

  return NextResponse.json({ ok: true, contacts, careers });
}

export async function PATCH(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      bucket?: LeadBucket;
      id?: string;
      status?: LeadStatus;
      deleted?: boolean;
    };
    if (!body.bucket || !body.id || !["contacts", "careers"].includes(body.bucket)) {
      return NextResponse.json({ ok: false, error: "Invalid bucket or id." }, { status: 400 });
    }

    const updated = await updateSubmission(body.bucket, body.id, {
      ...(body.status ? { status: body.status } : {}),
      ...(typeof body.deleted === "boolean" ? { deleted: body.deleted } : {}),
    });

    if (!updated) {
      return NextResponse.json({ ok: false, error: "Lead not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, record: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to update lead." }, { status: 500 });
  }
}
