import type { Metadata } from "next";
import type { ReactNode } from "react";
import { requireAdminPage } from "@/lib/admin-session";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function Layout({ children }: { children: ReactNode }) {
  await requireAdminPage("/keystatic");
  return (
    <>
      <style>{`
        [data-testid="branch-selector"],
        .branch-dropdown,
        .branch-selector,
        div:has(> input[aria-label="Current branch"]),
        [aria-label="Current branch"] {
          display: none !important;
        }
      `}</style>
      {children}
    </>
  );
}
