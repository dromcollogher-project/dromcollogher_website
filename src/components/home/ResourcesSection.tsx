import { Download } from "lucide-react";
import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import { Card } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { resourceGroups as fallbackResourceGroups } from "@/data/resources";
import type { ResourceGroup } from "@/types";

export default function ResourcesSection({ groups = fallbackResourceGroups }: { groups?: ResourceGroup[] }) {
  return (
    // Participant documents and support contacts.
    <section id="resources" className="scroll-mt-24 bg-background py-24 sm:py-32">
      <SectionContainer>
        <div className="mb-12 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div>
            <SectionEyebrow number="04">Participant resources</SectionEyebrow>
            <h2 className="font-serif text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">A helpful place<br />to <span className="text-primary">start.</span></h2>
          </div>
          <p className="max-w-md text-base leading-7 text-muted-foreground">Useful documents and contacts for getting started, staying organised and building new skills.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {groups.map((group) => {
            const Icon = group.icon;
            return (
              <Card key={group.title} className="flex min-h-67.5 flex-col rounded-3xl border border-border/75 bg-card p-6 shadow-none sm:p-7">
                <span className="mb-6 grid size-11 place-items-center rounded-full bg-secondary text-primary"><Icon className="size-5" strokeWidth={1.7} aria-hidden="true" /></span>
                <h3 className="font-serif text-xl font-semibold tracking-tight text-card-foreground">{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{group.description}</p>
                <div className="mt-auto pt-6">
                  {group.links.map((link) => (
                    <a key={link.label} href={link.href} download={link.download || undefined} className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent-foreground">
                      {link.label}{link.download ? <Download className="size-4" aria-hidden="true" /> : <NavArrowIcon className="size-4" />}
                    </a>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
        <p className="mt-5 text-xs text-muted-foreground">Need a timesheet, contract or another form? <a className="font-semibold text-primary underline-offset-4 hover:underline" href="mailto:tedbradley@drombroadces.com">Ask Ted by email.</a></p>
      </SectionContainer>
    </section>
  );
}
