import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/SectionContainer";
import type { HomeBlock } from "@/lib/stories";

const sectionId = (heading: string, index: number) =>
  heading
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || `section-${index + 1}`;

const toneClass = (tone: HomeBlock["tone"], legacy: string) =>
  tone === "soft" ? "section-tone-soft" : tone === "accent" ? "section-tone-accent" : legacy;

const bodyTextClass = (tone: HomeBlock["tone"]) =>
  tone === "accent" ? "opacity-90" : "text-muted-foreground";

export default function HomeBlocks({ blocks }: { blocks: HomeBlock[] }) {
  if (blocks.length === 0) return null;
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "richText") {
          return (
            <section key={index} id={sectionId(block.heading, index)} className={`${toneClass(block.tone, "bg-background")} py-16 sm:py-20`}>
              <SectionContainer className="max-w-3xl">
                {block.heading ? (
                  <h2 className="font-serif text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
                    {block.heading}
                  </h2>
                ) : null}
                {block.body
                  .split(/\n{2,}/)
                  .map((paragraph, i) => (
                    <p key={i} className={`mt-5 whitespace-pre-line leading-8 ${bodyTextClass(block.tone)}`}>
                      {paragraph}
                    </p>
                  ))}
              </SectionContainer>
            </section>
          );
        }
        if (block.type === "imageText") {
          return (
            <section key={index} id={sectionId(block.heading, index)} className={`${toneClass(block.tone, "bg-background")} py-16 sm:py-20`}>
              <SectionContainer
                className={`grid items-center gap-10 lg:grid-cols-2 ${block.reversed ? "lg:[&>*:first-child]:order-2" : ""}`}
              >
                {block.image ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image src={block.image} alt={block.imageAlt || block.heading} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                  </div>
                ) : (
                  <div />
                )}
                <div>
                  {block.heading ? (
                    <h2 className="font-serif text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
                      {block.heading}
                    </h2>
                  ) : null}
                  <p className={`mt-5 whitespace-pre-line leading-8 ${bodyTextClass(block.tone)}`}>{block.body}</p>
                </div>
              </SectionContainer>
            </section>
          );
        }
        if (block.type === "cardGrid") {
          return (
            <section key={index} id={sectionId(block.heading, index)} className={`${toneClass(block.tone, "bg-secondary/45")} py-16 sm:py-20`}>
              <SectionContainer>
                {block.heading ? (
                  <h2 className="mb-10 font-serif text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
                    {block.heading}
                  </h2>
                ) : null}
                <div className="grid gap-4 md:grid-cols-3">
                  {block.cards.map((card) => (
                    <Card key={card.title} className="p-6 shadow-none">
                      <h3 className="font-serif text-xl font-semibold">{card.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{card.description}</p>
                      {card.href ? (
                        <Link href={card.href} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                          Learn more
                        </Link>
                      ) : null}
                    </Card>
                  ))}
                </div>
              </SectionContainer>
            </section>
          );
        }
        return (
          <section key={index} id={sectionId(block.heading, index)} className={`${toneClass(block.tone, "bg-primary text-primary-foreground")} py-16 sm:py-20`}>
            <SectionContainer className="max-w-3xl text-center">
              {block.heading ? (
                <h2 className="font-serif text-3xl font-medium tracking-[-0.045em] sm:text-4xl">{block.heading}</h2>
              ) : null}
              {block.body ? <p className="mt-4 whitespace-pre-line leading-8 opacity-90">{block.body}</p> : null}
              {block.buttonLabel && block.buttonHref ? (
                <Button nativeButton={false} className="mt-7" render={<a href={block.buttonHref} />}>
                  {block.buttonLabel}
                </Button>
              ) : null}
            </SectionContainer>
          </section>
        );
      })}
    </>
  );
}
