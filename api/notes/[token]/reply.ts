import type { VercelRequest, VercelResponse } from "@vercel/node";
import {
  MAX_CONTACT,
  MAX_MESSAGE,
  MAX_REPLIES,
  countReplies,
  notFound,
  readNote,
  saveReply,
  setPrivateHeaders,
  tokenFrom,
} from "../../_lib/notes.js";

function parseBody(body: unknown): Record<string, unknown> | null {
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return null;
    }
  }
  return body && typeof body === "object" ? (body as Record<string, unknown>) : null;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setPrivateHeaders(res);

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const token = tokenFrom(req.query.token);
  if (!token || !(await readNote(token))) {
    notFound(res);
    return;
  }

  const body = parseBody(req.body);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  const rawContact = body?.contact;
  const contact = typeof rawContact === "string" ? rawContact.trim() : "";

  if (message.length < 1 || message.length > MAX_MESSAGE) {
    res.status(400).json({ error: `Message must be 1 to ${MAX_MESSAGE} characters.` });
    return;
  }
  if ((rawContact !== undefined && typeof rawContact !== "string") || contact.length > MAX_CONTACT) {
    res.status(400).json({ error: `Contact must be at most ${MAX_CONTACT} characters.` });
    return;
  }

  if ((await countReplies(token)) >= MAX_REPLIES) {
    res.status(429).json({ error: "Reply limit reached." });
    return;
  }

  await saveReply(token, {
    message,
    ...(contact ? { contact } : {}),
    createdAt: new Date().toISOString(),
  });

  res.status(201).json({ ok: true });
}
