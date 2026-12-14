"use client";

import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedText } from "@/components/shared/AnimatedText";
import { WeatherWidget } from "@/components/home/WeatherWidget";

export type HeroContent = { badge: string; title: string; titleHighlight: string; subtitle: string; primaryCta: { label: string; href: string }; secondaryCta: { label: string; href: string } };

export default function HeroSection({
  badge = "{badge}",
  title = "Good work",
  titleHighlight = "Stronger communities",
  subtitle = "{subtitle}",
  primaryCta = { label: "Explore opportunities", href: "#contact" },
  secondaryCta = { label: "Get to know us", href: "#about" },
}: Partial<HeroContent> = {}) {
  return (
    // Full-width video hero with the main introduction and calls to action.
    <section id="top" className="relative isolate flex min-h-[calc(100svh-25rem)] w-full flex-col justify-center overflow-hidden bg-slate-950 text-white">
      <video
        className="absolute inset-0 h-full w-full object-cover object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/hero-background.jpg"
        aria-hidden="true"
      >
        <source src="/hero_video.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-0 bg-linear-to-r from-slate-950/85 via-slate-900/35 to-sky-400/25" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(65%_85%_at_82%_38%,rgba(125,211,252,0.28),transparent_70%)]" />
      <div className="absolute inset-0 z-0 bg-linear-to-t from-slate-950/70 via-transparent to-sky-300/10" />

      <div className="relative z-10 mx-auto flex w-full max-w-360 flex-col justify-center px-5 pb-8 pt-24 sm:px-8 lg:px-12 lg:pb-40">
        <div className="max-w-4xl">
          <Badge className="mb-7 gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.15em] text-white shadow-sm backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-200" />
            Community Employment · West Limerick & North Cork
          </Badge>
          <h1 className="max-w-4xl text-balance font-serif text-5xl font-medium leading-[0.98] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[5.8rem]">
            <AnimatedText text={title} />
            <br />
            <span className="text-amber-100">
              <AnimatedText text={titleHighlight} baseDelay={600} />
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
            Meaningful work and practical training, rooted in the places we call home. One scheme supporting Dromcollogher, Broadford and Ashford/Raheenagh.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              nativeButton={false}
              size="lg"
              className="h-12 rounded-full bg-amber-100 px-6 text-slate-950 hover:bg-white"
              render={<a href={primaryCta.href} />}
            >
              {primaryCta.label} <NavArrowIcon />
            </Button>
            <Button
              nativeButton={false}
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-white/40 bg-white/5 px-6 text-white hover:bg-white/15 hover:text-white"
              render={<a href={secondaryCta.href} />}
            >
              {secondaryCta.label} <NavArrowIcon className="rotate-90" />
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex w-full max-w-360 flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/25 px-5 py-5 text-[10px] font-medium uppercase tracking-[0.14em] text-white/70 sm:px-8 sm:text-[11px] lg:px-12">
          <span>Local people, shared purpose</span><span className="hidden h-px w-8 bg-white/40 sm:block" />
          <span>Dromcollogher · Broadford · Ashford</span><span className="hidden h-px w-8 bg-white/40 sm:block" />
          <span>Together since 1996</span>
        </div>
      </div>

      <div className="relative z-20 mx-5 mb-20 max-w-full animate-[fade-up_0.9s_ease-out_0.4s_both] sm:mx-8 lg:absolute lg:right-12 lg:bottom-18 lg:mx-0 lg:mb-0">
        <WeatherWidget />
      </div>
    </section>
  );
}
