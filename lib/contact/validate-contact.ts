export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function parseContactBody(
  body: unknown,
): { ok: true; data: ContactPayload } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request." };
  }
  const raw = body as Record<string, unknown>;

  if (typeof raw.website === "string" && raw.website.trim() !== "") {
    return { ok: true, data: { name: "", email: "", subject: "", message: "" } };
  }

  const name = typeof raw.name === "string" ? raw.name.trim() : "";
  const email = typeof raw.email === "string" ? raw.email.trim() : "";
  const subject = typeof raw.subject === "string" ? raw.subject.trim() : "";
  const message = typeof raw.message === "string" ? raw.message.trim() : "";

  if (!name || name.length > 200) {
    return { ok: false, error: "Please enter your name (max 200 characters)." };
  }
  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (subject.length > 200) {
    return { ok: false, error: "Subject is too long." };
  }
  if (!message || message.length > 5000) {
    return { ok: false, error: "Please enter a message (max 5000 characters)." };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      subject: subject || "Website enquiry — Mavren",
      message,
    },
  };
}

export function isHoneypotOnly(data: ContactPayload) {
  return !data.name && !data.email && !data.message;
}