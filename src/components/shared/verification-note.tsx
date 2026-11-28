import { ShieldAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface VerificationNoteProps {
  label?: string;
  detail: string;
  className?: string;
}

export function VerificationNote({
  label = "Pending Doctor Approval",
  detail,
  className,
}: VerificationNoteProps) {
  return (
    <div
      role="note"
      className={cn(
        "inline-flex items-start gap-2 rounded-lg border border-amber-300/80 bg-amber-50/90 px-3 py-2 text-xs text-amber-900",
        className
      )}
    >
      <ShieldAlert
        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700"
        aria-hidden="true"
      />
      <span>
        <strong className="font-semibold">{label}:</strong> {detail}
      </span>
    </div>
  );
}
