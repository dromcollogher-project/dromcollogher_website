import { FileText, Download } from "lucide-react";

type DocumentPreviewProps = {
  url: string;
  title?: string;
};

const getFilename = (url: string): string => {
  try {
    const pathname = new URL(url).pathname;
    const name = pathname.split("/").pop();
    return name ? decodeURIComponent(name) : "Document";
  } catch {
    return "Document";
  }
};

export function DocumentPreview({ url, title }: DocumentPreviewProps) {
  const isPdf = url.toLowerCase().endsWith(".pdf");
  const filename = title ?? getFilename(url);

  if (isPdf) {
    return (
      <span className="block my-8 w-full overflow-hidden rounded-xl border">
        <iframe src={url} title={filename} className="h-[600px] w-full" />
      </span>
    );
  }

  return (
    <span className="block my-8 flex items-center gap-4 rounded-xl border border-border/60 bg-card p-5">
      <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
        <FileText className="size-5" strokeWidth={1.7} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-foreground">{filename}</span>
        <span className="block text-xs text-muted-foreground">Document</span>
      </span>
      <a
        href={url}
        download
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
      >
        <Download className="size-3.5" aria-hidden="true" />
        Download
      </a>
    </span>
  );
}