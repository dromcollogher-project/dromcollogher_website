import type { Metadata } from "next";
import Link from "next/link";
import { Download, GraduationCap, Moon } from "lucide-react";
import { NavArrowIcon } from "@/components/shared/NavArrowIcon";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { SectionEyebrow } from "@/components/shared/SectionEyebrow";
import CourseSchedule from "@/components/home/CourseSchedule";
import LcetbSchedule from "@/components/home/LcetbSchedule";

export const metadata: Metadata = {
  title: "Training & Courses",
  description:
    "Browse the latest LCETB and Nightschool.ie courses and training for January, with full schedules, course brochures and application forms to download.",
};

export default function TrainingPage() {
  return (
    <>
      <main className="py-16 sm:py-24">
        <SectionContainer className="max-w-3xl">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <NavArrowIcon className="size-4 rotate-180" />
            Back to Home
          </Link>

          <header className="mt-8 space-y-5">
            <SectionEyebrow number="05">Training &amp; support</SectionEyebrow>
            <h1 className="font-serif text-4xl font-medium leading-[1.05] tracking-[-0.045em] text-foreground sm:text-5xl">
              Latest courses &amp; training
            </h1>
          </header>

          <div className="mt-12 space-y-8">
            {/* ADD NEW COURSE SECTIONS HERE (TOP) */}

            <Card className="p-6 md:p-8 shadow-sm border-l-4 border-primary">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <GraduationCap
                      className="size-6 text-primary"
                      aria-hidden="true"
                    />
                    <h2 className="text-xl font-bold tracking-tight">
                      LCETB Courses &ndash; January 2027
                    </h2>
                    <Badge className="bg-secondary text-secondary-foreground">LCETB Provider</Badge>
                  </div>
                  <p className="text-muted-foreground text-sm max-w-3xl">
                    Fully funded part-time courses for adults at O&apos;Connell
                    Avenue Campus and Community Venues.
                  </p>
                </div>
                <Button
                  nativeButton={false}
                  size="sm"
                  render={
                    <a href="/documents/Classes Jan 27 OCAC.pdf" download>
                      Download LCETB Brochure
                    </a>
                  }
                >
                  <Download aria-hidden="true" />
                </Button>
              </div>

              <LcetbSchedule />

              <p className="mt-6 text-sm text-muted-foreground">
                In order to avail of any of these listed courses you must be
                eligible to study under the Further Education and Training Sector
                in Ireland. Proof of eligibility will be required. If you have
                questions in relation to your eligibility, please check out{" "}
                <a
                  href="https://www.irishimmigration.ie"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-primary hover:text-primary/80"
                >
                  www.irishimmigration.ie
                </a>
              </p>
            </Card>

            {/* OLDER COURSES BELOW */}

            <Card className="p-6 md:p-8 shadow-sm border-l-4 border-primary">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <Moon
                      className="size-6 text-primary"
                      aria-hidden="true"
                    />
                    <h2 className="text-xl font-bold tracking-tight">
                      Night Courses Jan 27 - Night school
                    </h2>
                    <Badge className="bg-secondary text-secondary-foreground">Nightschool.ie</Badge>
                  </div>
                  <p className="text-muted-foreground text-sm max-w-3xl">
                    Please see a brochure of the course Nightschool.ie are
                    offering this January. Also see an Application Form if you
                    wish to register any participant with documents provided.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-4">
                <Button
                  nativeButton={false}
                  size="sm"
                  render={
                    <a
                      href="/documents/Night%20Courses%20Jan%2027%20-%20Nightschool%2001_27.pdf"
                      download="Night_Courses_Brochure.pdf"
                    >
                      Download Course Brochure
                    </a>
                  }
                >
                  <Download aria-hidden="true" />
                </Button>
                <Button
                  nativeButton={false}
                  size="sm"
                  variant="outline"
                  render={
                    <a
                      href="/documents/Night%20Class%20Application%20Form.docx"
                      download="Night_Class_Application_Form.docx"
                    >
                      Download Application Form
                    </a>
                  }
                >
                  <Download aria-hidden="true" />
                </Button>
              </div>

              <CourseSchedule />
            </Card>
          </div>
        </SectionContainer>
      </main>
    </>
  );
}