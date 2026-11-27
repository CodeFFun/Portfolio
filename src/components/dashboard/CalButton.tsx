"use client";

import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";
import { CalendarClock } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useTheme } from "@/lib/theme";

const NAMESPACE = "portfolio";

/** Opens the Cal.com booking popup, styled to match the current theme and accent. */
export function CalButton() {
  const { scheme, accent } = useTheme();
  const calLink = siteConfig.links.cal;

  useEffect(() => {
    if (!calLink) return;
    let cancelled = false;
    getCalApi({ namespace: NAMESPACE }).then((cal) => {
      if (cancelled) return;
      const brand = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
      cal("ui", {
        theme: scheme === "dawn" ? "light" : "dark",
        cssVarsPerTheme: { light: { "cal-brand": brand }, dark: { "cal-brand": brand } },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    });
    return () => {
      cancelled = true;
    };
  }, [calLink, scheme, accent]);

  if (!calLink) return null;

  return (
    <button
      className="btn btn--ghost"
      data-cal-namespace={NAMESPACE}
      data-cal-link={calLink}
      data-cal-config='{"layout":"month_view"}'
    >
      <CalendarClock size={15} aria-hidden /> Book a call
    </button>
  );
}
