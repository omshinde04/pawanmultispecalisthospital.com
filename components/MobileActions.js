"use client";

import Link from "next/link";
import { CalendarPlus, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import { trackCtaClick } from "@/lib/analytics";

export default function MobileActions() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 border-t border-line/90 bg-white/95 backdrop-blur-md px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_28px_-8px_rgba(16,42,67,0.14)] md:hidden"
      role="region"
      aria-label="Quick hospital actions"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
        <a
          href={HOSPITAL_CONFIG.phone.href}
          onClick={() => trackCtaClick("sticky_mobile_call")}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-primary/25 bg-soft-blue px-2.5 py-2 text-xs min-[380px]:text-sm font-semibold text-navy transition-all active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          <span>Call Hospital</span>
        </a>
        <Link
          href="/appointment"
          onClick={() => trackCtaClick("sticky_mobile_appointment")}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-primary px-2.5 py-2 text-xs min-[380px]:text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark active:scale-[0.98]"
        >
          <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book Appointment</span>
        </Link>
      </div>
    </div>
  );
}
