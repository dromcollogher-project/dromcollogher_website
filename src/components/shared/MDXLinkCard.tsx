import type { ReactNode } from "react";
import { ExternalLink, File, FileText, Link as LinkIcon } from "lucide-react";
import { NavArrowIcon } from "./NavArrowIcon";
import { cn } from "@/lib/utils";
import { FacebookIcon, XIcon } from "./BrandIcons";

type MDXLinkCardProps = {
  href?: string;
  children?: ReactNode;
  inline?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>;

function getIcon(href: string) {
  const lower = href.toLowerCase();
  if (/(?:facebook\.com|fb\.me|share=facebook)/.test(lower)) return FacebookIcon;
  if (/(?:twitter\.com|x\.com|share=twitter)/.test(lower)) return XIcon;
  if (lower.endsWith(".pdf")) return FileText;
  if (lower.endsWith(".doc") || lower.endsWith(".docx")) return File;
  if (/^https?:\/\//i.test(lower)) return ExternalLink;
  return LinkIcon;
}

const COLOR_PALETTE = [
  "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
];

function pickColor(title: string) {
  let hash = 0;
  for (let i = 0; i < title.length; i++) hash = (hash * 31 + title.charCodeAt(i)) >>> 0;
  return COLOR_PALETTE[hash % COLOR_PALETTE.length];
}

export function MDXLinkCard({ href, children, inline, className, ...props }: MDXLinkCardProps) {
  const Icon = getIcon(href ?? "");
  const title = typeof children === "string" ? children : "";

  if (inline) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-md bg-muted/60 px-2 py-0.5 text-sm font-medium no-underline text-foreground transition-colors hover:bg-muted hover:text-primary",
          className
        )}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group relative flex flex-col gap-2 rounded-xl p-2 pr-8 -m-2 transition-colors hover:bg-muted/30 no-underline",
        className
      )}
      {...props}
    >
      <span className="flex items-center gap-3">
        <span className={cn("size-10 shrink-0 rounded-lg flex items-center justify-center", pickColor(title))}>
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <span className="font-semibold text-foreground text-base leading-tight group-hover:text-primary transition-colors">
          {children}
        </span>
      </span>
      <span className="absolute right-1 bottom-1 text-muted-foreground transition-colors group-hover:text-primary">
        <NavArrowIcon className="size-4" />
      </span>
    </a>
  );
}

export default MDXLinkCard;
