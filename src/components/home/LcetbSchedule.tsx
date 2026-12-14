import { Fragment } from "react";
import { ChevronDown } from "lucide-react";

type LcetbCourse = {
  name: string;
  location: string;
  start: string;
  time: string;
  code: string;
};

type LcetbGroup = {
  category: string;
  courses: LcetbCourse[];
};

const lcetbSchedule: LcetbGroup[] = [
  {
    category: "Food, Beverage and Culinary",
    courses: [
      { name: "Short Order Cooking Level 4", location: "O'Connell Avenue", start: "26/01/2027", time: "Tuesday 9.15-1.15pm", code: "541910" },
      { name: "Culinary Operations Level 4", location: "O'Connell Avenue", start: "01/03/2027", time: "Monday 9.15-12.15pm / Friday 11.15-2.15pm", code: "533013" },
    ],
  },
  {
    category: "Sport & Recreation Studies",
    courses: [
      { name: "Sport & Recreation Level 5", location: "O'Connell Avenue", start: "25/01/2027", time: "Monday 9.30-12.30pm", code: "543514" },
      { name: "Nutrition Level 5", location: "O'Connell Avenue", start: "19/01/2027", time: "Tuesday 12.30-3.00pm", code: "541843" },
      { name: "Exercise & Fitness Level 5", location: "O'Connell Avenue", start: "28/01/2027", time: "Thursday 1.15-4.15pm", code: "543502" },
    ],
  },
  {
    category: "General Learning",
    courses: [
      { name: "Business English Level 4", location: "O'Connell Avenue", start: "19/01/2027", time: "Tuesday 10.00-1.00pm", code: "533230" },
      { name: "Communications Level 5", location: "O'Connell Avenue", start: "12/01/2027", time: "Tuesday 9.15-12.15pm", code: "533241" },
    ],
  },
  {
    category: "Administration & Technology",
    courses: [
      { name: "Customer Service Level 4", location: "O'Connell Avenue", start: "25/01/2027", time: "Monday 9.15-11.45am", code: "533376" },
      { name: "IT Skills Level 4", location: "O'Connell Avenue", start: "26/01/2027", time: "Monday 1.15-4.15pm", code: "541886" },
      { name: "Word Processing Level 4", location: "Our Lady of Lourdes", start: "19/01/2027", time: "Tuesday 9.15-12.15pm", code: "541872" },
      { name: "General Office Skills Level 4", location: "O'Connell Avenue", start: "27/01/2027", time: "Wednesday 9.15-12.15pm", code: "533375" },
      { name: "Business Administration Skills Level 5", location: "O'Connell Avenue", start: "18/01/2027", time: "Monday 9.15-12.45pm", code: "533268" },
      { name: "Reception and Frontline Office Level 5", location: "O'Connell Avenue", start: "18/01/2027", time: "Monday 1.15-4.30pm", code: "533242" },
      { name: "Payroll Manual & Computerised Level 5", location: "O'Connell Avenue", start: "02/02/2027", time: "Tuesday 9.15-2.15pm", code: "541730" },
      { name: "Audio Transcription Level 5", location: "O'Connell Avenue", start: "19/01/2027", time: "Tuesday 1.00-4.00pm", code: "533372" },
      { name: "Accounting Manual & Computerised Level 5", location: "O'Connell Avenue", start: "19/01/2027", time: "Tuesday 1.15-4.15pm", code: "541727" },
      { name: "Employment Law Level 5", location: "O'Connell Avenue", start: "20/01/2027", time: "Wednesday 9.15-12.15pm", code: "541892" },
      { name: "Safety and Health at Work Level 5", location: "O'Connell Avenue", start: "20/01/2027", time: "Wednesday 1.15-4.15pm", code: "533377" },
      { name: "Front Office Skills Level 6", location: "O'Connell Avenue", start: "20/01/2027", time: "Wednesday 5.30-8.30pm", code: "533373" },
      { name: "Supervisory Skills Level 6", location: "O'Connell Avenue", start: "27/01/2027", time: "Wednesday 9.15-12.15pm", code: "541899" },
    ],
  },
  {
    category: "Healthcare",
    courses: [
      { name: "Healthcare with English Level 4", location: "O'Connell Avenue", start: "21/01/2027", time: "Thursday 9.15-12.15pm", code: "533017" },
      { name: "Care of the Older Person Level 5", location: "St. Mary's Adult Ed Centre", start: "19/01/2027", time: "Tuesday 9.30-12.30pm", code: "533019" },
      { name: "Medical Terminology Level 5", location: "O'Connell Avenue", start: "02/02/2027", time: "Tuesday 1.15-4.15pm", code: "533229" },
      { name: "Safety and Health at Work Level 5", location: "O'Connell Avenue", start: "20/01/2027", time: "Wednesday 1.15-4.15pm", code: "533377" },
      { name: "Infection Prevention & Control Level 5", location: "O'Connell Avenue", start: "20/01/2027", time: "Wednesday 2.00-5.00pm", code: "533046" },
      { name: "Care Skills Level 5", location: "O'Connell Avenue", start: "27/01/2027", time: "Wednesday 6.00-9.00pm", code: "533018" },
      { name: "Care Support Level 5", location: "O'Connell Avenue", start: "21/01/2027", time: "Thursday 1.15-4.15pm", code: "533048" },
      { name: "Care of the Older Person Level 5", location: "O'Connell Avenue", start: "29/01/2027", time: "Friday 9.15-12.15pm", code: "533227" },
      { name: "Intellectual Disability Studies Level 5", location: "Our Lady of Lourdes", start: "05/02/2027", time: "Friday 9.15-12.15pm", code: "541721" },
    ],
  },
  {
    category: "Childcare",
    courses: [
      { name: "Children's Rights & Legislation", location: "O'Connell Avenue", start: "25/01/2027", time: "Monday 10.15-12.15pm", code: "541822" },
      { name: "Professional Practice Placement", location: "O'Connell Avenue", start: "25/01/2027", time: "Monday 9:15-10:15am", code: "541835" },
      { name: "Holistic Care of Children 0-6 years", location: "O'Connell Avenue", start: "27/01/2027", time: "Wednesday 9.15-11.15am", code: "541838" },
      { name: "After School Support Skills Level 5", location: "O'Connell Avenue", start: "28/01/2027", time: "Thursday 10.00-1.00pm", code: "533239" },
    ],
  },
  {
    category: "Youthwork, Family & Social Care",
    courses: [
      { name: "Community Addiction Studies Level 5", location: "UL Access Centre", start: "10/02/2027", time: "Wednesday 9.30-12.30pm", code: "541904" },
      { name: "Understanding Community Development Level 5", location: "O'Connell Avenue", start: "27/01/2027", time: "Wednesday 1.15-4.15pm", code: "541907" },
      { name: "Psychology of People Level 5", location: "O'Connell Avenue", start: "27/01/2027", time: "Wednesday 1.15-4.15pm", code: "541901" },
      { name: "Supervisory Skills Level 6", location: "O'Connell Avenue", start: "27/01/2027", time: "Wednesday 9.15-12.15pm", code: "541899" },
    ],
  },
  {
    category: "Security & Guarding",
    courses: [
      { name: "Door Security/Guarding Skills Level 4", location: "O'Connell Avenue", start: "02/02/2027", time: "Monday & Tuesday 9.15-12.15pm", code: "533014/533015" },
    ],
  },
];

