import type { ContactPayload } from "@/lib/contact/validate-contact";
import { buildWeb3FormsBody } from "@/lib/contact/web3forms-client";

const WEB3FORMS_URL = "https://api.web3forms.com/submit";

export type SendResult = { ok: true } | { ok: false; error: string; code: "config" | "send" };

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
};

export async function submitContactViaWeb3Forms(data: ContactPayload): Promise<SendResult> {
  const accessKey =
    process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
  if (!accessKey) {
    return {
      ok: false,
      code: "config",
      error: "Contact form is not configured. Please email us directly.",
    };
  }

  try {
    const res = await fetch(WEB3FORMS_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(
        buildWeb3FormsBody(
          {
            name: data.name,
            email: data.email,
            topic: data.subject,
            message: data.message,
          },
          accessKey,
        ),
      ),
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