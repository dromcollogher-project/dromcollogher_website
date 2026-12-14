import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Children, isValidElement, cloneElement } from "react";
import Image from "next/image";
import Link from "next/link";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import { Badge } from "@/components/ui/badge";
import { YouTubeEmbed } from "@/components/shared/YouTubeEmbed";
import { DocumentPreview } from "@/components/shared/DocumentPreview";
import { MDXLinkCard } from "@/components/shared/MDXLinkCard";
import { getAllStorySlugs, getStoryBySlug, cleanExcerpt } from "@/lib/stories";

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-IE", { day: "numeric", month: "long", year: "numeric" });

const toText = (children: ReactNode) =>
  typeof children === "string" ? children : Array.isArray(children) ? children.join("") : "";

const cleanContent = (value: string) =>
  value
    .replace(/\[Image Placeholder\]\([^)]*\)/g, "[Image Placeholder]")
    .replace(/\[This slideshow requires JavaScript\.\]\([^)]*\)/g, "")
    .replace(/\[This slideshow requires JavaScript\.\]/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const extractSoleLink = (node: ReactNode): React.ReactElement | null => {
  if (typeof node === "string") return null;
  if (Array.isArray(node)) {
    if (node.some((c) => typeof c === "string" && c.trim() !== "")) return null;
    const found = node.map(extractSoleLink).filter(Boolean) as React.ReactElement[];
    return found.length === 1 ? found[0] : null;
  }
  if (!isValidElement(node)) return null;
  if (node.type === SmartLink) return node;
  if (typeof node.type === "string") return extractSoleLink((node.props as { children?: ReactNode }).children);
  return null;
};

const soleLinkIn = (children: ReactNode): React.ReactElement | null => {
  const arr = Array.isArray(children) ? children : [children];
  const nodes = arr.filter((c) => !(typeof c === "string" && c.trim() === ""));
  if (nodes.length !== 1) return null;
  return extractSoleLink(nodes[0]);
};

const withInlineLinks = (node: ReactNode): ReactNode => {
  if (Array.isArray(node)) return node.map((c, i) => cloneWithKey(withInlineLinks(c), i));
  if (!isValidElement(node)) return node;
  if (node.type === SmartLink) return cloneElement(node as React.ReactElement<{ inline?: boolean }>, { inline: true });
  const kids = (node.props as { children?: ReactNode }).children;
  if (kids === undefined) return node;
  return cloneElement(node, undefined, withInlineLinks(kids));
};

const cloneWithKey = (node: ReactNode, i: number): ReactNode =>
  isValidElement(node) && node.key == null ? cloneElement(node, { key: `story-link-${i}` }) : node;

const LinkParagraph = ({ children }: { children?: ReactNode }) => {
  if (toText(children).trim() === "[Image Placeholder]") {
    return (
      <span className="block my-8 flex items-center justify-center rounded-xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 py-16 text-sm font-medium text-muted-foreground">
        [Image Placeholder]
      </span>
    );
  }

  const sole = soleLinkIn(children);

  if (sole) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 my-10 not-prose">
        {cloneElement(sole as React.ReactElement<{ inline?: boolean }>, { inline: false })}
      </div>
    );
  }

  return <p>{withInlineLinks(children)}</p>;
};

const isYouTubeUrl = (href: string): boolean =>
  /(?:youtube\.com|youtu\.be)/i.test(href);

const isDocumentUrl = (href: string): boolean =>
  /\.(pdf|doc|docx)(?:$|[?#])/i.test(href);

const SmartLink = ({ href, children, inline }: { href?: string; children?: ReactNode; inline?: boolean }) => {
  if (!href) return <>{children}</>;

  if (isYouTubeUrl(href)) {
    return <YouTubeEmbed url={href} />;
  }

  if (isDocumentUrl(href)) {
    const title = toText(children).trim() || undefined;
    return <DocumentPreview url={href} title={title} />;
  }

  return <MDXLinkCard href={href} inline={inline}>{children}</MDXLinkCard>;
};

const KeyedList = ({
  children,
  ...props
}: {
  children?: ReactNode;
} & React.HTMLAttributes<HTMLUListElement>) => (
  <ul {...props}>{Children.toArray(children)}</ul>
);

const KeyedOrderedList = ({
  children,
  ...props
}: {
  children?: ReactNode;
} & React.HTMLAttributes<HTMLOListElement>) => (
  <ol {...props}>{Children.toArray(children)}</ol>
);

const mdxComponents = {
  p: LinkParagraph,
  ul: KeyedList,
  ol: KeyedOrderedList,
  img: ({ src, alt }: { src?: string; alt?: string }) => (
    <img src={src} alt={alt ?? ""} className="my-8 max-h-[30rem] w-full rounded-xl object-cover shadow-md" />
  ),
  a: SmartLink,
};

export const generateStaticParams = async () => (await getAllStorySlugs()).map((slug) => ({ slug }));

export const generateMetadata = async ({ params }: StoryPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) return { title: "Story not found" };

  return {
    title: story.frontmatter.title,
    description: cleanExcerpt(story.frontmatter.excerpt) || story.frontmatter.title,
    openGraph: {
      type: "article",
      title: story.frontmatter.title,
      description: cleanExcerpt(story.frontmatter.excerpt) || story.frontmatter.title,
      publishedTime: story.frontmatter.date,
      ...(story.frontmatter.coverImage ? { images: [story.frontmatter.coverImage] } : {}),
    },
  };
};

export default async function StoryPage({ params }: StoryPageProps) {
  await draftMode();
  const { slug } = await params;
  const story = await getStoryBySlug(slug);

  if (!story) notFound();

  const { frontmatter, content } = story;

  return (
    <main className="px-4 py-12 md:px-8 md:py-20">
      <div className="mx-auto w-full max-w-4xl lg:max-w-5xl">
        <Link
          href="/#stories"
          className="group inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:text-foreground"
        >
          <NavArrowIcon className="size-4 rotate-180" />
          All stories
        </Link>

        <article className="mt-8">
          <header>
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="bg-secondary text-[10px] font-semibold uppercase tracking-[0.14em] text-secondary-foreground">
                {frontmatter.category}
              </Badge>
            </div>
            <h1 className="mt-6 mb-4 text-3xl font-bold tracking-tight text-balance text-foreground md:text-5xl">
              {frontmatter.title}
            </h1>
          </header>

          {frontmatter.coverImage ? (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl shadow-md">
              <Image
                src={frontmatter.coverImage}
                alt={frontmatter.title}
                fill
                sizes="(max-width: 768px) 100vw, 1024px"
                className="object-cover"
                priority
              />
            </div>
          ) : null}

          <div className="prose prose-lg md:prose-xl prose-neutral mt-10 max-w-none dark:prose-invert prose-headings:text-foreground prose-a:text-primary prose-a:underline-offset-4 hover:prose-a:text-primary/80 prose-img:rounded-xl prose-img:shadow-md">
            <MDXRemote source={cleanContent(content)} components={mdxComponents} />
          </div>
        </article>
      </div>
    </main>
  );
}