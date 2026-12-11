// Usage: node scripts/notes-replies.ts
import { existsSync, readFileSync } from "node:fs";
import { get, list } from "@vercel/blob";
import { config } from "dotenv";

config({ path: [".env.notes.local", ".env.local"], quiet: true });

interface Reply {
  message: string;
  contact?: string;
  createdAt: string;
}

const token = process.env.BLOB_READ_WRITE_TOKEN;
if (!token) {
  console.error(
    "BLOB_READ_WRITE_TOKEN is missing. Run: vercel env pull .env.notes.local --environment preview --yes",
  );
  process.exit(1);
}

const names = new Map<string, string>();
if (existsSync("notes.private.json")) {
  for (const entry of JSON.parse(readFileSync("notes.private.json", "utf8")) as { name: string; token?: string }[]) {
    if (entry.token) names.set(entry.token, entry.name);
  }
}

const pathnames: string[] = [];
let cursor: string | undefined;
do {
  const page = await list({ prefix: "notes-replies/", cursor, token });
  pathnames.push(...page.blobs.map((b) => b.pathname));
  cursor = page.hasMore ? page.cursor : undefined;
} while (cursor);

const replies = await Promise.all(
  pathnames.map(async (pathname) => {
    const result = await get(pathname, { access: "private", token, useCache: false });
    if (!result || result.statusCode !== 200) return null;
    const reply = JSON.parse(await new Response(result.stream).text()) as Reply;
    return { noteToken: pathname.split("/")[1], reply };
  }),
);

const found = replies.filter((r) => r !== null).sort((a, b) => a.reply.createdAt.localeCompare(b.reply.createdAt));

if (!found.length) {
  console.log("No replies yet.");
} else {
  for (const { noteToken, reply } of found) {
    const who = names.get(noteToken) ?? noteToken;
    console.log(`--- ${who}  ${reply.createdAt}${reply.contact ? `  (${reply.contact})` : ""}`);
    console.log(reply.message);
    console.log();
  }
  console.log(`${found.length} repl${found.length === 1 ? "y" : "ies"}`);
}
