/**
 * Shared validation helpers for appointment and contact enquiry forms.
 * Used identically on client forms and API route handlers.
 */

export function getTodayLocalDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function normalizeIndianMobile(rawValue) {
  if (typeof rawValue !== "string") return "";
  const digits = rawValue.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(rawValue) {
  const normalized = normalizeIndianMobile(rawValue);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function isValidEmail(email) {
  if (!email || !email.trim()) return true; // Optional unless required by specific form
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function isPastDate(dateStr) {
  if (!dateStr) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return true;
  const today = getTodayLocalDateString();
  return dateStr < today;
}

export function validateAppointmentPayload(payload, allowedServices) {
  const errors = {};
  const fullName = (payload?.fullName || "").trim();
  const mobile = (payload?.mobile || "").trim();
  const email = (payload?.email || "").trim();
  const service = (payload?.service || "").trim();
  const preferredDate = (payload?.preferredDate || "").trim();
  const preferredTime = (payload?.preferredTime || "").trim();
  const message = (payload?.message || "").trim();

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter the patient's full name (at least 2 characters).";
  } else if (fullName.length > 100) {
    errors.fullName = "Name must be 100 characters or fewer.";
  }

  if (!mobile) {
    errors.mobile = "Please enter a 10-digit Indian mobile number.";
  } else if (!isValidIndianMobile(mobile)) {
    errors.mobile =
      "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
  }

  if (email && !isValidEmail(email)) {
    errors.email = "Please enter a valid email address or leave this field blank.";
  }

  if (!service || (Array.isArray(allowedServices) && !allowedServices.includes(service))) {
    errors.service = "Please select a valid option from the list.";
  }

  if (!preferredDate) {
    errors.preferredDate = "Please select a preferred appointment date.";
  } else if (isPastDate(preferredDate)) {
    errors.preferredDate = "Please select today or a future date.";
  }

  if (message.length > 600) {
    errors.message = "Message must be 600 characters or fewer.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      mobile: normalizeIndianMobile(mobile),
      email,
      service,
      preferredDate,
      preferredTime,
      message,
    },
  };
}

export function validateContactPayload(payload) {
  const errors = {};
  const fullName = (payload?.fullName || "").trim();
  const mobile = (payload?.mobile || "").trim();
  const email = (payload?.email || "").trim();
  const subject = (payload?.subject || "").trim();
  const message = (payload?.message || "").trim();

  if (!fullName || fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!mobile) {
    errors.mobile = "Please enter your mobile number.";
  } else if (!isValidIndianMobile(mobile)) {
    errors.mobile = "Enter a valid 10-digit Indian mobile number.";
  }

  if (email && !isValidEmail(email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!message || message.length < 10) {
    errors.message = "Please enter your enquiry message (at least 10 characters).";
  } else if (message.length > 800) {
    errors.message = "Message must be 800 characters or fewer.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      fullName,
      mobile: normalizeIndianMobile(mobile),
      email,
      subject: subject || "General Hospital Enquiry",
      message,
    },
  };
}
