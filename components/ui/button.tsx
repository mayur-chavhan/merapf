import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

// Maps to real ux4g-btn-* classes (docs/adr/002) — variant/size prop names
// are unchanged so every existing call site keeps working. "icon" size has
// no clean ux4g-btn equivalent (that's ux4g-icon-btn, a separate component
// requiring an <i class="ux4g-icon-outlined"> child) so it stays plain
// Tailwind; everything else renders through the real UX4G component CSS.
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "ux4g-btn-primary",
        destructive: "ux4g-btn-danger",
        outline: "ux4g-btn-outline-primary",
        secondary: "ux4g-btn-tonal-primary",
        ghost: "ux4g-btn-text-neutral",
        link: "rounded-md text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "ux4g-btn-md",
        sm: "ux4g-btn-sm",
        lg: "ux4g-btn-lg",
        icon: "h-9 w-9 rounded-md p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
