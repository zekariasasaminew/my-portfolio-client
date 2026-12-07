import { get, list, put } from "@vercel/blob";
import type { VercelResponse } from "@vercel/node";

export interface Note {
  name: string;
  body: string;
  signoff?: string;
}

export interface Reply {
  message: string;
  contact?: string;
  createdAt: string;
}

export const MAX_REPLIES = 10;
export const MAX_MESSAGE = 2000;
export const MAX_CONTACT = 200;

const TOKEN_RE = /^[A-Za-z0-9_-]{22,64}$/;

const blobToken = () => process.env.BLOB_READ_WRITE_TOKEN;

export const notePath = (token: string) => `notes/${token}.json`;
export const replyPrefix = (token: string) => `notes-replies/${token}/`;

export function tokenFrom(value: unknown): string | null {
  return typeof value === "string" && TOKEN_RE.test(value) ? value : null;
}

export function setPrivateHeaders(res: VercelResponse) {
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Referrer-Policy", "no-referrer");
}

export function notFound(res: VercelResponse) {
  res.status(404).json({ error: "Not found" });
}

function isNote(value: unknown): value is Note {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.name === "string" &&
    typeof v.body === "string" &&
    (v.signoff === undefined || typeof v.signoff === "string")
  );
}

export async function readNote(token: string): Promise<Note | null> {
  const result = await get(notePath(token), {
    access: "private",
    token: blobToken(),
    useCache: false,
  });
  if (!result || result.statusCode !== 200) return null;
  const parsed: unknown = JSON.parse(await new Response(result.stream).text());
  if (!isNote(parsed)) return null;
  return { name: parsed.name, body: parsed.body, signoff: parsed.signoff };
}

export async function countReplies(token: string): Promise<number> {
  const { blobs } = await list({ prefix: replyPrefix(token), limit: MAX_REPLIES + 1, token: blobToken() });
  return blobs.length;
}

export async function saveReply(token: string, reply: Reply): Promise<void> {
  const stamp = reply.createdAt.replace(/:/g, "-");
  await put(`${replyPrefix(token)}${stamp}.json`, JSON.stringify(reply, null, 2), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    token: blobToken(),
  });
}
