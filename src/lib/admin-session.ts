import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { isAdminEmail } from "@/lib/admin-auth";

export type AdminStatus =
  | { ok: true; email: string }
  | { ok: false; status: 401 | 403 };

export async function getAdminStatus(): Promise<AdminStatus> {
  const session = await auth();
  const email = session?.user?.email;
  if (!email) return { ok: false, status: 401 };
  if (!isAdminEmail(email)) return { ok: false, status: 403 };
  return { ok: true, email };
}

export async function requireAdminPage(callbackUrl = "/admin"): Promise<string> {
  const status = await getAdminStatus();
  if (status.ok) return status.email;
  const params = new URLSearchParams({ callbackUrl });
  if (status.status === 403) params.set("error", "AccessDenied");
  redirect(`/admin-login?${params.toString()}`);
}

export async function denyUnauthorizedAdmin(): Promise<NextResponse | null> {
  const status = await getAdminStatus();
  if (status.ok) return null;
  return NextResponse.json(
    { error: status.status === 403 ? "Forbidden" : "Unauthorized" },
    { status: status.status },
  );
}
