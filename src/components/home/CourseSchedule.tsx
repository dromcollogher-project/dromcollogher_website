import { Fragment } from "react";
import { ChevronDown } from "lucide-react";
import type { Course } from "@/types";

type CourseDay = {
  day: string;
  courses: Course[];
};

const courseSchedule: CourseDay[] = [
  {
    day: "Tuesday",
    courses: [
      { name: "Computers for Beginners", location: "Mallow Campus", time: "18:30", weeks: "10", price: "€110.00", start: "9 Feb 2027" },
      { name: "Spanish Step 1", location: "Mallow Campus", time: "18:30", weeks: "8", price: "€95.00", start: "9 Feb 2027" },
      { name: "Spanish Step 2", location: "Mallow Campus", time: "20:15", weeks: "8", price: "€95.00", start: "9 Feb 2027" },
      { name: "Tai Chi Next Steps", location: "Mallow Campus", time: "19:30", weeks: "10", price: "€65.00", start: "9 Feb 2027" },
      { name: "Tai Chi Step 1", location: "Mallow Campus", time: "18:30", weeks: "10", price: "€65.00", start: "9 Feb 2027" },
      { name: "Marketing for Small Business", location: "Mallow Campus", time: "18:30", weeks: "10", price: "€140.00", start: "9 Feb 2027" },
    ],
  },
  {
    day: "Monday",
    courses: [
      { name: "Care Support: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "8 Feb 2027" },
      { name: "Digital Marketing: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "8 Feb 2027" },
      { name: "Reception Skills: QQI Level 5", location: "Remote", time: "18:30", weeks: "12", price: "€200.00", start: "8 Feb 2027" },
      { name: "Payroll [Thesaurus for Windows]: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "8 Feb 2027" },
      { name: "SNA: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "8 Feb 2027" },
    ],
  },
  {
    day: "Tuesday",
    courses: [
      { name: "The Bookkeeper: QQI Level 6 (Tues & Wed)", location: "Remote", time: "18:30", weeks: "12", price: "€450.00", start: "9 Feb 2027" },
      { name: "Bookkeeping [Sage for Windows]", location: "Remote", time: "18:30", weeks: "12", price: "€200.00", start: "9 Feb 2027" },
      { name: "Bookkeeping Advanced L6", location: "Remote", time: "18:30", weeks: "12", price: "€260.00", start: "9 Feb 2027" },
      { name: "Palliative Care: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "9 Feb 2027" },
      { name: "Psychology: QQI Level 5", location: "Remote", time: "18:30", weeks: "12", price: "€200.00", start: "9 Feb 2027" },
      { name: "Safety & Health at Work: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "9 Feb 2027" },
      { name: "SNA Advanced: QQI Level 6", location: "Remote", time: "18:30", weeks: "12", price: "€260.00", start: "9 Feb 2027" },
      { name: "SNA: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "9 Feb 2027" },
      { name: "The Bookkeeper: QQI Level 5 (Mon & Tues)", location: "Remote", time: "18:30", weeks: "12", price: "€310.00", start: "9 Feb 2027" },
      { name: "Maths Qualification: QQI Level 5", location: "Remote", time: "18:30", weeks: "", price: "€280.00", start: "2 Feb 2027" },
    ],
  },
  {
    day: "Wednesday",
    courses: [
      { name: "ATI 1 (Law & Bus MGMT)", location: "Remote", time: "18:30", weeks: "", price: "", start: "2 Feb 2027" },
      { name: "HR Management: QQI Level 6", location: "Remote", time: "18:30", weeks: "12", price: "€260.00", start: "10 Feb 2027" },
      { name: "Business Administration Advanced: QQI Level 6", location: "Remote", time: "18:30", weeks: "12", price: "€260.00", start: "10 Feb 2027" },
      { name: "Business Administration: QQI Level 5", location: "Remote", time: "18:30", weeks: "12", price: "€200.00", start: "10 Feb 2027" },
      { name: "Care Skills: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "10 Feb 2027" },
      { name: "Nutrition: QQI Level 5", location: "Remote", time: "18:30", weeks: "12", price: "€200.00", start: "10 Feb 2027" },
      { name: "SNA Advanced: QQI Level 6", location: "Remote", time: "18:30", weeks: "12", price: "€260.00", start: "10 Feb 2027" },
      { name: "Intellectual Disability: QQI Level 5", location: "Remote", time: "18:30", weeks: "12", price: "€200.00", start: "10 Feb 2027" },
      { name: "SNA: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "10 Feb 2027" },
      { name: "Payroll Advanced [Thesaurus for Windows]: QQI Level 6", location: "Remote", time: "18:30", weeks: "12", price: "€260.00", start: "10 Feb 2027" },
      { name: "Supervisory Management: QQI Level 6", location: "Remote", time: "18:30", weeks: "12", price: "€260.00", start: "10 Feb 2027" },
      { name: "Maths Qualification: QQI Level 5", location: "Remote", time: "18:30", weeks: "", price: "€280.00", start: "10 Feb 2027" },
    ],
  },
  {
    day: "Thursday",
    courses: [
      { name: "ATI 1 (Accounting & Tax)", location: "Remote", time: "18:30", weeks: "", price: "", start: "2 Feb 2027" },
      { name: "Care of the Older Person: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "11 Feb 2027" },
      { name: "SNA: QQI Level 5", location: "Remote", time: "18:30", weeks: "10", price: "€200.00", start: "11 Feb 2027" },
      { name: "SNA Advanced: QQI Level 6", location: "Remote", time: "18:30", weeks: "12", price: "€260.00", start: "11 Feb 2027" },
      { name: "Work Experience & Communications", location: "Remote", time: "18:30", weeks: "12", price: "€200.00", start: "11 Feb 2027" },
      { name: "Maths Qualification: QQI Level 5", location: "Remote", time: "18:30", weeks: "", price: "€280.00", start: "4 Feb 2027" },
    ],
  },
];

const columns = ["Course", "Location", "Time", "Weeks", "Price", "Starts"];

export default function CourseSchedule() {
  const courseCount = courseSchedule.reduce(
    (total, group) => total + group.courses.length,
    0,
  );

  return (
    <details className="group mt-6">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg bg-muted/50 p-4 text-sm font-medium text-foreground transition-colors hover:bg-muted">
        <span>View Course Schedule ({courseCount} Courses)</span>
        <ChevronDown
          className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="mt-4">
        {/* Desktop / tablet table */}
        <div className="hidden overflow-hidden rounded-2xl border border-border/75 md:table">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-muted-foreground">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column}
                    scope="col"
                    className="px-4 py-3 font-medium"
                  >
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {courseSchedule.map((group) => (
                <Fragment key={group.day}>
                  <tr>
                    <th
                      colSpan={7}
                      scope="colgroup"
                      className="bg-primary/10 px-4 py-2.5 text-left font-bold text-primary"
                    >
                      {group.day}
                    </th>
                  </tr>
                  {group.courses.map((course, index) => (
                    <tr
                      key={`${group.day}-${course.name}-${index}`}
                      className="border-b border-border/50 even:bg-muted/40"
                    >
                      <td className="px-4 py-3 font-medium text-foreground">{course.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.location}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.time}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.weeks || "—"}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.price || "—"}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{course.start}</td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked cards */}
        <div className="flex flex-col gap-6 md:hidden">
          {courseSchedule.map((group, groupIndex) => (
            <section
              key={`${group.day}-${groupIndex}`}
              className="overflow-hidden rounded-2xl border border-border/75"
            >
              <h3 className="bg-primary/10 px-4 py-3 font-bold text-primary">{group.day}</h3>
              <ul className="divide-y divide-border/50">
                {group.courses.map((course, index) => (
                  <li
                    key={`${group.day}-${course.name}-${index}`}
                    className="flex flex-col gap-2 px-4 py-4 even:bg-muted/40"
                  >
                    <span className="font-medium text-foreground">{course.name}</span>
                    <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <div className="flex gap-1">
                        <dt className="font-medium text-foreground/70">Location:</dt>
                        <dd>{course.location}</dd>
                      </div>
                      <div className="flex gap-1">
                        <dt className="font-medium text-foreground/70">Time:</dt>
                        <dd>{course.time}</dd>
                      </div>
                      <div className="flex gap-1">
                        <dt className="font-medium text-foreground/70">Weeks:</dt>
                        <dd>{course.weeks || "—"}</dd>
                      </div>
                      <div className="flex gap-1">
                        <dt className="font-medium text-foreground/70">Price:</dt>
                        <dd>{course.price || "—"}</dd>
                      </div>
                      <div className="flex gap-1">
                        <dt className="font-medium text-foreground/70">Starts:</dt>
                        <dd>{course.start}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </details>
  );
}