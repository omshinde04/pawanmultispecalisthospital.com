import { HOSPITAL_CONFIG } from "@/lib/hospital";
import PageHeader from "@/components/PageHeader";
import Button from "@/components/Button";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for appointment and contact enquiries on the Pawan Multispeciality Hospital website.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Patient Data &amp; Privacy"
        title="Privacy Policy"
        description="How enquiry information submitted through this website is handled."
        breadcrumbLabel="Privacy Policy"
      />

      <section className="py-14 sm:py-20 bg-surface">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-line bg-white p-7 sm:p-10 space-y-6 text-sm sm:text-base leading-relaxed text-muted">
            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-navy">
                1. Purpose of Information Collection
              </h2>
              <p>
                Forms on the {HOSPITAL_CONFIG.name} website are intended strictly for
                appointment requests and general administrative enquiries (such as asking
                about consultation availability, hospital timings, or directions).
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-navy">
                2. Sensitive Medical Information
              </h2>
              <p>
                Visitors are advised not to submit confidential medical records, diagnostic
                reports, or sensitive health details through web enquiry forms. Clinical
                discussions should take place directly with healthcare professionals at the
                hospital.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-navy">
                3. Browser Storage &amp; Demo Mode
              </h2>
              <p>
                This website does not store patient personal information in browser local
                storage or expose submitted details publicly. When previewed in Demo Mode
                (prior to connecting hospital-approved email delivery credentials), form
                submissions are validated on the server without transmitting live bookings.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-xl font-bold text-navy">
                4. Direct Contact
              </h2>
              <p>
                For questions regarding patient enquiries, please call{" "}
                <a
                  href={HOSPITAL_CONFIG.phone.href}
                  className="font-semibold text-primary hover:underline"
                >
                  {HOSPITAL_CONFIG.phone.display}
                </a>{" "}
                or visit {HOSPITAL_CONFIG.address.full}.
              </p>
            </div>

            <div className="pt-4 border-t border-line">
              <Button href="/contact" variant="outline" size="sm">
                Return to Contact Page
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
