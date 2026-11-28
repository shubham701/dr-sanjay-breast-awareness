import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        teal: "bg-[#E6F5F5] text-[#065A5F] border border-[#0D7C82]/20",
        rose: "bg-[#FDF0F5] text-[#9D4376] border border-[#E8A0BF]/40",
        blue: "bg-blue-50 text-blue-700 border border-blue-200",
        gold: "bg-[#F5E6C4]/60 text-[#8A6719] border border-[#D4A843]/40",
        neutral: "bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB]",
        verify:
          "bg-amber-50 text-amber-800 border border-amber-300 font-medium",
      },
    },
    defaultVariants: {
      variant: "teal",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
