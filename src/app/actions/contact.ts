"use server";

import { siteConfig } from "@/config/site";

export type ContactFields = { name: string; email: string; message: string };

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "error"; message: string; fields: ContactFields }
  // No Formspree form set: the client offers a pre-filled mailto instead.
  | { status: "unconfigured"; fields: ContactFields };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Forwards a contact-form message to Formspree, which emails it to you. */
export async function sendContact(_prev: ContactState, form: FormData): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (form.get("company")) return { status: "sent" };

  const fields: ContactFields = {
    name: String(form.get("name") ?? "").trim().slice(0, 100),
    email: String(form.get("email") ?? "").trim().slice(0, 200),
    message: String(form.get("message") ?? "").trim().slice(0, 5000),
  };

  if (!fields.name || !EMAIL_RE.test(fields.email) || fields.message.length < 10) {
    return {
      status: "error",
      message: "Please add your name, a valid email and a message of at least 10 characters.",
      fields,
    };
  }

  const formId = siteConfig.contactForm;
  if (!formId) return { status: "unconfigured", fields };

  try {
    const res = await fetch(`https://formspree.io/f/${formId}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({
        name: fields.name,
        email: fields.email,
        message: fields.message,
        _subject: `Portfolio message from ${fields.name.replace(/[\r\n]+/g, " ")}`,
      }),
    });
    if (!res.ok) throw new Error(`Formspree ${res.status}: ${await res.text()}`);
    return { status: "sent" };
  } catch (err) {
    console.error("Contact form failed:", err);
    return { status: "error", message: "Couldn't send right now. You can email me directly instead.", fields };
  }
}
