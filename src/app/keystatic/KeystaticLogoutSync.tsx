"use client";

import { useEffect } from "react";

export function KeystaticLogoutSync() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = (event.target as Element | null)?.closest('button, a, [role="menuitem"]');
      if (!target) return;
      const text = target.textContent?.trim() ?? "";
      if (!/log ?out|sign ?out/i.test(text)) return;

      void (async () => {
        try {
          const res = await fetch("/api/auth/csrf");
          if (!res.ok) return;
          const { csrfToken } = (await res.json()) as { csrfToken?: string };
          if (!csrfToken) return;
          await fetch("/api/auth/signout", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({ csrfToken, json: "true" }),
            keepalive: true,
          });
        } catch {
          // Ignore background sign-out errors
        }
      })();
    };

    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
