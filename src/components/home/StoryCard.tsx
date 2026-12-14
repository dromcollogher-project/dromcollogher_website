import Image from "next/image";
import Link from "next/link";
import { FileText, GraduationCap, HeartHandshake, Sparkles, Users } from "lucide-react";
import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { StoryMeta } from "@/types";

const categoryIcons: Record<string, LucideIcon> = {
  Policy: FileText,
  Community: Users,
  Training: GraduationCap,
  Care: HeartHandshake,
};

type StoryCardProps = {
  story: StoryMeta;
  priority?: boolean;
  isClickable?: boolean;
};

export function StoryCard({ story, priority = false, isClickable = true }: StoryCardProps) {
  const Icon = categoryIcons[story.category] ?? Sparkles;

  const content = (
    <>
      {story.coverImage ? (
        <Image
          src={story.coverImage}
          alt={story.title}
          width={600}
          height={340}
          priority={priority}
          className="mb-5 aspect-video w-full rounded-xl object-cover object-position-top"
        />
      ) : (
        <div className="mb-5 flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border border-border/50 bg-muted">
          <Icon className="size-7 text-muted-foreground" strokeWidth={1.6} aria-hidden="true" />
          <span className="text-sm font-medium text-muted-foreground">Image coming soon</span>
        </div>
      )}

      <div className="flex items-center justify-between">
        <Badge className="w-fit bg-secondary text-[10px] font-semibold uppercase tracking-[0.14em] text-secondary-foreground">
          {story.category}
        </Badge>
        <Icon className="size-4 text-muted-foreground/60" strokeWidth={1.7} aria-hidden="true" />
      </div>

      <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground">{story.title}</h3>

      {isClickable ? (
        <div className="mt-auto flex items-center justify-between pt-6 text-sm font-medium text-primary">
          <span>Read more</span>
          <NavArrowIcon className="size-4" />
        </div>
      ) : null}
    </>
  );

  if (isClickable) {
    return (
      <Link
        href={`/stories/${story.slug}`}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-border hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {content}
      </Link>
    );
  }

  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card p-6">
      {content}
    </article>
  );
}