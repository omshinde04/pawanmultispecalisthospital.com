/**
 * Secure server-side enquiry delivery helper.
 * Supports Web3Forms or Formspree via environment variables.
 * Automatically falls back to clearly identified DEMO MODE when credentials are not configured.
 */

export async function deliverHospitalEnquiry({ type, payload }) {
  const provider = (process.env.ENQUIRY_PROVIDER || "").toLowerCase().trim();
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY;
  const formspreeEndpoint = process.env.FORMSPREE_ENDPOINT;

  const referenceId = `PMH-${Date.now().toString(36).toUpperCase()}`;

  if (provider === "web3forms" && web3FormsKey) {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3FormsKey,
        subject:
          type === "appointment"
            ? `Appointment Request: ${payload.fullName} (${payload.service})`
            : `Hospital Enquiry: ${payload.subject || payload.fullName}`,
        from_name: "Pawan Multispeciality Hospital Website",
        ...payload,
      }),
    });

    if (!response.ok) {
      throw new Error("Unable to deliver enquiry through Web3Forms.");
    }

    return {
      mode: "live",
      provider: "web3forms",
      referenceId,
    };
  }

  if (provider === "formspree" && formspreeEndpoint) {
    const response = await fetch(formspreeEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        enquiryType: type,
        ...payload,
      }),
    });

    if (!response.ok) {
      throw new Error("Unable to deliver enquiry through Formspree.");
    }

    return {
      mode: "live",
      provider: "formspree",
      referenceId,
    };
  }

  // Safe Demo Mode fallback: no credentials configured, no PII stored or invented email used.
  return {
    mode: "demo",
    provider: "demo-preview",
    referenceId,
  };
}
