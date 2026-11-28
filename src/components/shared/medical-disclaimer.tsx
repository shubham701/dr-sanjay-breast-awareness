import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface MedicalDisclaimerProps {
  className?: string;
  compact?: boolean;
}

export function MedicalDisclaimer({
  className,
  compact = false,
}: MedicalDisclaimerProps) {
  return (
    <div
      role="note"
      className={cn(
        "rounded-xl border border-[#E5E7EB] bg-[#F3F4F6]/80 text-[#4B5563]",
        compact ? "px-4 py-3 text-xs" : "p-4 sm:p-5 text-sm",
        className
      )}
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle
          className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7C82]"
          aria-hidden="true"
        />
        <p className="leading-relaxed">
          <strong className="font-semibold text-[#111827]">
            Medical Disclaimer:
          </strong>{" "}
          The educational information on this website is intended for general
          patient awareness and does not substitute for an individualized
          clinical examination, diagnosis, or treatment plan by a qualified
          surgical oncologist.
        </p>
      </div>
    </div>
  );
}
