import Link from "next/link";
import { CalendarPlus, Globe, MapPin, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import Logo from "./Logo";
import Button from "./Button";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-200 pb-20 md:pb-0 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Address */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              {HOSPITAL_CONFIG.description}
            </p>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
                <span>{HOSPITAL_CONFIG.address.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-secondary shrink-0" aria-hidden="true" />
                <a
                  href={HOSPITAL_CONFIG.phone.href}
                  className="font-semibold text-white hover:text-secondary transition-colors"
                >
                  {HOSPITAL_CONFIG.phone.display}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 text-secondary shrink-0" aria-hidden="true" />
                <a
                  href={HOSPITAL_CONFIG.website.intendedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  {HOSPITAL_CONFIG.website.display}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Hospital Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              {HOSPITAL_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/appointment"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Appointment Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Legal & Info */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Patient Information
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Website Disclaimer
                </Link>
              </li>
              <li>
                <a
                  href={HOSPITAL_CONFIG.map.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Directions to Ghoti Campus
                </a>
              </li>
            </ul>
            <p className="text-xs leading-relaxed text-slate-400 pt-1">
              {HOSPITAL_CONFIG.hours.proposedSchedule}
            </p>
          </div>

          {/* Column 4: Appointment CTA */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 space-y-4">
              <h3 className="font-heading text-base font-semibold text-white">
                Need an Appointment?
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Request an appointment enquiry online or call our reception desk for assistance.
              </p>
              <div className="flex flex-col gap-2.5">
                <Button
                  href="/appointment"
                  variant="primary"
                  size="sm"
                  className="w-full"
                  trackEvent="footer_book_appointment"
                >
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Button>
                <Button
                  href={HOSPITAL_CONFIG.phone.href}
                  variant="outlineLight"
                  size="sm"
                  className="w-full"
                  trackEvent="footer_call_hospital"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {HOSPITAL_CONFIG.phone.display}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {HOSPITAL_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Hospital
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
