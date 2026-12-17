import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const SUBMISSIONS_DIR = path.join(process.cwd(), "data", "submissions");

export async function saveSubmission<T extends Record<string, unknown>>(
  bucket: "contacts" | "careers",
  payload: T
) {
  await mkdir(SUBMISSIONS_DIR, { recursive: true });
  const filePath = path.join(SUBMISSIONS_DIR, `${bucket}.json`);

  let existing: Array<Record<string, unknown>> = [];
  try {
    const raw = await readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }

  const record = {
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
    ...payload,
  };

  existing.unshift(record);
  await writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
  return record;
}
