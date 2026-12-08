import { CalendarPlus, Clock, Globe, MapPin, Navigation, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/ContactSection";
import MapSection from "@/components/MapSection";
import Button from "@/components/Button";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Pawan Multispeciality Hospital at Station Rd, Shramik Nagar, Ghoti, Maharashtra 422402. Call 092092 93148, get directions, or send an online enquiry.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact Hospital"
        title="Get in Touch With Our Team"
        description="Reach Pawan Multispeciality Hospital by phone, visit our Station Road campus in Ghoti, or submit an online enquiry below."
        breadcrumbLabel="Contact"
      />

      <section className="py-14 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Contact Information Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-3xl border border-line bg-white p-7 space-y-6 shadow-xs">
                <div className="space-y-1.5">
                  <h2 className="font-heading text-2xl font-bold text-navy">
                    {HOSPITAL_CONFIG.name}
                  </h2>
                  <p className="text-sm text-muted">
                    Direct patient contact and location details in Ghoti Budruk.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface/60 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Hospital Address
                      </p>
                      <p className="mt-0.5 font-medium text-navy leading-relaxed">
                        {HOSPITAL_CONFIG.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface/60 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Phone Number
                      </p>
                      <a
                        href={HOSPITAL_CONFIG.phone.href}
                        className="mt-0.5 inline-block text-base font-bold text-primary hover:underline"
                      >
                        {HOSPITAL_CONFIG.phone.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface/60 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                      <Globe className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Website
                      </p>
                      <a
                        href={HOSPITAL_CONFIG.website.intendedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block font-semibold text-navy hover:text-primary transition-colors"
                      >
                        {HOSPITAL_CONFIG.website.display}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-line bg-surface/60 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Proposed Opening Hours
                      </p>
                      <p className="mt-0.5 text-ink leading-relaxed">
                        {HOSPITAL_CONFIG.hours.proposedSchedule}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
                  <Button
                    href={HOSPITAL_CONFIG.map.directionsUrl}
                    variant="outline"
                    size="md"
                    external
                    trackEvent="contact_get_directions"
                  >
                    <Navigation className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>Get Directions</span>
                  </Button>
                  <Button
                    href="/appointment"
                    variant="primary"
                    size="md"
                    trackEvent="contact_book_appointment"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    <span>Book Appointment</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <ContactSection />
            </div>
          </div>
        </div>
      </section>

      <MapSection />
    </>
  );
}
