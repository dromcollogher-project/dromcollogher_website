"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { KeystaticPage } from "./keystatic";
import { logoutAdmin } from "./actions";

const singletonRoutes: Record<string, string> = {
  home: "/",
  homepage: "/",
  navigation: "/",
  committee: "/#committee",
  communityGroups: "/#groups",
  roles: "/#roles",
};

function previewPathFor(pathname: string) {
  const parts = pathname.split("/").filter(Boolean);
  const collectionIndex = parts.indexOf("collection");
  if (collectionIndex >= 0) {
    const collection = parts[collectionIndex + 1];
    const editIndex = parts.indexOf("edit");
    const slug = editIndex >= 0 ? parts[editIndex + 1] : undefined;
    if (collection === "stories") return slug ? `/stories/${slug}` : "/#stories";
    if (collection === "resources") return "/#resources";
    return "/";
  }
  const singletonIndex = parts.indexOf("singleton");
  if (singletonIndex >= 0) {
    return singletonRoutes[parts[singletonIndex + 1]] ?? "/";
  }
  return "/";
}

function hideSlugInputs(root: ParentNode) {
  root.querySelectorAll("label").forEach((label) => {
    if (label.textContent?.trim() !== "Slug") return;
    let el: HTMLElement | null = label;
    for (let i = 0; i < 8 && el.parentElement; i++) {
      el = el.parentElement;
      if (el.querySelectorAll("input, textarea, select").length === 1) {
        el.style.display = "none";
        break;
      }
    }
  });
}

function labelCloudSignInButton(root: ParentNode) {
  root.querySelectorAll("button").forEach((button) => {
    if (button.dataset.ncLabeled) return;
    if (button.textContent?.trim() !== "Sign into Cloud") return;
    const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      if (node.textContent?.trim() === "Sign into Cloud") {
        node.textContent = "Sign into Cloud (NC only)";
        button.dataset.ncLabeled = "true";
        break;
      }
    }
  });
}

export default function KeystaticWithPreview() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [widthPct, setWidthPct] = useState(50);
  const [refreshKey, setRefreshKey] = useState(0);
  const dragging = useRef(false);
  const previewPath = previewPathFor(pathname ?? "/keystatic");

  const refresh = useCallback(() => setRefreshKey((k) => k + 1), []);

  useEffect(() => {
    hideSlugInputs(document);
    labelCloudSignInButton(document);
    let scheduled = false;
    const observer = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        hideSlugInputs(document);
        labelCloudSignInButton(document);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const originalFetch = window.fetch.bind(window);
    window.fetch = (async (...args: Parameters<typeof fetch>) => {
      const [input, init] = args;
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
      const result = await originalFetch(...args);
      if (url.includes("/api/keystatic/") && method !== "GET") {
        window.setTimeout(refresh, 600);
      }
      return result;
    }) as typeof fetch;
    const onFocus = () => refresh();
    window.addEventListener("focus", onFocus);
    return () => {
      window.fetch = originalFetch;
      window.removeEventListener("focus", onFocus);
    };
  }, [open, refresh]);

  useEffect(() => {
    refresh();
  }, [pathname, refresh]);

  const logoutButton = (
    <form action={logoutAdmin} className="fixed bottom-16 left-4 z-[9999]">
      <button
        type="submit"
        className="rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground shadow-lg hover:bg-muted"
      >
        Logout
      </button>
    </form>
  );

  if (!open) {
    return (
      <>
        <KeystaticPage />
        {logoutButton}
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed bottom-4 right-4 z-[9999] rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-lg hover:opacity-90"
        >
          Preview
        </button>
      </>
    );
  }

  return (
    <div className="flex h-screen w-full">
      <div className="relative min-w-0 flex-1 overflow-hidden">
        <KeystaticPage />
        {logoutButton}
      </div>
      <div
        role="separator"
        aria-orientation="vertical"
        className="w-2 shrink-0 cursor-col-resize bg-border hover:bg-primary"
        onPointerDown={(event) => {
          dragging.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!dragging.current) return;
          const pct = 100 - (event.clientX / window.innerWidth) * 100;
          setWidthPct(Math.min(80, Math.max(25, pct)));
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
      />
      <div className="flex shrink-0 flex-col border-l bg-background" style={{ width: `${widthPct}%` }}>
        <div className="flex items-center justify-between gap-2 border-b px-3 py-2">
          <span className="truncate text-sm font-medium">{previewPath}</span>
          <span className="flex shrink-0 items-center gap-2">
            <button type="button" onClick={refresh} className="rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted">
              Refresh
            </button>
            <button type="button" onClick={() => setOpen(false)} className="rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted">
              Close
            </button>
          </span>
        </div>
        <iframe
          key={`${previewPath}-${refreshKey}`}
          title="Live preview"
          src={`/api/preview/start?to=${encodeURIComponent(previewPath)}`}
          className="min-h-0 flex-1 bg-white"
        />
      </div>
    </div>
  );
}
