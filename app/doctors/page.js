import { CalendarPlus, Info, Phone, UserRoundCheck } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import PageHeader from "@/components/PageHeader";
import DoctorCard from "@/components/DoctorCard";
import CTASection from "@/components/CTASection";
import Button from "@/components/Button";

export const metadata = {
  title: "Doctors",
  description:
    "Contact Pawan Multispeciality Hospital in Ghoti at 092092 93148 for information about available doctors, qualifications, and consultation timings.",
  alternates: {
    canonical: "/doctors",
  },
};

export default function DoctorsPage() {
  const hasVerifiedDoctors = HOSPITAL_CONFIG.verifiedDoctors.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Medical Team Directory"
        title="Doctors &amp; Consultation Enquiries"
        description="Our directory is built to display verified physician profiles, qualifications, and OPD consultation schedules approved by hospital management."
        breadcrumbLabel="Doctors"
      />

      <section className="py-16 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {hasVerifiedDoctors ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {HOSPITAL_CONFIG.verifiedDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-8 sm:p-12 shadow-sm text-center space-y-6">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-soft-blue text-primary">
                <UserRoundCheck className="h-8 w-8" aria-hidden="true" />
              </div>

              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-soft-blue px-3.5 py-1 text-xs font-semibold text-primary">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Doctor Roster Pending Management Confirmation</span>
                </span>
                <h2 className="font-heading text-2xl font-bold text-navy sm:text-3xl">
                  Doctor &amp; Consultation Information
                </h2>
                <p className="text-base sm:text-lg leading-relaxed text-muted max-w-xl mx-auto">
                  {HOSPITAL_CONFIG.doctorsPendingNotice}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
                <Button href={HOSPITAL_CONFIG.phone.href} variant="primary" size="lg">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  <span>Call {HOSPITAL_CONFIG.phone.display}</span>
                </Button>
                <Button href="/appointment" variant="outline" size="lg">
                  <CalendarPlus className="h-5 w-5 text-primary" aria-hidden="true" />
                  <span>Request Consultation</span>
                </Button>
              </div>

              <p className="text-xs text-muted border-t border-line pt-5">
                Hospital management can populate verified doctor names, qualifications,
                specializations, and consultation timings via the central configuration file
                without modifying page layout.
              </p>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
