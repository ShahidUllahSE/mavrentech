/** Payload for https://api.web3forms.com/submit (works from browser — no server route required). */

export type Web3FormsSubmitInput = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

export function getWeb3FormsAccessKey(): string | undefined {
  return process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() || undefined;
}

export function buildWeb3FormsBody(input: Web3FormsSubmitInput, accessKey: string) {
  const topic = input.topic.trim() || "Website enquiry";
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  return {
    access_key: accessKey,
    name,
    email,
    topic,
    subject: `Mavren website: ${topic}`,
    /** Full copy for the team inbox (Web3Forms lists all fields in the notification email). */
    message: [
      "New contact form submission — mavrentech.com",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      "",
      "Message:",
      message,
    ].join("\n"),
    from_name: "Mavren website",
    replyto: email,
  };
}

export async function submitWeb3FormsFromClient(
  input: Web3FormsSubmitInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const accessKey = getWeb3FormsAccessKey();
  if (!accessKey) {
    return {
      ok: false,
      error: "Contact form is not configured on this site. Please email info@mavrentech.com.",
    };
  }

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(buildWeb3FormsBody(input, accessKey)),
    });

    const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };

    if (!json.success) {
      return {
        ok: false,
        error:
          json.message ||
          "We could not send your message. Please try again or email info@mavrentech.com.",
      };
    }

    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Network error. Please try again or email info@mavrentech.com.",
    };
  }
}