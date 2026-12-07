import { useEffect, useState, type FormEvent } from "react";
import { useParams } from "react-router-dom";
import { Box, Button, Link, TextField, Typography } from "@mui/material";
import {
  ContactBlock,
  FarewellLayout,
  SectionDivider,
} from "../components/farewell/Farewell";
import { useFarewellStyles } from "../components/farewell/useFarewellStyles";
import NotFound from "./NotFound";

interface Note {
  name: string;
  body: string;
  signoff?: string;
}

type LoadState =
  | { status: "loading" }
  | { status: "missing" }
  | { status: "error" }
  | { status: "ready"; note: Note };

type SendState = "idle" | "sending" | "sent" | "limit" | "error";

const MAX_MESSAGE = 2000;
const MAX_CONTACT = 200;

const paragraphsOf = (body: string) =>
  body
    .replace(/\r\n/g, "\n")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

const ReplyForm = ({ token }: { token: string }) => {
  const { accent, proseSx, theme } = useFarewellStyles();
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [state, setState] = useState<SendState>("idle");

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!message.trim() || state === "sending") return;
    setState("sending");
    try {
      const res = await fetch(`/api/notes/${encodeURIComponent(token)}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, contact: contact || undefined }),
      });
      if (res.ok) setState("sent");
      else if (res.status === 429) setState("limit");
      else setState("error");
    } catch {
      setState("error");
    }
  };

  if (state === "sent") {
    return (
      <Typography component="p" variant="body1" sx={{ ...proseSx, color: accent, fontWeight: 500 }}>
        Sent. Thank you.
      </Typography>
    );
  }

  const inputSx = {
    "& .MuiInputBase-input": { fontSize: "16px" },
    "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: accent },
    "& .MuiInputLabel-root.Mui-focused": { color: accent },
  };

  return (
    <Box
      component="form"
      onSubmit={submit}
      sx={{ display: "flex", flexDirection: "column", gap: 2.5, maxWidth: "70ch" }}
    >
      <TextField
        label="Message"
        multiline
        minRows={4}
        required
        value={message}
        onChange={(e) => setMessage(e.target.value.slice(0, MAX_MESSAGE))}
        helperText={message.length > MAX_MESSAGE - 200 ? `${message.length} / ${MAX_MESSAGE}` : " "}
        slotProps={{ htmlInput: { maxLength: MAX_MESSAGE } }}
        sx={inputSx}
      />
      <TextField
        label="Your email or LinkedIn (optional)"
        value={contact}
        onChange={(e) => setContact(e.target.value.slice(0, MAX_CONTACT))}
        slotProps={{ htmlInput: { maxLength: MAX_CONTACT, autoCapitalize: "none", autoComplete: "email" } }}
        sx={inputSx}
      />
      {state === "limit" && (
        <Typography variant="body2" sx={{ color: theme.palette.error.light }}>
          This note can't take more replies. Email me instead.
        </Typography>
      )}
      {state === "error" && (
        <Typography variant="body2" sx={{ color: theme.palette.error.light }}>
          Couldn't send. Try again.
        </Typography>
      )}
      <Box>
        <Button
          type="submit"
          variant="contained"
          disabled={!message.trim() || state === "sending" || state === "limit"}
          sx={{
            minHeight: 44,
            px: 3,
            bgcolor: accent,
            color: "#10170d",
            fontWeight: 600,
            textTransform: "none",
            "@media (hover: hover)": { "&:hover": { bgcolor: accent, filter: "brightness(1.08)" } },
          }}
        >
          {state === "sending" ? "Sending" : "Send reply"}
        </Button>
      </Box>
    </Box>
  );
};

const PersonalNote = () => {
  const { token = "" } = useParams();
  const { accent, proseSx } = useFarewellStyles();
  const [load, setLoad] = useState<LoadState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/notes/${encodeURIComponent(token)}`)
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 404) setLoad({ status: "missing" });
        else if (!res.ok) setLoad({ status: "error" });
        else setLoad({ status: "ready", note: (await res.json()) as Note });
      })
      .catch(() => {
        if (!cancelled) setLoad({ status: "error" });
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  if (load.status === "missing") return <NotFound />;

  if (load.status !== "ready") {
    return (
      <FarewellLayout>
        {load.status === "error" && (
          <Typography component="p" variant="body1" sx={{ ...proseSx, mt: 6 }}>
            Couldn't load this note. Refresh to try again.
          </Typography>
        )}
      </FarewellLayout>
    );
  }

  const { note } = load;
  const firstName = note.name.trim().split(/\s+/)[0];

  return (
    <FarewellLayout>
      <Box component="section" sx={{ mb: { xs: 5, md: 6 } }}>
        <Typography
          component="h1"
          variant="h4"
          sx={{
            fontSize: { xs: "2rem", md: "2.6rem" },
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.15,
            mb: 4,
          }}
        >
          Hi {firstName},
        </Typography>
        {paragraphsOf(note.body).map((paragraph, index) => (
          <Typography
            key={index}
            component="p"
            variant="body1"
            sx={{ ...proseSx, mb: 2.5, whiteSpace: "pre-line" }}
          >
            {paragraph}
          </Typography>
        ))}
        {note.signoff && (
          <Typography component="p" variant="body1" sx={{ ...proseSx, mt: 4, fontWeight: 500 }}>
            {note.signoff}
          </Typography>
        )}
      </Box>

      <SectionDivider />

      <Box component="section" sx={{ mb: { xs: 5, md: 7 } }}>
        <Link
          href="/deere"
          sx={{
            color: accent,
            fontWeight: 600,
            fontSize: "1.05rem",
            textDecorationColor: "currentColor",
            textUnderlineOffset: "0.2em",
            display: "inline-flex",
            alignItems: "center",
            minHeight: 44,
          }}
        >
          Two Years at John Deere
        </Link>
        <ContactBlock />
      </Box>

      <SectionDivider />

      <Box component="section" sx={{ mb: { xs: 5, md: 6 } }}>
        <Typography component="h2" variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
          Reply
        </Typography>
        <ReplyForm token={token} />
      </Box>
    </FarewellLayout>
  );
};

export default PersonalNote;
