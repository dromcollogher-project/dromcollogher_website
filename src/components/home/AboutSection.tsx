import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export type AboutContent = { eyebrow: string; heading: string; headingHighlight: string; lead: string; body: string; linkLabel: string; linkHref: string };

export default function AboutSection({
  eyebrow = "About the scheme",
  heading = "Rooted here.",
  headingHighlight = "Growing together.",
  lead = "{lead}",
  body = "{body}",
  linkLabel = "See the communities we support",
  linkHref = "#groups",
}: Partial<AboutContent> = {}) {
  return (
    // About the scheme and the communities it serves.
    <section id="about" className="scroll-mt-24 bg-background pt-24 sm:pt-32">
      <SectionContainer className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionEyebrow number="01">{eyebrow}</SectionEyebrow>
          <h2 className="max-w-xl font-serif text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
            {heading}<br /><span className="text-primary">{headingHighlight}</span>
          </h2>
        </div>
        <div className="pt-2 text-base leading-8 text-muted-foreground">
          <p className="text-xl leading-8 text-foreground sm:text-2xl sm:leading-9">
            The Dromcollogher, Broadford and Ashford/Raheenagh Community Employment schemes work together as one connected team.
          </p>
          <p className="mt-5">
            Our participants support the places that matter most, from care and meals to tidy towns, sport and local development. Along the way, they build skills, confidence and a pathway to their next opportunity.
          </p>
          <a href={linkHref} className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent-foreground">
            {linkLabel} <NavArrowIcon className="size-4" />
          </a>
        </div>
      </SectionContainer>
    </section>
  );
}
