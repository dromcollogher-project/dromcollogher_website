import { draftMode } from "next/headers";
import { NextResponse } from "next/server";
import { getAdminStatus } from "@/lib/admin-session";

export async function GET(request: Request) {
  const status = await getAdminStatus();
  if (!status.ok) {
    return NextResponse.json(
      { error: status.status === 403 ? "Forbidden" : "Unauthorized" },
      { status: status.status },
    );
  }
  const draft = await draftMode();
  draft.disable();
  return NextResponse.redirect(new URL("/", request.url));
}
