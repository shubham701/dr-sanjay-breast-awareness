import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7C82] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[#0D7C82] text-white shadow-sm hover:bg-[#065A5F] active:scale-[0.99]",
        secondary:
          "border-2 border-[#0D7C82] bg-transparent text-[#0D7C82] hover:bg-[#E6F5F5]",
        rose: "bg-[#C76E9F] text-white shadow-sm hover:bg-[#b05b8b] active:scale-[0.99]",
        outline:
          "border border-[#D1D5DB] bg-white text-[#1F2937] hover:bg-[#F3F4F6]",
        ghost: "text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827]",
        whatsapp:
          "bg-[#25D366] text-white shadow-sm hover:bg-[#1fb858] active:scale-[0.99]",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        default: "h-11 px-6 text-sm",
        lg: "h-12 px-8 text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
