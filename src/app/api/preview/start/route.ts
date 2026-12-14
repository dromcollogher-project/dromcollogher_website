import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { getAdminStatus } from "@/lib/admin-session";

const safePath = (value: string | null) =>
  value && value.startsWith("/") && !value.startsWith("//") ? value : "/";

export async function GET(request: Request) {
  const to = safePath(new URL(request.url).searchParams.get("to"));
  const status = await getAdminStatus();
  if (!status.ok) {
    if (status.status === 403) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    const params = new URLSearchParams({
      callbackUrl: `/api/preview/start?to=${encodeURIComponent(to)}`,
    });
    return NextResponse.redirect(new URL(`/admin-login?${params.toString()}`, request.url));
  }
  const draft = await draftMode();
  draft.enable();
  return NextResponse.redirect(new URL(to, request.url));
}
