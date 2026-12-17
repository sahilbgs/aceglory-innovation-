import crypto from "node:crypto";
import { readFile } from "node:fs/promises";

interface ServiceAccount {
  project_id: string;
  client_email: string;
  private_key: string;
}

let cachedCreds: ServiceAccount | null | undefined;
let cachedToken: { token: string; expiresAt: number } | null = null;

async function loadServiceAccount(): Promise<ServiceAccount | null> {
  if (cachedCreds !== undefined) return cachedCreds;
  try {
    const rawJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON?.trim();
    if (rawJson) {
      cachedCreds = JSON.parse(rawJson) as ServiceAccount;
      return cachedCreds;
    }
    const credPath = process.env.FIREBASE_CREDENTIALS_PATH?.trim();
    if (credPath) {
      const content = await readFile(credPath, "utf-8");
      cachedCreds = JSON.parse(content) as ServiceAccount;
      return cachedCreds;
    }
  } catch {
    // Missing or unreadable Firebase config — fall back silently to local storage
  }
  cachedCreds = null;
  return null;
}

function base64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

async function getAccessToken(sa: ServiceAccount): Promise<string | null> {
  const now = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedToken.expiresAt > now + 60) {
    return cachedToken.token;
  }

  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(
    JSON.stringify({
      iss: sa.client_email,
      scope:
        "https://www.googleapis.com/auth/datastore https://www.googleapis.com/auth/firebase.messaging",
      aud: "https://oauth2.googleapis.com/token",
      exp: now + 3600,
      iat: now,
    })
  );

  const signInput = `${header}.${claim}`;
  const signature = crypto
    .createSign("RSA-SHA256")
    .update(signInput)
    .sign(sa.private_key);
  const jwt = `${signInput}.${base64Url(signature)}`;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }),
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string; expires_in?: number };
  if (!data.access_token) return null;

  cachedToken = {
    token: data.access_token,
    expiresAt: now + (data.expires_in ?? 3500),
  };
  return cachedToken.token;
}

function toFirestoreFields(obj: Record<string, unknown>) {
  const fields: Record<string, Record<string, unknown>> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === "boolean") {
      fields[k] = { booleanValue: v };
    } else if (typeof v === "number") {
      fields[k] = { doubleValue: v };
    } else if (v !== null && v !== undefined) {
      fields[k] = { stringValue: String(v) };
    }
  }
  return fields;
}

export async function syncToFirebaseAndNotify(options: {
  collection: "contacts" | "careers";
  document: Record<string, unknown>;
  notificationTitle: string;
  notificationBody: string;
}): Promise<{ synced: boolean; pushed: boolean }> {
  const sa = await loadServiceAccount();
  if (!sa) return { synced: false, pushed: false };

  try {
    const token = await getAccessToken(sa);
    if (!token) return { synced: false, pushed: false };

    const firestoreUrl = `https://firestore.googleapis.com/v1/projects/${sa.project_id}/databases/(default)/documents/${options.collection}`;
    const fcmUrl = `https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`;

    const [fsRes, fcmRes] = await Promise.allSettled([
      fetch(firestoreUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fields: toFirestoreFields({
            ...options.document,
            deleted: false,
            source: "aceglory-web",
          }),
        }),
      }),
      fetch(fcmUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: {
            topic: "admin_notifications",
            notification: {
              title: options.notificationTitle,
              body: options.notificationBody,
            },
            data: {
              collection: options.collection,
              click_action: "FLUTTER_NOTIFICATION_CLICK",
            },
            android: {
              priority: "HIGH",
              notification: {
                sound: "default",
                channel_id: "aceglory_admin_channel",
              },
            },
          },
        }),
      }),
    ]);

    return {
      synced: fsRes.status === "fulfilled" && fsRes.value.ok,
      pushed: fcmRes.status === "fulfilled" && fcmRes.value.ok,
    };
  } catch {
    return { synced: false, pushed: false };
  }
}
