import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-edu-primary-100 dark:bg-edu-primary-900/30 text-edu-primary-800 dark:text-edu-primary-300 hover:bg-edu-primary-200 dark:hover:bg-edu-primary-900/50",
        secondary:
          "border-transparent bg-edu-secondary-100 dark:bg-edu-secondary-900/30 text-edu-secondary-800 dark:text-edu-secondary-300 hover:bg-edu-secondary-200 dark:hover:bg-edu-secondary-900/50",
        destructive:
          "border-transparent bg-edu-error-100 dark:bg-edu-error-900/30 text-edu-error-800 dark:text-edu-error-300 hover:bg-edu-error-200 dark:hover:bg-edu-error-900/50",
        outline: "text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
