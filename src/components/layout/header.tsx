"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  MapPin,
  Clock,
  Calendar,
} from "lucide-react";
import { MAIN_NAV } from "@/data/navigation";
import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/shared/language-toggle";
import { useLanguage } from "@/components/providers/language-provider";

const HI_NAV_LABELS: Record<string, string> = {
  Home: "होम",
  About: "परिचय",
  Services: "सेवाएं",
  Awareness: "जागरूकता",
  Research: "शोध",
  Podcast: "पॉडकास्ट",
  FAQ: "सवाल-जवाब",
  Contact: "संपर्क",
};

export function Header() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Clinical Utility Bar */}
      <div className="hidden bg-[#065A5F] text-white/90 md:block">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#E8A0BF]" aria-hidden="true" />
              Hathital, Jabalpur (MP) 482002
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#E8A0BF]" aria-hidden="true" />
              {SITE_CONFIG.contact.hours}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#E8A0BF] transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE_CONFIG.contact.phone}
            </a>
            <Link
              href="/awareness"
              className="font-medium text-[#F5D5E0] hover:text-white transition-colors"
            >
              {lang === "hi"
                ? "स्तन कैंसर जागरूकता हब →"
                : "Breast Cancer Awareness Hub →"}
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={cn(
          "border-b transition-all duration-200",
          scrolled
            ? "border-[#E5E7EB] bg-white/95 backdrop-blur-md shadow-sm"
            : "border-[#E5E7EB]/80 bg-white"
        )}
      >
        <div className="mx-auto flex h-18 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-4 xl:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7C82] rounded-lg"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0D7C82] to-[#065A5F] text-white font-bold text-xs shadow-xs xl:h-10 xl:w-10 xl:text-sm">
              SKY
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-sm font-bold leading-tight text-[#111827] xl:text-base whitespace-nowrap">
                Dr. Sanjay K. Yadav
              </span>
              <span className="hidden text-[11px] font-medium text-[#0D7C82] leading-tight 2xl:block whitespace-nowrap">
                Breast, Thyroid &amp; Endocrine Cancer Surgeon
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden flex-1 items-center justify-center gap-0.5 lg:flex"
          >
            {MAIN_NAV.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={openDropdown === item.label}
                      onClick={() =>
                        setOpenDropdown(
                          openDropdown === item.label ? null : item.label
                        )
                      }
                      className={cn(
                        "inline-flex items-center gap-1 whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer xl:px-2.5 xl:py-2 xl:text-sm",
                        isActive
                          ? "bg-[#E6F5F5] text-[#065A5F]"
                          : "text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827]"
                      )}
                    >
                      {lang === "hi"
                        ? HI_NAV_LABELS[item.label] ?? item.label
                        : item.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200 xl:h-4 xl:w-4",
                          openDropdown === item.label && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </button>

                    {openDropdown === item.label && (
                      <div className="absolute left-0 top-full pt-2 w-80 z-50">
                        <div className="rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-xl">
                          {item.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={closeMenus}
                              className="block rounded-xl p-3 transition-colors hover:bg-[#E6F5F5]/70"
                            >
                              <div className="text-sm font-semibold text-[#111827]">
                                {child.label}
                              </div>
                              {child.description && (
                                <p className="mt-0.5 text-xs text-[#6B7280] leading-snug">
                                  {child.description}
                                </p>
                              )}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[13px] font-medium transition-colors xl:px-2.5 xl:py-2 xl:text-sm",
                    isActive
                      ? "bg-[#E6F5F5] text-[#065A5F]"
                      : "text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111827]"
                  )}
                >
                  {lang === "hi"
                    ? HI_NAV_LABELS[item.label] ?? item.label
                    : item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Exposed Language Toggle + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center justify-end gap-2">
            <LanguageToggle />

            <Link href="/contact" className="hidden sm:inline-flex">
              <Button
                size="sm"
                className="h-9 w-[108px] justify-center gap-1.5 px-2.5 text-xs whitespace-nowrap xl:h-10 xl:w-[166px] xl:px-3.5 xl:text-sm"
              >
                <Calendar className="h-3.5 w-3.5 xl:h-4 xl:w-4" aria-hidden="true" />
                {lang === "hi" ? (
                  "अपॉइंटमेंट"
                ) : (
                  <>
                    <span className="xl:hidden">Book Visit</span>
                    <span className="hidden xl:inline">Book Appointment</span>
                  </>
                )}
              </Button>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E7EB] text-[#111827] hover:bg-[#F3F4F6] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-[#E5E7EB] bg-white shadow-lg lg:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-w-[1200px] space-y-1 px-4 py-4 sm:px-6"
          >
            {MAIN_NAV.map((item) => (
              <div key={item.label} className="space-y-1">
                <Link
                  href={item.href}
                  onClick={closeMenus}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-base font-semibold",
                    pathname === item.href
                      ? "bg-[#E6F5F5] text-[#065A5F]"
                      : "text-[#111827] hover:bg-[#F3F4F6]"
                  )}
                >
                  {lang === "hi"
                    ? HI_NAV_LABELS[item.label] ?? item.label
                    : item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 space-y-1 border-l-2 border-[#E6F5F5] pl-3">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={closeMenus}
                        className="block rounded-lg px-3 py-2 text-sm text-[#4B5563] hover:bg-[#F3F4F6] hover:text-[#111827]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-3 border-t border-[#E5E7EB] flex flex-col gap-2">
              <Link href="/contact">
                <Button className="w-full gap-2">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book Appointment
                </Button>
              </Link>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D1D5DB] py-2.5 text-sm font-medium text-[#111827]"
              >
                <Phone className="h-4 w-4 text-[#0D7C82]" aria-hidden="true" />
                Call {SITE_CONFIG.contact.phone}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
