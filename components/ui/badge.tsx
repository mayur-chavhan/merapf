import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Maps to real ux4g-tag-* classes (docs/adr/002) — variant prop names
// unchanged so existing call sites keep working.
const badgeVariants = cva("text-xs font-semibold", {
  variants: {
    variant: {
      default: "ux4g-tag-filled-primary",
      secondary: "ux4g-tag-tonal-neutral",
      destructive: "ux4g-tag-filled-error",
      outline: "ux4g-tag-outline-neutral",
    },
  },
  defaultVariants: {
    variant: "default",
  },
})

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
