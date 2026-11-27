"use client";

import { ArrowRight } from "lucide-react";
import { CONTACT_DIALOG_ID } from "./ConnectActions";

/** Opens the Connect card's contact dialog from elsewhere on the page. */
export function CollabLink() {
  return (
    <button
      className="collab-link"
      onClick={() => (document.getElementById(CONTACT_DIALOG_ID) as HTMLDialogElement | null)?.showModal()}
    >
      Want to collaborate? Let&apos;s talk <ArrowRight size={12} aria-hidden />
    </button>
  );
}
