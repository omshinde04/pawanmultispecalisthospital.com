"use client";

import { useState } from "react";
import {
  AlertCircle,
  CalendarPlus,
  CheckCircle2,
  Info,
  Loader2,
  Phone,
  ShieldAlert,
} from "lucide-react";
import {
  HOSPITAL_CONFIG,
  getAppointmentServiceOptions,
} from "@/lib/hospital";
import {
  getTodayLocalDateString,
  validateAppointmentPayload,
} from "@/lib/validation";
import { trackCtaClick } from "@/lib/analytics";
import Button from "./Button";

export default function AppointmentForm({ initialService = "" }) {
  const serviceOptions = getAppointmentServiceOptions();
  const defaultService = serviceOptions.includes(initialService)
    ? initialService
    : HOSPITAL_CONFIG.appointmentDefaultOption;

  const minDate = getTodayLocalDateString();

  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    service: defaultService,
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverResponse, setServerResponse] = useState(null);
  const [serverError, setServerError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (serverError) setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");

    const validation = validateAppointmentPayload(formData, serviceOptions);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatus("error");
      setServerError("Please correct the highlighted fields below.");
      return;
    }

    setStatus("submitting");
    trackCtaClick("appointment_form_submit", { service: formData.service });

    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        setStatus("error");
        setErrors(data.errors || {});
        setServerError(
          data.message ||
            "Unable to submit your request right now. Please call 092092 93148."
        );
        return;
      }

      setStatus("success");
      setServerResponse(data);
      setErrors({});
    } catch {
      setStatus("error");
      setServerError(
        "A network error occurred. Please check your connection or call 092092 93148."
      );
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      mobile: "",
      email: "",
      service: defaultService,
      preferredDate: "",
      preferredTime: "",
      message: "",
    });
    setErrors({});
    setServerError("");
    setServerResponse(null);
    setStatus("idle");
  };

  if (status === "success" && serverResponse) {
    const isDemo = serverResponse.mode === "demo";

    return (
      <div
        className="rounded-3xl border border-line bg-white p-7 sm:p-10 shadow-sm space-y-6 animate-fade-up"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-success/10 text-success">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </span>
          <div className="space-y-1.5">
            <span className="inline-flex items-center rounded-full bg-soft-blue px-3 py-0.5 text-xs font-semibold text-primary">
              {isDemo ? "Demo Interaction Completed" : "Appointment Request Received"}
            </span>
            <h2 className="font-heading text-2xl font-bold text-navy">
              {isDemo
                ? "Appointment Enquiry Preview Validated"
                : "Thank You — Enquiry Submitted"}
            </h2>
            <p className="text-sm text-muted">
              Reference ID:{" "}
              <span className="font-mono font-semibold text-navy">
                {serverResponse.referenceId}
              </span>
            </p>
          </div>
        </div>

        <div
          className={`rounded-2xl border p-4 text-sm leading-relaxed ${
            isDemo
              ? "border-primary/25 bg-soft-blue/70 text-navy"
              : "border-success/25 bg-success/5 text-ink"
          }`}
        >
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <p className="font-semibold">
                {isDemo
                  ? "Preview Mode Notice (Hospital Presentation Demo)"
                  : "What Happens Next"}
              </p>
              <p className="text-muted">
                {serverResponse.message}
              </p>
              {isDemo && (
                <p className="text-xs text-muted">
                  To book an actual visit today, please call{" "}
                  <a
                    href={HOSPITAL_CONFIG.phone.href}
                    className="font-semibold text-primary underline"
                  >
                    {HOSPITAL_CONFIG.phone.display}
                  </a>{" "}
                  directly. No personal information was stored in your browser.
                </p>
              )}
            </div>
          </div>
        </div>

        {serverResponse.summary && (
          <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-line bg-surface p-5 sm:grid-cols-3 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                Selected Option
              </dt>
              <dd className="mt-1 font-semibold text-navy">
                {serverResponse.summary.service}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                Preferred Date
              </dt>
              <dd className="mt-1 font-semibold text-navy">
                {serverResponse.summary.preferredDate}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                Preferred Time
              </dt>
              <dd className="mt-1 font-semibold text-navy">
                {serverResponse.summary.preferredTime}
              </dd>
            </div>
          </dl>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button type="button" variant="outline" size="md" onClick={handleReset}>
            Submit Another Enquiry
          </Button>
          <Button href={HOSPITAL_CONFIG.phone.href} variant="primary" size="md">
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {HOSPITAL_CONFIG.phone.display}</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-line bg-white p-5 sm:p-9 shadow-sm space-y-6"
    >
      <div className="space-y-2 border-b border-line pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-2xl font-bold text-navy">
            Appointment Request Form
          </h2>
          <span className="inline-flex items-center rounded-full bg-soft-blue px-3 py-1 text-xs font-semibold text-primary">
            Enquiry Only • Not Instant Confirmation
          </span>
        </div>
        <p className="text-sm text-muted">
          Submit your preferred date and contact details. Our hospital team will follow up
          to confirm doctor and consultation availability.
        </p>
      </div>

      {status === "error" && serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* 1. Patient Full Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="appt-fullName"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Patient Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="Enter patient's full name"
            value={formData.fullName}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "appt-fullName-error" : undefined}
            className={`w-full rounded-xl border bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
              errors.fullName
                ? "border-red-400 focus:ring-red-200"
                : "border-line focus:border-primary focus:ring-primary/20"
            }`}
          />
          {errors.fullName && (
            <p id="appt-fullName-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* 2. Mobile Number */}
        <div>
          <label
            htmlFor="appt-mobile"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Mobile Number (India) <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-mobile"
            name="mobile"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="e.g., 9876543210"
            value={formData.mobile}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? "appt-mobile-error" : undefined}
            className={`w-full rounded-xl border bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
              errors.mobile
                ? "border-red-400 focus:ring-red-200"
                : "border-line focus:border-primary focus:ring-primary/20"
            }`}
          />
          {errors.mobile && (
            <p id="appt-mobile-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.mobile}
            </p>
          )}
        </div>

        {/* 3. Email Address */}
        <div>
          <label
            htmlFor="appt-email"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Email Address <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <input
            id="appt-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "appt-email-error" : undefined}
            className={`w-full rounded-xl border bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-red-400 focus:ring-red-200"
                : "border-line focus:border-primary focus:ring-primary/20"
            }`}
          />
          {errors.email && (
            <p id="appt-email-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </div>

        {/* 4. Department / Service */}
        <div className="sm:col-span-2">
          <label
            htmlFor="appt-service"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Department / Service <span className="text-red-600">*</span>
          </label>
          <select
            id="appt-service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "appt-service-error" : undefined}
            className={`w-full rounded-xl border bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
              errors.service
                ? "border-red-400 focus:ring-red-200"
                : "border-line focus:border-primary focus:ring-primary/20"
            }`}
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-muted">
            Verified hospital departments appear here as confirmed by management. Select
            &ldquo;{HOSPITAL_CONFIG.appointmentDefaultOption}&rdquo; for reception guidance.
          </p>
          {errors.service && (
            <p id="appt-service-error" className="mt-1 text-xs font-medium text-red-600">
              {errors.service}
            </p>
          )}
        </div>

        {/* 5. Preferred Date */}
        <div>
          <label
            htmlFor="appt-date"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Preferred Appointment Date <span className="text-red-600">*</span>
          </label>
          <input
            id="appt-date"
            name="preferredDate"
            type="date"
            required
            min={minDate}
            value={formData.preferredDate}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.preferredDate)}
            aria-describedby={errors.preferredDate ? "appt-date-error" : undefined}
            className={`w-full rounded-xl border bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
              errors.preferredDate
                ? "border-red-400 focus:ring-red-200"
                : "border-line focus:border-primary focus:ring-primary/20"
            }`}
          />
          {errors.preferredDate && (
            <p id="appt-date-error" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.preferredDate}
            </p>
          )}
        </div>

        {/* 6. Preferred Time */}
        <div>
          <label
            htmlFor="appt-time"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Preferred Time <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <select
            id="appt-time"
            name="preferredTime"
            value={formData.preferredTime}
            onChange={handleChange}
            disabled={status === "submitting"}
            className="w-full rounded-xl border border-line bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink transition-colors focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="">Select preferred time slot</option>
            {HOSPITAL_CONFIG.preferredTimeSlots.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        {/* 7. Message */}
        <div className="sm:col-span-2">
          <label
            htmlFor="appt-message"
            className="block text-sm font-semibold text-navy mb-1.5"
          >
            Enquiry Note <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <textarea
            id="appt-message"
            name="message"
            rows={3}
            maxLength={600}
            placeholder="Share general scheduling preferences or questions for our reception team."
            value={formData.message}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.message)}
            aria-describedby="appt-message-warning"
            className={`w-full rounded-xl border bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/70 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
              errors.message
                ? "border-red-400 focus:ring-red-200"
                : "border-line focus:border-primary focus:ring-primary/20"
            }`}
          />
          <div
            id="appt-message-warning"
            className="mt-2 flex items-start gap-2 rounded-xl bg-amber-50/90 border border-amber-200/80 px-3.5 py-2.5 text-xs text-amber-950"
          >
            <ShieldAlert className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Medical Privacy Reminder:</strong> Do not submit sensitive medical
              information, clinical diagnoses, or test reports in this form.
            </span>
          </div>
          {errors.message && (
            <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
          )}
        </div>
      </div>

      {/* Privacy Notice & Submit */}
      <div className="space-y-4 border-t border-line pt-5">
        <p className="text-xs leading-relaxed text-muted">
          <strong>Enquiry Notice:</strong> Submitting this form sends an appointment
          enquiry only and does not create a confirmed medical booking. No personal data is
          saved to browser storage. For urgent care or immediate scheduling questions, call{" "}
          <a
            href={HOSPITAL_CONFIG.phone.href}
            className="font-semibold text-primary hover:underline"
          >
            {HOSPITAL_CONFIG.phone.display}
          </a>
          .
        </p>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
              <span>Submitting Request...</span>
            </>
          ) : (
            <>
              <CalendarPlus className="h-5 w-5" aria-hidden="true" />
              <span>Request Appointment</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
