import { CalendarHeart } from "lucide-react";
import { ConnectActions } from "./ConnectActions";

export function ConnectCard() {
  return (
    <section className="card bento__connect" aria-labelledby="connect-title">
      <h2 id="connect-title" className="card__title">
        <CalendarHeart size={15} aria-hidden /> Let&apos;s Connect
      </h2>
      <p className="muted">Always open to interesting projects and conversations.</p>
      <ConnectActions />
    </section>
  );
}
