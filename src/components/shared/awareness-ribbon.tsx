import { cn } from "@/lib/utils";

export function AwarenessRibbon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-12 w-10", className)}
      aria-hidden="true"
    >
      <path
        d="M32 10C22.5 10 16 17.2 16 26.5C16 35.5 23 42.5 32 51.5L47 68"
        stroke="#C76E9F"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 10C41.5 10 48 17.2 48 26.5C48 35.5 41 42.5 32 51.5L17 68"
        stroke="#E8A0BF"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
