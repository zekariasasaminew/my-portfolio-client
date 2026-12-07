// Usage:
//   node scripts/notes.ts                 upload every note in notes.private.json
//   node scripts/notes.ts --delete <token> delete one note and its replies from Blob
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { del, list, put } from "@vercel/blob";
import { config } from "dotenv";

config({ path: [".env.notes.local", ".env.local"], quiet: true });

const SITE = "https://www.zekariasasaminew.com";
const FILE = "notes.private.json";
const TOKEN_RE = /^[A-Za-z0-9_-]{22,64}$/;

interface NoteEntry {
  name: string;
  body: string;
  signoff?: string;
  token?: string;
}

const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) {
  console.error(
    "BLOB_READ_WRITE_TOKEN is missing. Run: vercel env pull .env.notes.local --environment preview --yes",
  );
  process.exit(1);
}

async function deleteNote(noteToken: string) {
  if (!TOKEN_RE.test(noteToken)) throw new Error(`Invalid token: ${noteToken}`);
  const { blobs } = await list({ prefix: `notes-replies/${noteToken}/`, token });
  const paths = [`notes/${noteToken}.json`, ...blobs.map((b) => b.pathname)];
  await del(paths, { token });
  console.log(`Deleted ${paths.length} blob(s) for ${noteToken}`);
}

async function uploadAll() {
  if (!existsSync(FILE)) {
    console.error(`${FILE} not found at repo root.`);
    process.exit(1);
  }
  const entries = JSON.parse(readFileSync(FILE, "utf8")) as NoteEntry[];
  if (!Array.isArray(entries)) throw new Error(`${FILE} must be a JSON array.`);

  entries.forEach((entry, i) => {
    if (typeof entry.name !== "string" || !entry.name.trim()) throw new Error(`Entry ${i}: name is required.`);
    if (typeof entry.body !== "string" || !entry.body.trim()) throw new Error(`Entry ${i}: body is required.`);
    if (entry.signoff !== undefined && typeof entry.signoff !== "string") throw new Error(`Entry ${i}: signoff must be a string.`);
    if (entry.token !== undefined && !TOKEN_RE.test(entry.token)) throw new Error(`Entry ${i}: token is malformed.`);
  });

  let generated = 0;
  for (const entry of entries) {
    if (!entry.token) {
      entry.token = randomBytes(16).toString("base64url");
      generated++;
    }
  }
  if (generated) writeFileSync(FILE, `${JSON.stringify(entries, null, 2)}\n`);

  for (const entry of entries) {
    const note = { name: entry.name, body: entry.body, ...(entry.signoff ? { signoff: entry.signoff } : {}) };
    await put(`notes/${entry.token}.json`, JSON.stringify(note), {
      access: "private",
      contentType: "application/json",
      addRandomSuffix: false,
      allowOverwrite: true,
      token,
    });
    console.log(`${entry.name} -> ${SITE}/n/${entry.token}`);
  }
}

const args = process.argv.slice(2);
if (args[0] === "--delete") {
  if (!args[1]) {
    console.error("Usage: node scripts/notes.ts --delete <token>");
    process.exit(1);
  }
  await deleteNote(args[1]);
} else {
  await uploadAll();
}
