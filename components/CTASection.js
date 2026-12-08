import { CalendarPlus, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import Button from "./Button";

export default function CTASection({
  headline = "Your Next Step Towards Better Healthcare Starts Here.",
  description = "Have a question or need an appointment? Connect with our hospital team today.",
}) {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-navy px-5 py-10 sm:px-12 sm:py-16 shadow-[0_24px_60px_-20px_rgba(16,42,67,0.45)] ring-1 ring-white/10">
          {/* Subtle architectural dot pattern + teal glow */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-primary/35 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-secondary/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-soft-blue ring-1 ring-white/15">
                Appointment &amp; Patient Support
              </span>
              <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl lg:text-4xl leading-snug">
                {headline}
              </h2>
              <p className="text-[15px] sm:text-lg text-slate-200 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Button
                href="/appointment"
                variant="white"
                size="lg"
                className="w-full sm:w-auto"
                trackEvent="cta_banner_request_appointment"
              >
                <CalendarPlus className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <span>Request an Appointment</span>
              </Button>
              <Button
                href={HOSPITAL_CONFIG.phone.href}
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
                trackEvent="cta_banner_call"
              >
                <Phone className="h-5 w-5 text-secondary shrink-0" aria-hidden="true" />
                <span>Call {HOSPITAL_CONFIG.phone.display}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
