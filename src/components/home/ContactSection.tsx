import { ExternalLink, MapPin } from "lucide-react";
import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";

export type ContactContent = { heading: string; headingHighlight: string; intro: string };

export default function ContactSection({
  heading = "Let’s talk about",
  headingHighlight = "your next step.",
  intro = "{intro}",
}: Partial<ContactContent> = {}) {
  return (
    // Contact actions and map for the communities served by the scheme.
    <section id="contact" className="scroll-mt-24 bg-secondary/45 py-24 sm:py-32">
      <SectionContainer className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="flex flex-col justify-center">
          <SectionEyebrow number="05">Get in touch</SectionEyebrow>
          <h2 className="font-serif text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">{heading}<br /><span className="text-primary">{headingHighlight}</span></h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">Thinking about joining the scheme, looking for a placement, or hoping to support the work? We’d be glad to hear from you.</p>
          <Card className="mt-8 flex items-center gap-4 rounded-2xl border border-border/75 bg-card p-4 shadow-none">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"><span className="font-serif text-sm font-semibold">TB</span></span>
            <span><span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Your contact</span><span className="mt-1 block font-serif text-base font-semibold">Ted Bradley · Scheme supervisor</span></span>
          </Card>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button nativeButton={false} className="h-11 rounded-full px-5" render={<a href="tel:+353874308072" />}>Call 087 430 8072 <NavArrowIcon /></Button>
            <Button nativeButton={false} variant="outline" className="h-11 rounded-full px-5" render={<a href="mailto:tedbradley@drombroadces.com" />}>Send an email <NavArrowIcon /></Button>
          </div>
        </div>

        <Card className="overflow-hidden rounded-3xl border border-border/75 bg-card p-3 shadow-lg shadow-primary/5 sm:p-4">
          <div className="flex items-center gap-3 px-2 pb-4 pt-1">
            <span className="grid size-10 place-items-center rounded-full bg-accent/50 text-accent-foreground"><MapPin className="size-4" aria-hidden="true" /></span>
            <span><strong className="block font-serif text-base">Close to home</strong><span className="block text-xs text-muted-foreground">Serving West Limerick & North Cork</span></span>
          </div>
          <iframe
            className="h-70 w-full rounded-2xl border-0 saturate-[0.75] sm:h-85"
            title="Map of Dromcollogher, Broadford and surrounding communities"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-9.25%2C52.25%2C-8.65%2C52.55&amp;layer=mapnik&amp;marker=52.37%2C-8.98"
            loading="lazy"
          />
          <a className="flex items-center justify-between px-2 pb-1 pt-4 text-sm font-semibold text-primary hover:text-accent-foreground" href="https://www.openstreetmap.org/?mlat=52.37&mlon=-8.98#map=11/52.37/-8.98" target="_blank" rel="noreferrer">
            View map <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </Card>
      </SectionContainer>
    </section>
  );
}
