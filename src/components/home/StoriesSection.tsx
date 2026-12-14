import type { StoryMeta } from "@/types";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { StoryCard } from "@/components/home/StoryCard";

const CLICKABLE_STORY_SLUGS = new Set([
  "ce-scheme-dromcollogher-broadford-ce-scheme",
  "day-care-centre",
]);

type StoriesSectionProps = {
  heading: string;
  description: string;
  stories: StoryMeta[];
};

export default function StoriesSection({ heading, description, stories }: StoriesSectionProps) {
  return (
    <section id="stories" className="bg-background pb-24 pt-16 sm:pb-32">
      <SectionContainer>
        <div className="flex flex-col justify-between gap-2 border-t border-border pt-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">Stories & updates</p>
            <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">{heading}</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story, index) => (
            <StoryCard
              key={story.slug}
              story={story}
              priority={index === 0}
              isClickable={CLICKABLE_STORY_SLUGS.has(story.slug)}
            />
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
