import type { VercelRequest, VercelResponse } from "@vercel/node";
import { notFound, readNote, setPrivateHeaders, tokenFrom } from "../../_lib/notes.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setPrivateHeaders(res);

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const token = tokenFrom(req.query.token);
  const note = token ? await readNote(token) : null;
  if (!note) {
    notFound(res);
    return;
  }

  res.status(200).json(note);
}
