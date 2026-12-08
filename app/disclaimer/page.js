import { HOSPITAL_CONFIG } from "@/lib/hospital";
import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";

export const metadata = {
  title: "Website Disclaimer",
  description:
    "Website disclaimer and verification notice for Pawan Multispeciality Hospital, Ghoti.",
  alternates: {
    canonical: "/disclaimer",
  },
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Information Notice"
        title="Website Disclaimer"
        description="Important notes regarding medical advice, appointment enquiries, and hospital information verification."
        breadcrumbLabel="Disclaimer"
      />

      <section className="py-14 sm:py-20 bg-surface">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-line bg-white p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-muted">
            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-navy">
                1. No Online Medical Advice
              </h2>
              <p>
                Content published on this website is provided for general informational and
                hospital contact purposes only. Nothing on this site constitutes medical
                advice, diagnosis, or treatment recommendations.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-navy">
                2. Appointment Enquiries Only
              </h2>
              <p>
                Submitting the online appointment form constitutes an enquiry request and
                does not guarantee or confirm a consultation slot until verified by
                hospital staff.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-navy">
                3. Management Verification &amp; Illustrative Preview Media
              </h2>
              <p>
                Clinical departments, doctor directories, opening hours, and facility
                photographs are structured for management confirmation prior to official
                launch. Illustrative architectural photographs are clearly marked for
                replacement with hospital-approved photography.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-navy">
                4. Confirming Hospital Details
              </h2>
              <p>
                To confirm current consultation schedules, available services, or visiting
                instructions at {HOSPITAL_CONFIG.name}, please call{" "}
                <a
                  href={HOSPITAL_CONFIG.phone.href}
                  className="font-semibold text-primary hover:underline"
                >
                  {HOSPITAL_CONFIG.phone.display}
                </a>
                .
              </p>
            </div>

            <div className="pt-4 border-t border-line">
              <Button href="/" variant="outline" size="sm">
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
