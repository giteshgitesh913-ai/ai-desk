const DEFAULT_NEXT = "/my-tools";

export function sanitizeNext(raw: FormDataEntryValue | string | null | undefined): string {
  if (typeof raw !== "string") return DEFAULT_NEXT;
  const trimmed = raw.trim();
  if (!trimmed.startsWith("/")) return DEFAULT_NEXT;
  if (trimmed.startsWith("//") || trimmed.startsWith("/\\")) return DEFAULT_NEXT;
  if (trimmed.includes("\n") || trimmed.includes("\r")) return DEFAULT_NEXT;
  return trimmed;
}

export function siteOrigin(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv && /^https?:\/\//.test(fromEnv)) {
    return fromEnv.replace(/\/+$/, "");
  }
  return "http://localhost:3000";
}
