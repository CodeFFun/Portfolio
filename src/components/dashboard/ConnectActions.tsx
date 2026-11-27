"use client";

import { useActionState, useRef } from "react";
import { CheckCircle2, Mail, Send, X } from "lucide-react";
import { CalButton } from "./CalButton";
import { siteConfig } from "@/config/site";
import { sendContact, type ContactFields, type ContactState } from "@/app/actions/contact";

const { email } = siteConfig.links;

export const CONTACT_DIALOG_ID = "contact-dialog";

function mailto(fields?: ContactFields) {
  const params = new URLSearchParams({ subject: "Hello from your portfolio" });
  if (fields) params.set("body", `${fields.message}\n\n— ${fields.name}`);
  return `mailto:${email}?${params.toString().replace(/\+/g, "%20")}`;
}

/** "Send an email" (contact form in a dialog) and "Book a call" (Cal.com) buttons for the Connect card. */
export function ConnectActions() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const fields = state.status === "error" || state.status === "unconfigured" ? state.fields : undefined;

  return (
    <>
      <div className="connect__actions">
        <button className="btn" onClick={() => dialog.current?.showModal()}>
          <Mail size={15} aria-hidden /> Send an email
        </button>
        <CalButton />
      </div>

      <dialog
        ref={dialog}
        id={CONTACT_DIALOG_ID}
        className="dialog"
        aria-labelledby="contact-title"
        // Clicking the backdrop (the dialog element itself, outside the panel) closes it.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      >
        <div className="dialog__panel">
          <div className="dialog__head">
            <h2 id="contact-title" className="card__title">
              <Mail size={15} aria-hidden /> Send me an email
            </h2>
            <button className="dialog__close" onClick={() => dialog.current?.close()} aria-label="Close">
              <X size={18} />
            </button>
          </div>

          {state.status === "sent" ? (
            <div className="dialog__done">
              <CheckCircle2 size={28} aria-hidden />
              <p>Thanks! Your message is on its way. I&apos;ll reply to the email you gave.</p>
            </div>
          ) : state.status === "unconfigured" ? (
            <div className="dialog__done">
              <p>Your message is ready. Open it in your email app to send it:</p>
              <a className="btn" href={mailto(fields)} target="_blank" rel="noreferrer">
                <Send size={15} aria-hidden /> Open in email app
              </a>
              <p className="muted small">or write to {email}</p>
            </div>
          ) : (
            <form action={action} className="contact-form">
              <label>
                Name
                <input name="name" required maxLength={100} autoComplete="name" defaultValue={fields?.name} />
              </label>
              <label>
                Your email
                <input name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={fields?.email} />
              </label>
              <label>
                Message
                <textarea name="message" required minLength={10} maxLength={5000} rows={5} defaultValue={fields?.message} />
              </label>
              <label className="contact-form__trap" aria-hidden>
                Company
                <input name="company" tabIndex={-1} autoComplete="off" />
              </label>
              {state.status === "error" && (
                <p className="contact-form__error" role="alert">
                  {state.message}{" "}
                  <a href={mailto(fields)} target="_blank" rel="noreferrer">
                    {email}
                  </a>
                </p>
              )}
              <button className="btn" type="submit" disabled={pending}>
                <Send size={15} aria-hidden /> {pending ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
