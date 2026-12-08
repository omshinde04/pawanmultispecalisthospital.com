import Image from "next/image";
import { CalendarPlus, Clock, MapPin, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import Button from "./Button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-line">
      {/* Subtle architectural gradient atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(21,154,156,0.12),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(234,245,248,0.9),_transparent_50%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-soft-blue/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Copy & Conversion CTAs */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-primary/20 bg-soft-blue/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-navy">
              <MapPin className="h-3.5 w-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>Ghoti, Maharashtra</span>
              <span className="text-primary/40" aria-hidden="true">
                •
              </span>
              <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                24-Hour Listing (Subject to Confirmation)
              </span>
            </div>

            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[52px] lg:leading-[1.1]">
              Your Health Deserves{" "}
              <span className="text-primary">Care You Can Trust.</span>
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-muted max-w-xl">
              Discover a welcoming healthcare experience at{" "}
              <span className="font-medium text-navy">{HOSPITAL_CONFIG.name}</span>,
              Ghoti. Connect with our hospital team for information and appointment
              enquiries.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 pt-1">
              <Button
                href="/appointment"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                trackEvent="hero_book_appointment"
              >
                <CalendarPlus className="h-5 w-5" aria-hidden="true" />
                <span>Book an Appointment</span>
              </Button>
              <Button
                href={HOSPITAL_CONFIG.phone.href}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
                trackEvent="hero_call_hospital"
              >
                <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                <span>Call Hospital ({HOSPITAL_CONFIG.phone.display})</span>
              </Button>
            </div>

            {/* Factual Quick Contact Strip */}
            <div className="grid grid-cols-1 gap-3 border-t border-line pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-soft-blue text-primary">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Hospital Address
                  </p>
                  <p className="text-sm font-medium text-navy">
                    Station Rd, Shramik Nagar, Ghoti Budruk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-soft-blue text-primary">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Direct Reception Line
                  </p>
                  <a
                    href={HOSPITAL_CONFIG.phone.href}
                    className="text-sm font-semibold text-primary hover:underline"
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
                className="pointer-events-none absolute -inset-3 rounded-[28px] border border-primary/15 bg-soft-blue/40 -z-10"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_24px_60px_-15px_rgba(16,42,67,0.16)]">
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
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Floating Factual Campus Badge */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white/95 backdrop-blur-sm px-5 py-4 border-t border-line">
                  <div className="flex items-center gap-3">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-success ring-4 ring-success/15" />
                    <div>
                      <p className="text-sm font-semibold text-navy">
                        {HOSPITAL_CONFIG.name}
                      </p>
                      <p className="text-xs text-muted">
                        Station Rd, Shramik Nagar, Ghoti 422402
                      </p>
                    </div>
                  </div>
                  <a
                    href={HOSPITAL_CONFIG.map.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-soft-blue px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary hover:text-white transition-colors"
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
