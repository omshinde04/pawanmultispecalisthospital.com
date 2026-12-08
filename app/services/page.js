import { CalendarPlus, Info, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import PageHeader from "@/components/PageHeader";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";

export const metadata = {
  title: "Services",
  description:
    "Explore healthcare service enquiry options at Pawan Multispeciality Hospital, Ghoti. Contact our hospital team at 092092 93148 to confirm available departments and consultations.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  const hasVerifiedServices = HOSPITAL_CONFIG.verifiedServices.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Healthcare Services"
        title="Departments &amp; Service Information"
        description="Verified hospital services and department schedules are listed here upon confirmation by Pawan Multispeciality Hospital management."
        breadcrumbLabel="Services"
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Button href="/appointment" variant="primary" size="md">
            <CalendarPlus className="h-4 w-4" aria-hidden="true" />
            <span>Request Appointment</span>
          </Button>
          <Button href={HOSPITAL_CONFIG.phone.href} variant="outline" size="md">
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            <span>Call {HOSPITAL_CONFIG.phone.display}</span>
          </Button>
        </div>
      </PageHeader>

      <section className="py-16 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {!hasVerifiedServices && (
            <div className="rounded-3xl border border-primary/25 bg-white p-6 sm:p-8 shadow-xs">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4 max-w-2xl">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-soft-blue text-primary">
                    <Info className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5">
                    <h2 className="font-heading text-xl font-bold text-navy">
                      Department Details Subject to Hospital Confirmation
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-muted">
                      {HOSPITAL_CONFIG.servicesPendingNotice}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <Button href={HOSPITAL_CONFIG.phone.href} variant="navy" size="md">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call {HOSPITAL_CONFIG.phone.display}</span>
                  </Button>
                  <Button href="/appointment" variant="outline" size="md">
                    <span>Submit Enquiry</span>
                  </Button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
              {hasVerifiedServices
                ? "Verified Hospital Departments"
                : "How Our Team Can Assist Your Service Enquiry"}
            </h2>
            <p className="text-base text-muted max-w-2xl">
              {hasVerifiedServices
                ? "Select any confirmed department below to submit an appointment enquiry."
                : "Until management publishes a confirmed department list, use the patient support pathways below to speak with our desk or request an appointment."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hasVerifiedServices
              ? HOSPITAL_CONFIG.verifiedServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    title={service.title}
                    summary={service.summary}
                    icon={service.icon}
                    highlights={service.highlights}
                    actionHref={`/appointment?service=${encodeURIComponent(service.title)}`}
                    actionLabel="Request Appointment"
                  />
                ))
              : HOSPITAL_CONFIG.serviceEnquiryPathways.map((pathway) => (
                  <ServiceCard
                    key={pathway.id}
                    title={pathway.title}
                    summary={pathway.description}
                    icon={pathway.icon}
                    actionHref={
                      pathway.id === "direct-assistance"
                        ? HOSPITAL_CONFIG.phone.href
                        : "/appointment"
                    }
                    actionLabel={
                      pathway.id === "direct-assistance"
                        ? `Call ${HOSPITAL_CONFIG.phone.display}`
                        : "Request Appointment"
                    }
                  />
                ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
