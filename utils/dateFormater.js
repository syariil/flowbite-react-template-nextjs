export function time_formated(time) {
  const utcz = new Date(`2026-01-01T${time}Z`);
  return utcz.toLocaleTimeString("id-ID", {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function dateFormated(dates) {
  const utcZ = new Date(dates);

  return utcZ.toLocaleDateString("id-ID", {
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
