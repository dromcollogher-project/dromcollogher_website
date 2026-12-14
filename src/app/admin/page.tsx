import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireAdminPage } from "@/lib/admin-session";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ to?: string | string[] }>;
}) {
  const params = await searchParams;
  const to = Array.isArray(params.to) ? params.to[0] : params.to;
  const target =
    to && to.startsWith("/keystatic") && !to.startsWith("//") ? to : "/keystatic";
  const callbackUrl =
    target === "/keystatic" ? "/admin" : `/admin?to=${encodeURIComponent(target)}`;
  await requireAdminPage(callbackUrl);
  redirect(target);
}
