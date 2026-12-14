import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import { Button } from "@/components/ui/button";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { roles as fallbackRoles } from "@/data/roles";
import type { Role } from "@/types";

export default function RolesSection({ roles = fallbackRoles }: { roles?: Role[] }) {
  return (
    // Example placements and an invitation to ask about opportunities.
    <section id="roles" className="scroll-mt-24 bg-primary py-24 text-primary-foreground sm:py-32">
      <SectionContainer className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div>
          <SectionEyebrow number="03">Find your path</SectionEyebrow>
          <h2 className="font-serif text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-primary-foreground sm:text-5xl lg:text-6xl">
            Bring what you do best.<br /><span className="text-amber-100">Learn the rest.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-primary-foreground/75">
            Placements are practical, varied and shaped around the needs of our communities. There are many ways to contribute and grow.
          </p>
          <Button
            nativeButton={false}
            variant="outline"
            className="mt-7 h-11 rounded-full border-primary-foreground/30 bg-transparent px-5 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            render={<a href="#contact" />}
          >
            Talk to Ted about a role <NavArrowIcon />
          </Button>
        </div>
        <div className="border-t border-primary-foreground/20">
          {roles.map((role, index) => {
            const Icon = role.icon;
            return (
              <div key={role.category} className="grid min-h-28 grid-cols-[42px_1fr_20px] items-center gap-4 border-b border-primary-foreground/20 py-5 sm:grid-cols-[54px_1fr_24px]">
                <span className="font-mono text-sm text-amber-100">0{index + 1}</span>
                <span>
                  <span className="mb-1.5 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-foreground/60"><Icon className="size-3.5" aria-hidden="true" />{role.category}</span>
                  <strong className="block font-serif text-lg font-medium leading-snug text-primary-foreground sm:text-xl">{role.title}</strong>
                </span>
                <NavArrowIcon className="size-4" />
              </div>
            );
          })}
          <p className="mt-5 text-xs leading-6 text-primary-foreground/65">Looking for something different? Get in touch and tell us what you’re looking for.</p>
        </div>
      </SectionContainer>
    </section>
  );
}
