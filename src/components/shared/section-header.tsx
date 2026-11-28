import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  accent?: "teal" | "rose" | "blue";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  accent = "teal",
  className,
}: SectionHeaderProps) {
  const eyebrowColors = {
    teal: "text-[#0D7C82] bg-[#E6F5F5] border-[#0D7C82]/20",
    rose: "text-[#9D4376] bg-[#FDF0F5] border-[#E8A0BF]/40",
    blue: "text-[#2563EB] bg-blue-50 border-blue-200",
  };

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "mb-3 inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider",
            eyebrowColors[accent]
          )}
        >
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base text-[#4B5563] sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
