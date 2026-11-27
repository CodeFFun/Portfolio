import { useSyncExternalStore } from "react";

// --- Current time, ticking once a second (0 during server render). ---

function subscribeSeconds(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}

export function useNow() {
  return useSyncExternalStore(
    subscribeSeconds,
    () => Math.floor(Date.now() / 1000) * 1000,
    () => 0,
  );
}
