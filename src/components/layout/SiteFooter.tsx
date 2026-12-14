import Image from "next/image";
import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import type { NavLink } from "@/lib/stories";

export default function SiteFooter({ footerLinks = [] }: { footerLinks?: NavLink[] }) {
  return (
    // Footer brand, mission line, and back-to-top link.
    <footer className="bg-foreground py-8 text-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 text-xs sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <div className="flex items-center gap-3">
          <Image src="/nc_logo.jpg" alt="" width={48} height={48} className="h-10 w-auto rounded-3xl object-contain" />
          <span className="text-background/60 ml-4">Dromcollogher Broadford Community Employment Scheme</span>
        </div>
        <span className="text-background/60 mr-4">Supporting community, upskilling people.</span>
        <a href="#top" className="group inline-flex items-center gap-2 font-semibold text-background hover:text-accent">
          Back to top <NavArrowIcon className="size-3.5" />
        </a>
        {footerLinks.length > 0 ? (
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2 md:w-full">
            {footerLinks.map(({ label, href }) => (
              <a key={`${label}-${href}`} href={href} className="font-semibold text-background/80 transition-colors hover:text-accent">
                {label}
              </a>
            ))}
          </nav>
        ) : null}
        <small className="border-t border-background/15 pt-4 text-background/50 md:w-full">© 2026 Dromcollogher Broadford CE Scheme</small>
      </div>
    </footer>
  );
}
