"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarPlus,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import Logo from "./Logo";
import Button from "./Button";

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Slim 24-hour availability announcement bar */}
      <div className="bg-navy text-white text-xs sm:text-[13px] border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-soft-blue">
            <span
              className="inline-flex h-2 w-2 rounded-full bg-secondary ring-4 ring-secondary/20"
              aria-hidden="true"
            />
            <Clock className="h-3.5 w-3.5 text-secondary shrink-0" aria-hidden="true" />
            <span className="font-medium text-white">
              {HOSPITAL_CONFIG.hours.announcementText}
            </span>
            <span className="hidden md:inline text-slate-300 text-xs">
              ({HOSPITAL_CONFIG.hours.announcementNote})
            </span>
          </div>

          <a
            href={HOSPITAL_CONFIG.phone.href}
            className="inline-flex items-center gap-1.5 font-semibold text-soft-blue hover:text-white transition-colors"
            aria-label={`Call Pawan Multispeciality Hospital at ${HOSPITAL_CONFIG.phone.display}`}
          >
            <Phone className="h-3.5 w-3.5 text-secondary" aria-hidden="true" />
            <span>Helpline: {HOSPITAL_CONFIG.phone.display}</span>
          </a>
        </div>
      </div>

      {/* Sticky main navigation */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ease-out ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_8px_28px_-8px_rgba(16,42,67,0.14)] border-b border-line"
            : "bg-white border-b border-line/70"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 transition-all duration-300 ${
            isScrolled ? "h-16 sm:h-[68px]" : "h-18 sm:h-20"
          }`}
        >
          <Logo />

          {/* Desktop Navigation with animated left-to-right underline micro-interaction */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {HOSPITAL_CONFIG.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-primary bg-soft-blue/75 font-semibold"
                      : "text-ink/85 hover:text-primary hover:bg-surface"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-primary transition-transform duration-300 ease-out origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              href={HOSPITAL_CONFIG.phone.href}
              variant="outline"
              size="sm"
              trackEvent="header_call_click"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{HOSPITAL_CONFIG.phone.display}</span>
            </Button>
            <Button
              href="/appointment"
              variant="primary"
              size="sm"
              trackEvent="header_book_appointment"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </Button>
          </div>

          {/* Animated Morphing Hamburger Toggle (Mobile / Tablet) */}
          <button
            type="button"
            className={`relative inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border transition-all duration-200 active:scale-95 ${
              mobileMenuOpen
                ? "border-primary bg-soft-blue text-primary shadow-xs"
                : "border-line bg-white text-navy hover:border-primary/40 hover:bg-surface"
            }`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className="relative flex h-4 w-5 flex-col justify-between">
              <span
                className={`block h-[2.2px] w-full rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
                  mobileMenuOpen ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2.2px] w-3.5 rounded-full bg-current transition-all duration-200 ease-out ${
                  mobileMenuOpen ? "scale-x-0 opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[2.2px] w-full rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] origin-center ${
                  mobileMenuOpen ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Full-Height Left-to-Right Slide-Over Drawer + Backdrop */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
          mobileMenuOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Blurred Backdrop Overlay */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`fixed inset-0 bg-navy/50 backdrop-blur-xs transition-opacity duration-300 ease-out ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Slide-Over Drawer Panel (Left to Right) */}
        <aside
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className={`fixed inset-y-0 left-0 flex w-[86%] max-w-[360px] flex-col bg-white shadow-[16px_0_48px_-12px_rgba(16,42,67,0.35)] border-r border-line transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-line px-5 py-4 bg-surface/60">
            <Logo href="/" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-navy hover:bg-soft-blue hover:text-primary transition-colors active:scale-95"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Drawer Navigation Links with Staggered Left-to-Right Reveal */}
          <nav
            className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5"
            aria-label="Mobile navigation"
          >
            {HOSPITAL_CONFIG.navigation.map((item, idx) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    transitionDelay: mobileMenuOpen ? `${70 + idx * 45}ms` : "0ms",
                  }}
                  className={`group flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    mobileMenuOpen
                      ? "translate-x-0 opacity-100"
                      : "-translate-x-5 opacity-0"
                  } ${
                    isActive
                      ? "bg-soft-blue text-primary font-semibold shadow-2xs ring-1 ring-primary/15"
                      : "text-ink hover:bg-surface hover:text-primary"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`h-2 w-2 rounded-full transition-transform duration-200 ${
                        isActive
                          ? "bg-primary scale-100"
                          : "bg-primary/30 scale-75 group-hover:scale-100 group-hover:bg-primary"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isActive
                        ? "text-primary translate-x-0.5"
                        : "text-muted/60 group-hover:text-primary group-hover:translate-x-1"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}

            {/* Hospital Quick Info Card inside Drawer */}
            <div
              style={{
                transitionDelay: mobileMenuOpen ? "360ms" : "0ms",
              }}
              className={`mt-5 rounded-2xl border border-line bg-surface/80 p-4 space-y-2.5 transition-all duration-300 ease-out ${
                mobileMenuOpen
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-5 opacity-0"
              }`}
            >
              <div className="flex items-start gap-2.5 text-xs text-muted">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  {HOSPITAL_CONFIG.address.short}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs font-medium text-navy">
                <Clock className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                <span>24-Hour Listing (Subject to Confirmation)</span>
              </div>
            </div>
          </nav>

          {/* Drawer Sticky Bottom CTAs */}
          <div className="border-t border-line bg-white p-4 space-y-2.5">
            <Button
              href="/appointment"
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => setMobileMenuOpen(false)}
              trackEvent="mobile_menu_book_appointment"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </Button>
            <Button
              href={HOSPITAL_CONFIG.phone.href}
              variant="outline"
              size="md"
              className="w-full"
              trackEvent="mobile_menu_call"
            >
              <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Call {HOSPITAL_CONFIG.phone.display}</span>
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
}
