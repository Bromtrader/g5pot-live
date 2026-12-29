export function isNonEmptyString(v: unknown, max = 500): v is string {
  return typeof v === "string" && v.trim().length > 0 && v.length <= max;
}

export function isEmail(v: unknown): v is string {
  return typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 254;
}

/** Strip tags/control chars for plain-text fields rendered back to users. */
export function sanitizeText(v: string, max = 1000): string {
  return v.replace(/<[^>]*>/g, "").replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, max);
}

export function containsLink(v: string): boolean {
  return /https?:\/\/|www\./i.test(v);
}
