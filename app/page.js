import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarPlus, CheckCircle2, Info, Phone } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import Hero from "@/components/Hero";
import IconResolver from "@/components/IconResolver";
import ServiceCard from "@/components/ServiceCard";
import CTASection from "@/components/CTASection";
import MapSection from "@/components/MapSection";
import Button from "@/components/Button";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: `${HOSPITAL_CONFIG.name} | Multispeciality Hospital in Ghoti, Maharashtra`,
  description:
    "Discover Pawan Multispeciality Hospital on Station Road, Shramik Nagar, Ghoti, Ghoti Budruk, Maharashtra 422402. Call 092092 93148 or submit an appointment enquiry.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const hasVerifiedServices = HOSPITAL_CONFIG.verifiedServices.length > 0;

  return (
    <>
      {/* C. Full-width Hero Section */}
      <Hero />

      {/* D. Trust Section: "Healthcare Starts With Trust." */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center space-y-3 mb-12">
            <span className="inline-flex items-center rounded-full bg-soft-blue px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Patient Experience
            </span>
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
              Healthcare Starts With Trust.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Every detail of our digital front desk is structured to give patients and
              families in Ghoti clear, honest, and accessible hospital information.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOSPITAL_CONFIG.trustPillars.map((pillar, idx) => (
              <Reveal key={pillar.id} delay={idx * 75} className="h-full">
                <article
                  className="h-full rounded-2xl border border-line bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md space-y-4"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-soft-blue text-primary ring-1 ring-primary/10">
                    <IconResolver name={pillar.icon} className="h-6 w-6" />
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-heading text-lg font-bold text-navy">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* E. About Hospital Preview */}
      <section className="py-16 sm:py-24 bg-white border-y border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-line bg-surface shadow-[0_20px_50px_-15px_rgba(16,42,67,0.14)]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/about-hospital.jpg"
                    alt="Illustrative architectural exterior preview of a modern hospital building and landscaped entrance"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.02]"
                  />
                </div>
                <div className="border-t border-line bg-white/95 px-5 py-3 text-xs text-muted">
                  Illustrative campus photography — replace with approved hospital photos
                  prior to public launch.
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center rounded-full bg-soft-blue px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Serving Ghoti &amp; Surrounding Communities
              </span>
              <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
                About Pawan Multispeciality Hospital.
              </h2>
              <p className="text-base leading-relaxed text-muted">
                Situated at Station Road, Shramik Nagar in Ghoti Budruk,{" "}
                <strong className="font-semibold text-navy">
                  {HOSPITAL_CONFIG.name}
                </strong>{" "}
                provides a central point of contact for residents across Ghoti and nearby
                Igatpuri communities seeking consultation details and appointment
                assistance.
              </p>
              <p className="text-base leading-relaxed text-muted">
                Patients and families can connect directly with our hospital desk by
                telephone or submit an online appointment enquiry ahead of their visit to
                confirm available timings and services.
              </p>

              <ul className="space-y-2.5 text-sm text-navy">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Accessible Station Road address in Shramik Nagar, Ghoti</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Direct hospital telephone assistance on 092092 93148</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                  <span>Streamlined online appointment enquiry experience</span>
                </li>
              </ul>

              <div className="pt-2">
                <Button href="/about" variant="navy" size="md">
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Healthcare Services Section */}
      <section className="py-16 sm:py-24 bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center rounded-full bg-soft-blue px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Hospital Services &amp; Guidance
              </span>
              <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
                Healthcare Information, Made Accessible.
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Verified clinical departments are published here once confirmed by hospital
                management.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors shrink-0"
            >
              <span>View Services Page</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {!hasVerifiedServices && (
            <div className="rounded-2xl border border-primary/25 bg-white p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-blue text-primary">
                  <Info className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="space-y-1">
                  <p className="font-heading text-base font-bold text-navy">
                    Department Listing Confirmation
                  </p>
                  <p className="text-sm text-muted">
                    {HOSPITAL_CONFIG.servicesPendingNotice}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5 shrink-0">
                <Button href={HOSPITAL_CONFIG.phone.href} variant="outline" size="sm">
                  <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>Call {HOSPITAL_CONFIG.phone.display}</span>
                </Button>
                <Button href="/appointment" variant="primary" size="sm">
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire Online</span>
                </Button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {hasVerifiedServices
              ? HOSPITAL_CONFIG.verifiedServices.map((service, idx) => (
                  <Reveal key={service.id} delay={idx * 75} className="h-full">
                    <ServiceCard
                      title={service.title}
                      summary={service.summary}
                      icon={service.icon}
                      highlights={service.highlights}
                      actionHref={`/appointment?service=${encodeURIComponent(service.title)}`}
                      actionLabel="Request Appointment"
                    />
                  </Reveal>
                ))
              : HOSPITAL_CONFIG.serviceEnquiryPathways.map((pathway, idx) => (
                  <Reveal key={pathway.id} delay={idx * 75} className="h-full">
                    <ServiceCard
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
                          : "Submit Enquiry"
                      }
                    />
                  </Reveal>
                ))}
          </div>
        </div>
      </section>

      {/* G. Why Choose Us Section */}
      <section className="py-16 sm:py-24 bg-white border-t border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-28">
              <span className="inline-flex items-center rounded-full bg-soft-blue px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                Built For Clarity
              </span>
              <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">
                Designed Around Your Healthcare Journey.
              </h2>
              <p className="text-base leading-relaxed text-muted">
                From finding our Station Road address to requesting a callback from our
                hospital desk, every touchpoint keeps patient convenience first.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Button href="/appointment" variant="primary" size="md">
                  Book Appointment
                </Button>
                <Button href="/contact" variant="outline" size="md">
                  Contact Our Team
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
              {HOSPITAL_CONFIG.whyChooseUs.map((benefit, index) => (
                <Reveal key={benefit.id} delay={index * 75} className="h-full">
                  <article
                    className="h-full rounded-2xl border border-line bg-surface p-6 space-y-3 transition-all duration-300 hover:border-primary/35 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-primary shadow-xs border border-line">
                        <IconResolver name={benefit.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-heading text-xs font-bold text-primary/60">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-navy">
                      {benefit.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {benefit.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* H. Appointment CTA Banner */}
      <CTASection />

      {/* I. Location Section */}
      <MapSection />
    </>
  );
}
