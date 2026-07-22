export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function pad(n: number): string {
  return n.toString().padStart(2, "0");
}

export function buildGoogleMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsEmbedUrl(query: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function buildGoogleCalendarUrl(opts: {
  title: string;
  details: string;
  location: string;
  start: string;
  end: string;
}): string {
  const format = (iso: string) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: opts.title,
    details: opts.details,
    location: opts.location,
    dates: `${format(opts.start)}/${format(opts.end)}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
