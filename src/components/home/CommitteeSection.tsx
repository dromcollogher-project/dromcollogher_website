import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { committee as fallbackCommittee } from "@/data/committee";
import type { CommitteeMember } from "@/types";

export default function CommitteeSection({ members = fallbackCommittee }: { members?: CommitteeMember[] }) {
  return (
    // Committee and scheme supervisor profiles.
    <section id="committee" className="bg-background pt-20">
      <SectionContainer>
        <Separator className="mb-7 bg-border" />
        <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-foreground">Guided by our community</h2>
          <p className="text-sm text-muted-foreground">Meet the people helping steer the scheme.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((member, index) => (
            <Card key={member.name} className="flex items-center gap-4 rounded-2xl border border-border/70 bg-card p-4 shadow-none transition-shadow hover:shadow-md">
              <span className={`grid size-12 shrink-0 place-items-center rounded-full font-serif text-sm font-semibold ${index === 1 ? "bg-accent/50 text-accent-foreground" : "bg-secondary text-primary"}`}>
                {member.initials}
              </span>
              <span>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{member.role}</span>
                <span className="mt-1 block font-serif text-base font-semibold text-foreground">{member.name}</span>
              </span>
            </Card>
          ))}
        </div>
      </SectionContainer>
    </section>
  );
}
