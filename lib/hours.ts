import { SITE } from "./site-data";

export interface OpenStatus {
  isOpen: boolean;
  label: string;
  detail: string;
}

export function getLondonOpenStatus(now: Date = new Date()): OpenStatus {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const totalMinutes = hour * 60 + minute;

  const openMinutes = SITE.hours.openHour * 60 + SITE.hours.openMinute;
  const closeMinutes = SITE.hours.closeHour * 60 + SITE.hours.closeMinute;

  if (totalMinutes >= openMinutes && totalMinutes < closeMinutes) {
    return {
      isOpen: true,
      label: "Open Now",
      detail: "Taking orders until 23:00 (UK time)",
    };
  }

  return {
    isOpen: false,
    label: "Currently Closed",
    detail: "Opens daily at 17:00 (UK time)",
  };
}
