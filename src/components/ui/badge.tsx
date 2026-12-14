import type { HTMLAttributes } from "react"
import { cn } from "@/lib/utils"

function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span data-slot="badge" className={cn("inline-flex items-center", className)} {...props} />
}

export { Badge }
