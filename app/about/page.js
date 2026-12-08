import Image from "next/image";
import { CalendarPlus, CheckCircle2, Clock, MapPin, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import PageHeader from "@/components/PageHeader";
import IconResolver from "@/components/IconResolver";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";

export const metadata = {
  title: "About Us",
  description:
    "Learn about Pawan Multispeciality Hospital in Ghoti, Maharashtra — our patient-focused approach, Station Road location, and direct appointment enquiry channels.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About The Hospital"
        title="About Pawan Multispeciality Hospital"
        description="Committed to accessible, patient-focused communication and straightforward appointment assistance for residents of Ghoti, Ghoti Budruk, and surrounding areas."
        breadcrumbLabel="About Us"
      />

      {/* Split Overview */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/about-hospital.jpg"
                    alt="Illustrative architectural exterior preview of a modern hospital campus"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-line bg-white px-5 py-3 text-xs text-muted">
                  Illustrative hospital exterior preview — hospital management may supply
                  verified campus photographs prior to launch.
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                Accessible Healthcare Contact in Ghoti Budruk
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Located on Station Road in Shramik Nagar,{" "}
                <strong className="font-semibold text-navy">
                  {HOSPITAL_CONFIG.name}
                </strong>{" "}
                serves as a local point of care and enquiry for individuals and families
                across Ghoti and nearby towns in Nashik district.
              </p>
              <p className="text-base leading-relaxed text-muted">
                We focus on making hospital access simple: patients can call our reception
                line directly to verify consultation availability, request an appointment
                slot online, or locate our campus easily via maps before travelling.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
                <div className="rounded-2xl border border-line bg-white p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Station Road Access</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {HOSPITAL_CONFIG.address.short}
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-white p-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                    <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Availability Listing</span>
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {HOSPITAL_CONFIG.hours.announcementNote}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="/appointment" variant="primary" size="md">
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </Button>
                <Button href={HOSPITAL_CONFIG.phone.href} variant="outline" size="md">
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Call {HOSPITAL_CONFIG.phone.display}</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Patient Experience Pillars */}
      <section className="py-16 sm:py-20 bg-white border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center rounded-full bg-soft-blue px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Our Guiding Priorities
            </span>
            <h2 className="font-heading text-3xl font-bold text-navy">
              Focused on Clarity &amp; Patient Convenience
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Official clinical departments, doctor rosters, and institutional profiles are
              published as confirmed by hospital management.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOSPITAL_CONFIG.trustPillars.map((pillar) => (
              <article
                key={pillar.id}
                className="rounded-2xl border border-line bg-surface p-6 space-y-3"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary border border-line">
                  <IconResolver name={pillar.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-heading text-lg font-bold text-navy">
                  {pillar.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-line bg-soft-blue/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm text-navy">
                Need verified details about specific departments, consultations, or hospital
                timings? Our reception team is ready to help by phone.
              </p>
            </div>
            <Button href="/contact" variant="navy" size="sm" className="shrink-0">
              Contact Hospital
            </Button>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
