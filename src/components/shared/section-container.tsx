import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionContainerProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  innerClassName?: string;
  as?: "section" | "div" | "article";
}

export function SectionContainer({
  children,
  className,
  innerClassName,
  as: Component = "section",
  ...props
}: SectionContainerProps) {
  return (
    <Component className={cn("py-14 md:py-20", className)} {...props}>
      <div
        className={cn(
          "mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8",
          innerClassName
        )}
      >
        {children}
      </div>
    </Component>
  );
}
