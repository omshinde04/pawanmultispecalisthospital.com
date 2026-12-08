import Image from "next/image";
import { CalendarPlus, Info, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";

export const metadata = {
  title: "Facilities",
  description:
    "View illustrative healthcare space previews for Pawan Multispeciality Hospital, Ghoti. Contact our team at 092092 93148 to confirm on-site hospital facilities.",
  alternates: {
    canonical: "/facilities",
  },
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Hospital Environment"
        title="Facilities &amp; Care Spaces"
        description="A structured gallery layout showcasing how hospital infrastructure and patient spaces can be presented once verified photography is provided."
        breadcrumbLabel="Facilities"
      />

      <section className="py-16 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Clear Illustrative Photography Notice */}
          <div className="rounded-2xl border border-primary/25 bg-white p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5 max-w-3xl">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                <Info className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1">
                <p className="font-heading text-base font-bold text-navy">
                  Illustrative Demo Photography Notice
                </p>
                <p className="text-sm text-muted leading-relaxed">
                  The photographs below are illustrative architectural previews for
                  presentation purposes and do not depict confirmed clinical equipment or
                  on-site facilities. Please replace them with hospital-approved photographs
                  before public launch, or call{" "}
                  <a
                    href={HOSPITAL_CONFIG.phone.href}
                    className="font-semibold text-primary hover:underline"
                  >
                    {HOSPITAL_CONFIG.phone.display}
                  </a>{" "}
                  to confirm available amenities.
                </p>
              </div>
            </div>
            <Button href="/contact" variant="outline" size="sm" className="shrink-0">
              Confirm Amenities
            </Button>
          </div>

          {/* Reusable Gallery Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {HOSPITAL_CONFIG.illustrativeFacilities.map((facility) => (
              <article
                key={facility.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-soft-blue">
                  <Image
                    src={facility.image}
                    alt={facility.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {facility.isIllustrative && (
                    <span className="absolute top-3 left-3 rounded-full bg-navy/85 backdrop-blur-xs px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                      Illustrative Preview
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 space-y-3">
                  <div className="space-y-2">
                    <h2 className="font-heading text-xl font-bold text-navy">
                      {facility.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-muted">
                      {facility.description}
                    </p>
                  </div>

                  {facility.isIllustrative && (
                    <p className="border-t border-line pt-3 text-xs text-muted">
                      Placeholder visual — replace with hospital-approved image prior to
                      launch.
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-3xl border border-line bg-white p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <h2 className="font-heading text-xl font-bold text-navy sm:text-2xl">
                Questions About Hospital Facilities or Visiting Hours?
              </h2>
              <p className="text-sm sm:text-base text-muted">
                Speak directly with our reception desk to verify specific on-site services
                and patient support arrangements.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button href={HOSPITAL_CONFIG.phone.href} variant="primary" size="md">
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Hospital</span>
              </Button>
              <Button href="/appointment" variant="outline" size="md">
                <CalendarPlus className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Book Appointment</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
