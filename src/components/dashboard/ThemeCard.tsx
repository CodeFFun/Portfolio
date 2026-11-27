"use client";

import { Palette } from "lucide-react";
import { ACCENTS, SCHEMES, setTheme, useTheme, type Scheme } from "@/lib/theme";

const SCHEME_LABELS: Record<Scheme, string> = {
  tokyonight: "Tokyo Night",
  kanagawa: "Kanagawa",
  rosepine: "Rosé Pine",
  dawn: "Dawn",
};

export function ThemeCard() {
  const theme = useTheme();

  return (
    <section className="card bento__theme" aria-labelledby="theme-title">
      <h2 id="theme-title" className="card__title">
        <Palette size={15} aria-hidden /> Theme
      </h2>

      <div className="flavors" role="radiogroup" aria-label="Color scheme">
        {SCHEMES.map((s) => (
          <button
            key={s}
            role="radio"
            aria-checked={theme.scheme === s}
            className="flavors__btn"
            onClick={() => setTheme({ scheme: s })}
          >
            {SCHEME_LABELS[s]}
          </button>
        ))}
      </div>

      <div className="swatches" role="radiogroup" aria-label="Accent colour">
        {ACCENTS.map((a) => (
          <button
            key={a}
            role="radio"
            aria-checked={theme.accent === a}
            aria-label={a}
            title={a}
            className="swatches__btn"
            style={{ background: `var(--${a})` }}
            onClick={() => setTheme({ accent: a })}
          />
        ))}
      </div>

      <label className="toggle">
        <input type="checkbox" checked={theme.bg} onChange={(e) => setTheme({ bg: e.target.checked })} />
        Background effect: <strong>{theme.bg ? "on" : "off"}</strong>
      </label>
    </section>
  );
}
