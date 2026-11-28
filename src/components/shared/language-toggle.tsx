"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import { cn } from "@/lib/utils";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language Switcher"
      className={cn(
        "inline-flex items-center rounded-full border border-[#0D7C82]/30 bg-[#E6F5F5]/70 p-0.5 shadow-2xs",
        className
      )}
    >
      <span
        className="hidden pl-2 pr-1 text-[#065A5F] sm:inline-flex items-center"
        aria-hidden="true"
      >
        <Languages className="h-3.5 w-3.5" />
      </span>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={cn(
          "w-10 rounded-full py-1 text-center text-xs font-bold transition-colors cursor-pointer",
          lang === "en"
            ? "bg-[#0D7C82] text-white shadow-xs"
            : "text-[#065A5F] hover:bg-white/70"
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("hi")}
        aria-pressed={lang === "hi"}
        className={cn(
          "w-14 rounded-full py-1 text-center text-xs font-bold transition-colors cursor-pointer",
          lang === "hi"
            ? "bg-[#C76E9F] text-white shadow-xs"
            : "text-[#065A5F] hover:bg-white/70"
        )}
      >
        हिन्दी
      </button>
    </div>
  );
}
