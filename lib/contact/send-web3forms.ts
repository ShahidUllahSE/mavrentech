import type { ContactPayload } from "@/lib/contact/validate-contact";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export type SendResult = { ok: true } | { ok: false; error: string; code: "config" | "send" };

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

export async function submitContactViaWeb3Forms(data: ContactPayload): Promise<SendResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
  if (!accessKey) {
    return {
      ok: false,
      code: "config",
      error: "Contact form is not configured. Please email us directly.",
    };
  }

  const topic = data.subject || "Website enquiry";

  try {
    const res = await fetch(WEB3FORMS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: data.name,
        email: data.email,
        subject: `Mavren website: ${topic}`,
        message: data.message,
        from_name: "Mavren website",
        replyto: data.email,
      }),
    });

    const json = (await res.json().catch(() => ({}))) as Web3FormsResponse;

    if (!res.ok || !json.success) {
      console.error("[contact/web3forms]", res.status, json);
      return {
        ok: false,
        code: "send",
        error: json.message || "We could not send your message. Please try again or email us directly.",
      };
    }

    return { ok: true };
  } catch (e) {
    console.error("[contact/web3forms]", e);
    return {
      ok: false,
      code: "send",
      error: "We could not send your message. Please try again or email us directly.",
    };
  }
}