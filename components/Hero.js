import Image from "next/image";
import { CalendarPlus, Clock, MapPin, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-line">
      {/* Subtle architectural dot-grid + atmospheric wash */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#087e8b1f_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_top_right,black_25%,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(21,154,156,0.13),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(234,245,248,0.95),_transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 sm:h-96 sm:w-96 rounded-full bg-soft-blue/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy & Conversion CTAs */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 animate-fade-up">
            <div className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl sm:rounded-full border border-primary/20 bg-soft-blue/85 px-3.5 py-1.5 text-[11px] sm:text-sm font-medium text-navy shadow-2xs">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>Ghoti, Maharashtra</span>
              </span>
              <span className="text-primary/40 hidden min-[400px]:inline" aria-hidden="true">
                •
              </span>
              <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>24-Hour Listing (Subject to Confirmation)</span>
              </span>
            </div>

            <h1 className="font-heading text-[29px] leading-[1.14] min-[390px]:text-[33px] font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Your Health Deserves{" "}
              <span className="text-primary">Care You Can Trust.</span>
            </h1>

            <p className="text-[15px] sm:text-lg leading-relaxed text-muted max-w-xl">
              Discover a welcoming healthcare experience at{" "}
              <span className="font-semibold text-navy">{HOSPITAL_CONFIG.name}</span>,
              Ghoti. Connect with our hospital team for information and appointment
              enquiries.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <Button
                href="/appointment"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                trackEvent="hero_book_appointment"
              >
                <CalendarPlus className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Button>
              <Button
                href={HOSPITAL_CONFIG.phone.href}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
                trackEvent="hero_call_hospital"
              >
                <Phone className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <span>Call Hospital ({HOSPITAL_CONFIG.phone.display})</span>
              </Button>
            </div>

            {/* Factual Quick Contact Strip */}
            <div className="grid grid-cols-1 gap-3 border-t border-line pt-5 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-2xl border border-line/70 bg-surface/65 p-3.5 sm:border-0 sm:bg-transparent sm:p-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Hospital Address
                  </p>
                  <p className="text-sm font-medium text-navy leading-snug">
                    Station Rd, Shramik Nagar, Ghoti Budruk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-line/70 bg-surface/65 p-3.5 sm:border-0 sm:bg-transparent sm:p-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Direct Reception Line
                  </p>
                  <a
                    href={HOSPITAL_CONFIG.phone.href}
                    className="text-sm font-bold text-primary hover:underline"
                  >
                    {HOSPITAL_CONFIG.phone.display}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Healthcare Photography */}
          <div className="lg:col-span-6 animate-fade-up animate-delay-2">
            <div className="relative">
              {/* Subtle geometric frame accent */}
              <div
                className="pointer-events-none absolute -inset-2 sm:-inset-3 rounded-[24px] sm:rounded-[30px] border border-primary/15 bg-soft-blue/45 -z-10"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-line bg-surface shadow-[0_24px_60px_-15px_rgba(16,42,67,0.18)]">
                <div className="relative aspect-[16/10] sm:aspect-[16/11] w-full">
                  <Image
                    src="/images/hero-hospital.jpg"
                    alt="Healthcare professionals welcoming patients inside a bright modern hospital reception atrium"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Factual Campus Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white/95 backdrop-blur-sm px-4 py-3.5 sm:px-5 sm:py-4 border-t border-line">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-2.5 w-2.5 shrink-0 rounded-full bg-success ring-4 ring-success/15" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-navy truncate">
                        {HOSPITAL_CONFIG.name}
                      </p>
                      <p className="text-xs text-muted truncate">
                        Station Rd, Shramik Nagar, Ghoti 422402
                      </p>
                    </div>
                  </div>
                  <a
                    href={HOSPITAL_CONFIG.map.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-soft-blue px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition-colors shrink-0"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
