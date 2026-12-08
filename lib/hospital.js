/**
 * Central editable configuration for Pawan Multispeciality Hospital.
 *
 * MANAGEMENT GUIDE:
 * - Update `verifiedServices` when hospital management confirms active departments.
 * - Update `verifiedDoctors` when doctor profiles, qualifications, and timings are approved.
 * - Replace illustrative facility photography in `public/images/` with approved hospital photos before launch.
 */

export const HOSPITAL_CONFIG = {
  name: "Pawan Multispeciality Hospital",
  shortName: "Pawan Hospital",
  tagline: "Compassionate, Accessible Healthcare in Ghoti",
  description:
    "Pawan Multispeciality Hospital on Station Road, Shramik Nagar, Ghoti offers an accessible healthcare point of contact for patients and families across Ghoti Budruk and Igatpuri taluka.",

  address: {
    street: "Station Rd, Shramik Nagar",
    locality: "Ghoti, Ghoti Budruk",
    district: "Nashik",
    state: "Maharashtra",
    postalCode: "422402",
    country: "India",
    full: "Station Rd, Shramik Nagar, Ghoti, Ghoti Budruk, Maharashtra 422402, India",
    short: "Station Rd, Shramik Nagar, Ghoti, Maharashtra 422402",
  },

  phone: {
    display: "092092 93148",
    href: "tel:+919209293148",
    international: "+91 92092 93148",
  },

  website: {
    display: "pawanmultispecialityhospital.in",
    intendedUrl: "https://pawanmultispecialityhospital.in",
  },

  hours: {
    announcementText: "Here for your healthcare needs, 24 hours a day.",
    announcementNote: "Listed as open 24 hours — subject to hospital confirmation",
    proposedSchedule: "Open 24 Hours (Listed availability — please call to confirm specific consultation timings)",
    isConfirmedByManagement: false,
  },

  map: {
    searchQuery:
      "Pawan Multispeciality Hospital, Station Rd, Shramik Nagar, Ghoti, Ghoti Budruk, Maharashtra 422402",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Station+Rd%2C+Shramik+Nagar%2C+Ghoti%2C+Ghoti+Budruk%2C+Maharashtra+422402",
    openStreetMapUrl:
      "https://www.openstreetmap.org/search?query=Station+Rd%2C+Shramik+Nagar%2C+Ghoti%2C+Ghoti+Budruk%2C+Maharashtra+422402",
    embedUrl:
      "https://maps.google.com/maps?q=Station+Rd,+Shramik+Nagar,+Ghoti,+Ghoti+Budruk,+Maharashtra+422402&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },

  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Doctors", href: "/doctors" },
    { label: "Facilities", href: "/facilities" },
    { label: "Contact", href: "/contact" },
  ],

  trustPillars: [
    {
      id: "patient-focused",
      title: "Patient-Focused Approach",
      description:
        "Clear communication, respectful guidance, and supportive reception coordination designed around patient comfort.",
      icon: "HeartHandshake",
    },
    {
      id: "convenient-location",
      title: "Convenient Ghoti Location",
      description:
        "Situated on Station Road in Shramik Nagar for straightforward access from Ghoti Budruk and nearby areas.",
      icon: "MapPin",
    },
    {
      id: "direct-contact",
      title: "Direct Hospital Contact",
      description:
        "Reach our reception desk directly by phone to ask about consultation availability, directions, or services.",
      icon: "PhoneCall",
    },
    {
      id: "accessible-enquiries",
      title: "Accessible Appointment Enquiries",
      description:
        "Submit a quick appointment request online at your convenience, with follow-up coordination by our hospital team.",
      icon: "CalendarCheck2",
    },
  ],

  whyChooseUs: [
    {
      id: "location",
      title: "Convenient Location in Ghoti",
      description:
        "Located at Station Rd, Shramik Nagar, Ghoti Budruk, making local travel straightforward for patients and accompanying family members.",
      icon: "Navigation",
    },
    {
      id: "direct-line",
      title: "Direct Hospital Contact",
      description:
        "Speak directly with our hospital contact line at 092092 93148 without navigating complicated automated menus.",
      icon: "Phone",
    },
    {
      id: "easy-enquiries",
      title: "Easy Appointment Enquiries",
      description:
        "Request a preferred appointment date and time slot online in under a minute from mobile or desktop.",
      icon: "Clock",
    },
    {
      id: "clear-info",
      title: "Clear Service Information",
      description:
        "Transparent communication so you can confirm active departments, consultation schedules, and visitor guidance prior to arrival.",
      icon: "FileCheck2",
    },
  ],

  /**
   * VERIFIED SERVICES REGISTRY
   * Populate this array ONLY with departments and services confirmed by hospital management.
   * Example entry:
   * {
   *   id: "general-medicine",
   *   title: "General Medicine",
   *   summary: "Primary adult medical consultations and routine health evaluations.",
   *   icon: "Stethoscope",
   *   highlights: ["Outpatient consultations", "Follow-up care"],
   * }
   */
  verifiedServices: [],

  servicesPendingNotice:
    "Contact our hospital team to learn about available departments and healthcare services.",

  serviceEnquiryPathways: [
    {
      id: "department-confirmation",
      title: "Department & Care Enquiries",
      description:
        "Call our team to confirm which medical departments and outpatient consultations are currently open for scheduling.",
      icon: "Stethoscope",
    },
    {
      id: "appointment-coordination",
      title: "Consultation Scheduling Support",
      description:
        "Submit your preferred date and contact details so our staff can assist with confirming a suitable consultation time.",
      icon: "CalendarClock",
    },
    {
      id: "visit-guidance",
      title: "Pre-Visit Guidance",
      description:
        "Verify hospital timings, arrival instructions, and location directions before travelling from Ghoti or nearby towns.",
      icon: "Compass",
    },
    {
      id: "direct-assistance",
      title: "Direct Telephone Desk",
      description:
        "Connect immediately on 092092 93148 for timely clarification on hospital services and general enquiries.",
      icon: "PhoneForwarded",
    },
  ],

  /**
   * VERIFIED DOCTORS REGISTRY
   * Populate this array ONLY with confirmed doctor profiles approved by hospital management.
   * Example entry:
   * {
   *   id: "dr-name",
   *   name: "Dr. Full Name",
   *   qualification: "MBBS, MD",
   *   specialization: "Confirmed Specialty",
   *   availability: "Mon - Sat, 10:00 AM - 2:00 PM",
   *   image: "/images/doctors/dr-name.jpg",
   * }
   */
  verifiedDoctors: [],

  doctorsPendingNotice:
    "Our hospital team can assist you with information about available doctors and consultations. Please contact us for details.",

  /**
   * ILLUSTRATIVE FACILITIES GALLERY
   * Note: Images below are illustrative architectural previews for demo presentation.
   * Replace with hospital-approved facility photographs before production launch.
   */
  illustrativeFacilities: [
    {
      id: "patient-reception",
      title: "Reception & Patient Helpdesk",
      description:
        "Illustrative preview of a calm, organized reception and enquiry desk designed to welcome patients and families upon arrival.",
      image: "/images/facility-reception.jpg",
      alt: "Illustrative preview of a modern hospital reception and patient waiting lounge with natural daylight",
      isIllustrative: true,
    },
    {
      id: "consultation-environment",
      title: "Outpatient Consultation Space",
      description:
        "Illustrative preview of a private, sunlit consultation environment structured for comfortable doctor-patient conversations.",
      image: "/images/facility-consultation.jpg",
      alt: "Illustrative preview of a clean, sunlit hospital outpatient consultation room",
      isIllustrative: true,
    },
    {
      id: "campus-entrance",
      title: "Hospital Entrance & Accessibility",
      description:
        "Illustrative preview of an accessible hospital entrance and drop-off zone situated for convenient patient arrival.",
      image: "/images/about-hospital.jpg",
      alt: "Illustrative preview of a modern hospital exterior entrance portico with greenery",
      isIllustrative: true,
    },
  ],

  appointmentDefaultOption: "Not sure / Need assistance",

  preferredTimeSlots: [
    "Morning (9:00 AM – 12:00 PM)",
    "Afternoon (12:00 PM – 4:00 PM)",
    "Evening (4:00 PM – 8:00 PM)",
    "Any convenient time",
  ],
};

export function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/\/$/, "")}`;
  }
  return HOSPITAL_CONFIG.website.intendedUrl;
}

export function getAppointmentServiceOptions() {
  const verifiedTitles = HOSPITAL_CONFIG.verifiedServices.map((s) => s.title);
  return [...verifiedTitles, HOSPITAL_CONFIG.appointmentDefaultOption];
}
