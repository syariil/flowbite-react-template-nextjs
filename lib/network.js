export function isOnline() {
  return typeof navigator !== "undefined" && navigator.onLine;
}

export function listenNetworkChanges(onOnline, onOffline) {
  if (typeof window === "undefined") return;

  window.addEventListener("online", onOnline);
  window.addEventListener("offline", onOffline);

  return () => {
    window.removeEventListener("online", onOnline);
    window.removeEventListener("offline", onOffline);
  };
}
