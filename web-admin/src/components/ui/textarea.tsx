import * as React from "react"
import { clsx } from 'clsx';

// Utility function for combining class names
const cn = (...classes: (string | undefined | null | false)[]) => {
  return clsx(classes.filter(Boolean));
};

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[80px] w-full rounded-md border border-edu-gray-300 bg-white px-3 py-2 text-sm text-edu-gray-900 placeholder:text-edu-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-edu-primary-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Textarea.displayName = "Textarea"

export { Textarea }
