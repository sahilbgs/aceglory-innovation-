import crypto from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import nodePath from "node:path";

const SUBMISSIONS_DIR = nodePath.join(process.cwd(), "data", "submissions");

export type LeadBucket = "contacts" | "careers";
export type LeadStatus = "new" | "contacted" | "shortlisted" | "closed";

export interface StoredRecord extends Record<string, unknown> {
  id: string;
  submittedAt: string;
  date: string;
  status: LeadStatus;
  deleted?: boolean;
}

async function readBucket(bucket: LeadBucket): Promise<StoredRecord[]> {
  const filePath = nodePath.join(SUBMISSIONS_DIR, `${bucket}.json`);
  try {
    const raw = await readFile(filePath, "utf-8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredRecord[]) : [];
  } catch {
    return [];
  }
}

async function writeBucket(bucket: LeadBucket, items: StoredRecord[]) {
  await mkdir(SUBMISSIONS_DIR, { recursive: true });
  const filePath = nodePath.join(SUBMISSIONS_DIR, `${bucket}.json`);
  await writeFile(filePath, JSON.stringify(items, null, 2), "utf-8");
}

function formatReadableDate(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export async function saveSubmission<T extends Record<string, unknown>>(
  bucket: LeadBucket,
  payload: T
): Promise<StoredRecord> {
  const existing = await readBucket(bucket);
  const now = new Date();
  const record: StoredRecord = {
    id: crypto.randomUUID(),
    submittedAt: now.toISOString(),
    date: formatReadableDate(now),
    status: "new",
    deleted: false,
    ...payload,
  };

  existing.unshift(record);
  await writeBucket(bucket, existing);
  return record;
}

export async function listSubmissions(bucket: LeadBucket): Promise<StoredRecord[]> {
  const items = await readBucket(bucket);
  return items.filter((item) => item.deleted !== true);
}

export async function updateSubmission(
  bucket: LeadBucket,
  id: string,
  updates: { status?: LeadStatus; deleted?: boolean }
): Promise<StoredRecord | null> {
  const items = await readBucket(bucket);
  const idx = items.findIndex((item) => item.id === id);
  if (idx === -1) return null;

  items[idx] = { ...items[idx], ...updates };
  await writeBucket(bucket, items);
  return items[idx];
}
