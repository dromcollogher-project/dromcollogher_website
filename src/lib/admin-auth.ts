export function getAdminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? "")
    .replace(/^["']|["']$/g, "")
    .split(",")
    .map((email) => email.replace(/^["']|["']$/g, "").trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminAllowlistConfigured(): boolean {
  return getAdminEmails().length > 0;
}

export function isAdminEmail(email: string | null | undefined): boolean {
  const rawAllowlist = process.env.ADMIN_EMAILS;
  const result = email ? getAdminEmails().includes(email.trim().toLowerCase()) : false;
  if (process.env.NODE_ENV === "development" || process.env.DEBUG_ADMIN_AUTH === "true") {
    console.info("[admin-auth] allowlist check", {
      email: email ?? null,
      rawAllowlist: rawAllowlist ?? null,
      result,
    });
  }
  return result;
}

export function adminEmailFromCandidates(candidates: unknown[]): string | null {
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.includes("@")) {
      return candidate.trim().toLowerCase();
    }
  }
  return null;
}
