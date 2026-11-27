"use client";

import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useNow } from "@/lib/hooks";

const timeFmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  timeZone: siteConfig.timezone,
});

export function LocationCard() {
  const now = useNow();

  return (
    <section className="card bento__location" aria-labelledby="location-title">
      <h2 id="location-title" className="card__title">
        <MapPin size={15} aria-hidden /> Currently Based In
      </h2>
      <div className="radar" aria-hidden>
        <span className="radar__pin" />
      </div>
      <p className="location">
        <span>{siteConfig.location}</span>
        <time className="location__time">{now ? timeFmt.format(now) : "--:--:--"}</time>
      </p>
    </section>
  );
}
