import { Clock, MapPin, Navigation, Phone, ShieldCheck } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import PageHeader from "@/components/PageHeader";
import AppointmentForm from "@/components/AppointmentForm";
import Button from "@/components/Button";

export const metadata = {
  title: "Book Appointment",
  description:
    "Submit an online appointment enquiry to Pawan Multispeciality Hospital in Ghoti, Maharashtra, or call 092092 93148 directly for consultation assistance.",
  alternates: {
    canonical: "/appointment",
  },
};

export default async function AppointmentPage({ searchParams }) {
  const params = await searchParams;
  const initialService =
    typeof params?.service === "string" ? params.service : "";

  return (
    <>
      <PageHeader
        eyebrow="Patient Scheduling"
        title="Request an Appointment"
        description="Complete the enquiry form below with your preferred date and contact details. Our hospital team will assist with consultation confirmation."
        breadcrumbLabel="Appointment"
      />

      <section className="py-14 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Appointment Request Form */}
            <div className="lg:col-span-8">
              <AppointmentForm initialService={initialService} />
            </div>

            {/* Direct Hospital Assistance Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-navy p-7 text-white shadow-sm space-y-5">
                <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-soft-blue">
                  Direct Hospital Assistance
                </span>
                <h2 className="font-heading text-xl font-bold text-white">
                  Prefer Calling Reception?
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  For immediate scheduling questions or urgent guidance, call our hospital
                  contact number directly.
                </p>

                <Button
                  href={HOSPITAL_CONFIG.phone.href}
                  variant="white"
                  size="md"
                  className="w-full"
                  trackEvent="appointment_sidebar_call"
                >
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Call {HOSPITAL_CONFIG.phone.display}</span>
                </Button>
              </div>

              <div className="rounded-3xl border border-line bg-white p-6 space-y-5">
                <h3 className="font-heading text-lg font-bold text-navy">
                  Hospital Visit Details
                </h3>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">Address</p>
                      <p className="text-muted leading-relaxed">
                        {HOSPITAL_CONFIG.address.full}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">Availability Listing</p>
                      <p className="text-muted leading-relaxed">
                        {HOSPITAL_CONFIG.hours.proposedSchedule}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-navy">Privacy First</p>
                      <p className="text-muted leading-relaxed">
                        We do not store your enquiry in browser local storage or display
                        submitted personal information publicly.
                      </p>
                    </div>
                  </div>
                </div>

                <Button
                  href={HOSPITAL_CONFIG.map.directionsUrl}
                  variant="outline"
                  size="sm"
                  className="w-full"
                  external
                >
                  <Navigation className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Get Directions</span>
                </Button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
