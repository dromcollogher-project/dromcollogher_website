import type { Metadata } from "next";
import type { ReactNode } from "react";
import { KeystaticLogoutSync } from "./KeystaticLogoutSync";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: ReactNode }) {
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
      <KeystaticLogoutSync />
      {children}
    </>
  );
}
