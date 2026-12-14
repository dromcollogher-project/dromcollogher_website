import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import { NavArrowIcon } from "@/components/shared/NavArrowIcon";

export const metadata: Metadata = {
  title: "Day Care Centre Gallery",
  description: "Photographs of the Dromcollogher Day Care Centre and its community.",
};

const BLOB_BASE = "https://zqyrlsatl4kegdxz.public.blob.vercel-storage.com/images/stories/DayCare";

const images = [
  { src: `${BLOB_BASE}/day-care-centre.jpg`, alt: "The Day Care Centre building" },
  { src: `${BLOB_BASE}/daycare%20staff%202016.jpg`, alt: "Day Care staff in 2016" },
  { src: `${BLOB_BASE}/DAY%20CARE%201997%20PIC%202.JPG`, alt: "The Day Care Centre in 1997" },
  { src: `${BLOB_BASE}/2009_0422Rachel090277.JPG`, alt: "A visitor at the Day Care Centre in 2009" },
];

export default function DayCareGalleryPage() {
  return (
    <main className="px-4 py-12 md:px-8 md:py-20">
      <SectionContainer className="max-w-4xl lg:max-w-5xl">
        <Link
          href="/stories/day-care-centre"
          className="group inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-border hover:text-foreground"
        >
          <NavArrowIcon className="size-4 rotate-180" />
          Back to Day Care Centre
        </Link>

        <div className="mt-10">
          <SectionEyebrow number="06">Day Care Centre</SectionEyebrow>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-balance text-foreground md:text-5xl">
            Day Care Centre gallery
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {images.map((image) => (
            <figure key={image.src} className="group">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-md">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 50vw"
                  className="object-cover transition-transform duration-300 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">{image.alt}</figcaption>
            </figure>
          ))}
        </div>
      </SectionContainer>
    </main>
  );
}
