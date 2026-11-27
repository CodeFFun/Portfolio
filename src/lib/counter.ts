import { siteConfig } from "@/config/site";

const BASE = "https://abacus.jasoncameron.dev";

/** Reads (or increments, with `hit`) a public Abacus counter. Null when disabled or offline. */
export async function counter(key: string, hit = false): Promise<number | null> {
  const ns = siteConfig.counterNamespace;
  if (!ns) return null;
  try {
    const res = await fetch(`${BASE}/${hit ? "hit" : "get"}/${ns}/${key}`);
    if (!res.ok) return res.status === 404 ? 0 : null;
    const data = (await res.json()) as { value?: number };
    return typeof data.value === "number" ? data.value : null;
  } catch {
    return null;
  }
}
