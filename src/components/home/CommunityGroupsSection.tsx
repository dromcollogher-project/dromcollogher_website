import { Card } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { communityGroups as fallbackCommunityGroups } from "@/data/community-groups";
import type { CommunityGroup } from "@/types";

export default function CommunityGroupsSection({ groups = fallbackCommunityGroups }: { groups?: CommunityGroup[] }) {
  return (
    // Local organisations and community groups supported by the scheme.
    <section id="groups" className="scroll-mt-24 bg-secondary/45 py-24 sm:py-32">
      <SectionContainer>
        <div className="mb-12 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <SectionEyebrow number="02">Our local footprint</SectionEyebrow>
            <h2 className="font-serif text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
              Small places.<br /><span className="text-primary">Big hearted work.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted-foreground">
            From day-to-day care to the places where neighbours meet, our participants help local communities thrive.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {groups.map((group) => {
            const Icon = group.icon;
            return (
              <Card key={group.number} className={`group relative flex min-h-82.5 flex-col overflow-hidden rounded-3xl border-0 p-6 sm:p-7 ${group.tone}`}>
                <div className="mb-9 flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-full border border-primary/15 bg-background/55 text-primary">
                    <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground/75">{group.number}</span>
                </div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{group.label}</p>
                <h3 className="mb-6 max-w-56 font-serif text-2xl font-medium leading-tight tracking-tight text-foreground">{group.title}</h3>
                <ul className="mt-auto space-y-2 border-t border-primary/15 pt-4 text-xs leading-5 text-foreground/75">
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <span className="pointer-events-none absolute -bottom-10 -right-5 font-serif text-[11rem] leading-none text-primary/[0.035] transition-transform duration-500 group-hover:-translate-y-2">{group.number.slice(-1)}</span>
              </Card>
            );
          })}
        </div>
      </SectionContainer>
    </section>
  );
}
