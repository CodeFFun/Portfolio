"use server";

import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

export type ContactFields = { name: string; email: string; message: string };

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | { status: "error"; message: string; fields: ContactFields }
  // SMTP isn't set up: the client offers a pre-filled mailto instead.
  | { status: "unconfigured"; fields: ContactFields };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Emails a contact-form message to `siteConfig.links.email`.
 * Needs SMTP_USER and SMTP_PASS (for Gmail: an app password); SMTP_HOST / SMTP_PORT default to Gmail.
 */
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

  const { SMTP_USER, SMTP_PASS, SMTP_HOST = "smtp.gmail.com", SMTP_PORT = "465" } = process.env;
  if (!SMTP_USER || !SMTP_PASS) return { status: "unconfigured", fields };

  try {
    const port = Number(SMTP_PORT);
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });
    const name = fields.name.replace(/[\r\n]+/g, " ");
    await transporter.sendMail({
      from: { name: "Portfolio contact form", address: SMTP_USER },
      to: siteConfig.links.email,
      replyTo: { name, address: fields.email },
      subject: `Portfolio message from ${name}`,
      text: `${fields.message}\n\n— ${name} <${fields.email}>`,
    });
    return { status: "sent" };
  } catch (err) {
    console.error("Contact email failed:", err);
    return { status: "error", message: "Couldn't send right now. You can email me directly instead.", fields };
  }
}
