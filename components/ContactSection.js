"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { HOSPITAL_CONFIG } from "@/lib/hospital";
import { validateContactPayload } from "@/lib/validation";
import { trackCtaClick } from "@/lib/analytics";
import Button from "./Button";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    subject: "General Hospital Enquiry",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [serverError, setServerError] = useState("");
  const [result, setResult] = useState(null);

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

    const validation = validateContactPayload(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      setStatus("error");
      setServerError("Please review the highlighted fields below.");
      return;
    }

    setStatus("submitting");
    trackCtaClick("contact_form_submit");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        setStatus("error");
        setErrors(data.errors || {});
        setServerError(
          data.message || "Unable to submit your enquiry. Please call 092092 93148."
        );
        return;
      }

      setStatus("success");
      setResult(data);
      setErrors({});
    } catch {
      setStatus("error");
      setServerError("Network error. Please call 092092 93148 directly.");
    }
  };

  if (status === "success" && result) {
    const isDemo = result.mode === "demo";
    return (
      <div
        className="rounded-3xl border border-line bg-white p-7 sm:p-9 shadow-sm space-y-5"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-success/10 text-success">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-heading text-2xl font-bold text-navy">
              {isDemo ? "Enquiry Preview Validated" : "Message Received"}
            </h2>
            <p className="text-sm text-muted">
              Reference: <span className="font-mono font-semibold">{result.referenceId}</span>
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-primary/20 bg-soft-blue/60 p-4 text-sm text-navy flex items-start gap-3">
          <Info className="h-5 w-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>{result.message}</p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setFormData({
              fullName: "",
              mobile: "",
              email: "",
              subject: "General Hospital Enquiry",
              message: "",
            });
            setStatus("idle");
            setResult(null);
          }}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-line bg-white p-5 sm:p-9 shadow-sm space-y-5"
    >
      <div className="space-y-1.5 border-b border-line pb-4">
        <h2 className="font-heading text-2xl font-bold text-navy">
          Send a General Enquiry
        </h2>
        <p className="text-sm text-muted">
          Reach out for hospital location guidance, consultation hours, or general questions.
        </p>
      </div>

      {status === "error" && serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-navy mb-1.5">
            Your Name <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-name"
            name="fullName"
            type="text"
            required
            placeholder="Full name"
            value={formData.fullName}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.fullName)}
            className="w-full rounded-xl border border-line bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-mobile" className="block text-sm font-semibold text-navy mb-1.5">
            Mobile Number <span className="text-red-600">*</span>
          </label>
          <input
            id="contact-mobile"
            name="mobile"
            type="tel"
            required
            placeholder="10-digit mobile number"
            value={formData.mobile}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.mobile)}
            className="w-full rounded-xl border border-line bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.mobile && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.mobile}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-navy mb-1.5">
            Email <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="name@example.com"
            value={formData.email}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.email)}
            className="w-full rounded-xl border border-line bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-semibold text-navy mb-1.5">
            Enquiry Topic
          </label>
          <select
            id="contact-subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            disabled={status === "submitting"}
            className="w-full rounded-xl border border-line bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="General Hospital Enquiry">General Hospital Enquiry</option>
            <option value="Department / Service Information">
              Department / Service Information
            </option>
            <option value="Doctor Consultation Availability">
              Doctor Consultation Availability
            </option>
            <option value="Location & Visiting Hours">Location &amp; Visiting Hours</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="block text-sm font-semibold text-navy mb-1.5">
            Message <span className="text-red-600">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            required
            maxLength={800}
            placeholder="How can our hospital team assist you? Please avoid sharing sensitive medical details."
            value={formData.message}
            onChange={handleChange}
            disabled={status === "submitting"}
            aria-invalid={Boolean(errors.message)}
            className="w-full rounded-xl border border-line bg-surface/50 px-4 py-3 text-base sm:text-sm text-ink focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          {errors.message && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.message}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-muted">
          Prefer to speak directly? Call{" "}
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
          size="md"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Contact Our Team</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
