"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { NavLink } from "@/lib/stories";

const defaultLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Stories", href: "#stories" },
  { label: "Communities", href: "#groups" },
  { label: "Roles", href: "#roles" },
  { label: "Resources", href: "#resources" },
];

const defaultSchemeLinks: NavLink[] = [
  { label: "CE Scheme", href: "/stories/ce-scheme-dromcollogher-broadford-ce-scheme" },
  { label: "Human Resources", href: "/stories/dromcollogher-broadford-ce-scheme-human-resource-management" },
  { label: "Training", href: "/stories/training" },
  { label: "Meals on Wheels", href: "/stories/meals-on-wheels" },
  { label: "Day Care Centre", href: "/stories/day-care-centre" },
  { label: "Volunteers", href: "/stories/volunteers" },
  { label: "Nutrition in Seniors", href: "/stories/impotance-of-good-nutrition-in-seniors" },
];

const isStoriesEnabled = true;

const schemeItemClass =
  "rounded-xl px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-muted hover:text-foreground";

export default function SiteHeader({
  links = defaultLinks,
  schemeLinks = defaultSchemeLinks,
}: {
  links?: NavLink[];
  schemeLinks?: NavLink[];
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [schemeOpen, setSchemeOpen] = useState(false);

  return (
    // Sticky header keeps the brand and navigation available while scrolling.
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a className="flex min-w-0 items-center gap-3" href="#top" aria-label="Dromcollogher Broadford CE Scheme home">
          <Image
            src="/dromcollogher-logo-transparent.png"
            alt=""
            width={164}
            height={64}
            priority
            className="h-12 w-auto max-w-[164px] object-contain sm:h-14"
          />
          <span className="hidden border-l border-border pl-3 text-[10px] font-medium uppercase leading-4 tracking-[0.14em] text-muted-foreground min-[400px]:block">
            Community<br />Employment
          </span>
        </a>

        {/* Mobile-only menu toggle; desktop navigation remains visible. */}
        <Button
          variant="ghost"
          size="icon-lg"
          className="md:hidden"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>

        {/* Primary site links and contact action. */}
        <nav
          id="site-nav"
          aria-label="Main navigation"
          className={cn(
            "absolute left-4 right-4 top-[calc(100%+0.5rem)] flex-col gap-1 rounded-2xl border border-border bg-card p-3 shadow-xl md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none",
            menuOpen ? "flex" : "hidden md:flex",
          )}
        >
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-muted hover:text-foreground md:px-0 md:py-2 md:hover:bg-transparent"
            >
              {label}
            </a>
          ))}
          <div>
            <div
              className="relative"
              onMouseEnter={() => setSchemeOpen(true)}
              onMouseLeave={() => setSchemeOpen(false)}
            >
              <button
                type="button"
                onClick={() => setSchemeOpen((open) => !open)}
                aria-expanded={schemeOpen}
                className="flex w-full items-center justify-between gap-1 rounded-xl px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-muted hover:text-foreground md:w-auto md:px-0 md:py-2 md:hover:bg-transparent"
              >
                Scheme
                <ChevronDown
                  className={cn("size-4 transition-transform", schemeOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              {schemeOpen ? (
                <div className="mt-1 flex flex-col gap-1 rounded-2xl border border-border bg-card p-3 shadow-xl md:absolute md:left-0 md:top-[calc(100%+0.75rem)] md:mt-0 md:w-64 md:p-2">
                  {schemeLinks.map(({ label, href }) =>
                    isStoriesEnabled ? (
                      <a
                        key={href}
                        href={href}
                        onClick={() => {
                          setSchemeOpen(false);
                          setMenuOpen(false);
                        }}
                        className={schemeItemClass}
                      >
                        {label}
                      </a>
                    ) : (
                      <span key={href} className={cn(schemeItemClass, "cursor-default")}>
                        {label}
                      </span>
                    ),
                  )}
                </div>
              ) : null}
            </div>
          </div>
          <Button
            nativeButton={false}
            className="mt-1 h-11 rounded-full px-5 md:ml-1 md:mt-0"
            render={<a href="#contact" onClick={() => setMenuOpen(false)} />}
          >
            Contact us <NavArrowIcon />
          </Button>
        </nav>
      </div>
    </header>
  );
}