const columns = ["Course", "Location", "Start Date", "Time/Details", "Code"];

export default function LcetbSchedule() {
  const courseCount = lcetbSchedule.reduce(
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
              {lcetbSchedule.map((group) => (
                <Fragment key={group.category}>
                  <tr className="bg-primary/10 text-primary font-bold">
                    <td colSpan={5} className="px-4 py-2.5">
                      {group.category}
                    </td>
                  </tr>
                  {group.courses.map((course, index) => (
                    <tr
                      key={`${group.category}-${course.name}-${index}`}
                      className="border-b border-border/50 even:bg-muted/40"
                    >
                      <td className="px-4 py-3 font-medium text-foreground">{course.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.location}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{course.start}</td>
                      <td className="px-4 py-3 text-muted-foreground">{course.time}</td>
                      <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">{course.code}</td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked cards */}
        <div className="flex flex-col gap-6 md:hidden">
          {lcetbSchedule.map((group, groupIndex) => (
            <section
              key={`${group.category}-${groupIndex}`}
              className="overflow-hidden rounded-2xl border border-border/75"
            >
              <h3 className="bg-primary/10 px-4 py-3 font-bold text-primary">{group.category}</h3>
              <ul className="divide-y divide-border/50">
                {group.courses.map((course, index) => (
                  <li
                    key={`${group.category}-${course.name}-${index}`}
                    className="flex flex-col gap-2 px-4 py-4 even:bg-muted/40"
                  >
                    <span className="font-medium text-foreground">{course.name}</span>
                    <dl className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <div className="flex gap-1">
                        <dt className="font-medium text-foreground/70">Location:</dt>
                        <dd>{course.location}</dd>
                      </div>
                      <div className="flex gap-1">
                        <dt className="font-medium text-foreground/70">Start Date:</dt>
                        <dd>{course.start}</dd>
                      </div>
                      <div className="flex gap-1">
                        <dt className="font-medium text-foreground/70">Time/Details:</dt>
                        <dd>{course.time}</dd>
                      </div>
                      <div className="flex gap-1">
                        <dt className="font-medium text-foreground/70">Code:</dt>
                        <dd>{course.code}</dd>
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