import type { Language } from "@/lib/github";

/** Stacked language bar. `max` folds the smallest languages into "Other" in the legend. */
export function LanguageBar({ languages, legend = false, max }: { languages: Language[]; legend?: boolean; max?: number }) {
  let items = languages;
  if (max && languages.length > max) {
    const rest = languages.slice(max);
    items = [
      ...languages.slice(0, max),
      {
        name: "Other",
        bytes: rest.reduce((n, l) => n + l.bytes, 0),
        percent: rest.reduce((n, l) => n + l.percent, 0),
        color: "var(--overlay1)",
      },
    ];
  }

  return (
    <div className="langs">
      <div
        className="langs__bar"
        role="img"
        aria-label={languages.map((l) => `${l.name} ${l.percent.toFixed(0)}%`).join(", ")}
      >
        {languages.map((l) => (
          <span key={l.name} style={{ width: `${l.percent}%`, background: l.color }} title={`${l.name} ${l.percent.toFixed(1)}%`} />
        ))}
      </div>
      {legend && (
        <ul className="langs__legend">
          {items.map((l) => (
            <li key={l.name}>
              <i style={{ background: l.color }} />
              {l.name} <span>{l.percent < 1 ? "<1" : l.percent.toFixed(0)}%</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
