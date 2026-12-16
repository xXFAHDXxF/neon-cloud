import type { AccessKey, KeyStatus } from "@/core/types";

export function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value || 0);
}

export function formatDate(timestamp?: number | null, withTime = false) {
  if (!timestamp) return "—";
  return new Intl.DateTimeFormat("ar-EG-u-nu-latn", {
    day: "2-digit",
    month: "short",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    year: new Date(timestamp).getFullYear() === new Date().getFullYear() ? undefined : "numeric",
  }).format(new Date(timestamp));
}

export function formatRelative(timestamp?: number | null) {
  if (!timestamp) return "—";
  const seconds = Math.round((timestamp - Date.now()) / 1000);
  const abs = Math.abs(seconds);
  const prefix = seconds >= 0 ? "خلال" : "منذ";
  if (abs < 60) return seconds >= 0 ? "أقل من دقيقة" : "منذ لحظات";
  if (abs < 3600) return `${prefix} ${Math.floor(abs / 60)} د`;
  if (abs < 86400) return `${prefix} ${Math.floor(abs / 3600)} س`;
  if (abs < 2592000) return `${prefix} ${Math.floor(abs / 86400)} يوم`;
  return formatDate(timestamp);
}

/** Always returns clean LTR-safe ASCII text so digits never reorder inside RTL containers. */
export function formatDuration(ms: number) {
  if (!Number.isFinite(ms) || ms <= 0) return "00:00:00";
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const hms = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  return days > 0 ? `${days}d ${hms}` : hms;
}

export function formatShortDuration(ms: number) {
  if (!Number.isFinite(ms) || ms <= 0) return "—";
  const parts = msToDurationParts(ms);
  const out: string[] = [];
  if (parts.years) out.push(`${parts.years} سنة`);
  if (parts.months) out.push(`${parts.months} شهر`);
  if (parts.days) out.push(`${parts.days} يوم`);
  if (parts.hours && out.length < 2) out.push(`${parts.hours} ساعة`);
  if (parts.minutes && out.length < 2) out.push(`${parts.minutes} دقيقة`);
  if (parts.seconds && out.length === 0) out.push(`${parts.seconds} ثانية`);
  return out.slice(0, 2).join(" و ") || "أقل من دقيقة";
}

export function durationToMs(input: {
  years?: number;
  months?: number;
  days?: number;
  hours?: number;
  minutes?: number;
  seconds?: number;
}) {
  return (
    (input.years || 0) * 31536000000 +
    (input.months || 0) * 2592000000 +
    (input.days || 0) * 86400000 +
    (input.hours || 0) * 3600000 +
    (input.minutes || 0) * 60000 +
    (input.seconds || 0) * 1000
  );
}

export function msToDurationParts(ms: number) {
  const safe = Math.max(0, ms || 0);
  return {
    years: Math.floor(safe / 31536000000),
    months: Math.floor((safe % 31536000000) / 2592000000),
    days: Math.floor((safe % 2592000000) / 86400000),
    hours: Math.floor((safe % 86400000) / 3600000),
    minutes: Math.floor((safe % 3600000) / 60000),
    seconds: Math.floor((safe % 60000) / 1000),
  };
}

export function getKeyStatus(key: AccessKey, now = Date.now()): KeyStatus {
  if (!key.claimedAt) return "pending";
  if (key.expiry && now > key.expiry) return "expired";
  return "active";
}

export function keyStatusLabel(status: KeyStatus) {
  if (status === "active") return "نشط";
  if (status === "expired") return "منتهي";
  return "بانتظار التفعيل";
}

export function formatAllowedLevels(levels?: string | null) {
  if (!levels || levels === "all") return "كل المستويات (1–42)";
  return levels
    .split(",")
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .join(" · ");
}

export function levelIsAllowed(level: number, allowedLevels?: string | null) {
  if (!allowedLevels || allowedLevels === "all") return true;
  return allowedLevels.split(",").some((chunk) => {
    const [from, to] = chunk.trim().split("-").map((part) => Number(part));
    if (Number.isFinite(to)) return level >= from && level <= to;
    return level === from;
  });
}

export function compressLevels(levels: number[]): string {
  const sorted = Array.from(new Set(levels.filter((n) => n >= 1 && n <= 42))).sort((a, b) => a - b);
  if (sorted.length === 0 || sorted.length === 42) return "all";
  const ranges: string[] = [];
  let start = sorted[0];
  let prev = sorted[0];
  for (let i = 1; i <= sorted.length; i += 1) {
    const current = sorted[i];
    if (current === prev + 1) {
      prev = current;
    } else {
      ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
      start = current;
      prev = current;
    }
  }
  return ranges.join(",");
}

export function progressPercent(expiry: number | null, durationMs: number, now = Date.now()) {
  if (!expiry || !durationMs) return 100;
  const started = expiry - durationMs;
  const elapsed = now - started;
  return Math.max(0, Math.min(100, 100 - (elapsed / durationMs) * 100));
}

export function initials(name: string) {
  return (name || "؟")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
}

export function todayKey(timestamp: number) {
  const date = new Date(timestamp);
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}
