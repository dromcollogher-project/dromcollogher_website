import { cn } from "@/lib/utils";

type NavArrowIconProps = { className?: string };

export function NavArrowIcon({ className }: NavArrowIconProps) {
  return (
    <svg
      className={cn(
        "transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover/button:translate-x-0 motion-reduce:group-hover/button:translate-y-0",
        className
      )}
      viewBox="0 0 64 56"
      fill="#79b4e3"
      stroke="#123a5f"
      strokeWidth="3"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M12 48C14 30 26 20 42 18V8L60 22L42 36V26C30 28 22 34 18 48Z" />
    </svg>
  );
}
