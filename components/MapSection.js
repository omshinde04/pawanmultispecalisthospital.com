import { Clock, ExternalLink, MapPin, Navigation, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import Button from "./Button";

export default function MapSection({
  heading = "Find Us in Ghoti.",
  subheading = "Visit Pawan Multispeciality Hospital on Station Road in Shramik Nagar, Ghoti Budruk, or reach our reception desk before travelling.",
}) {
  return (
    <section className="py-16 sm:py-20 bg-white border-t border-line">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Address & Action Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-line bg-surface p-6 sm:p-9 space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center rounded-full bg-soft-blue px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Hospital Location
              </span>
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                {heading}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                {subheading}
              </p>

              <div className="space-y-3.5 pt-2">
                <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-primary/30">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Full Address
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-navy leading-relaxed">
                      {HOSPITAL_CONFIG.address.full}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-primary/30">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Telephone
                    </p>
                    <a
                      href={HOSPITAL_CONFIG.phone.href}
                      className="mt-0.5 inline-block text-base font-bold text-primary hover:underline"
                    >
                      {HOSPITAL_CONFIG.phone.display}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-primary/30">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Availability Listing
                    </p>
                    <p className="mt-0.5 text-sm text-ink">
                      {HOSPITAL_CONFIG.hours.proposedSchedule}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                href={HOSPITAL_CONFIG.map.directionsUrl}
                variant="primary"
                size="md"
                className="flex-1"
                external
                trackEvent="map_get_directions"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </Button>
              <Button
                href={HOSPITAL_CONFIG.phone.href}
                variant="outline"
                size="md"
                className="flex-1"
                trackEvent="map_call_hospital"
              >
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Call Hospital</span>
              </Button>
            </div>
          </div>

          {/* Embedded Address-Based Map Container */}
          <div className="lg:col-span-7 flex flex-col overflow-hidden rounded-3xl border border-line bg-soft-blue/30 shadow-xs">
            <div className="relative min-h-[280px] sm:min-h-[420px] flex-1 w-full bg-soft-blue">
              <iframe
                title="Map showing Station Rd, Shramik Nagar, Ghoti, Ghoti Budruk, Maharashtra 422402"
                src={HOSPITAL_CONFIG.map.embedUrl}
                className="h-full w-full min-h-[280px] sm:min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-white px-5 py-3.5 text-xs text-muted">
              <span>
                Map search uses the verified address: Station Rd, Shramik Nagar, Ghoti 422402
              </span>
              <a
                href={HOSPITAL_CONFIG.map.openStreetMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
              >
                <span>View on OpenStreetMap</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
