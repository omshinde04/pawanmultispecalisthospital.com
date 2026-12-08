import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { HOSPITAL_CONFIG, getSiteUrl } from "@/lib/hospital";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileActions from "@/components/MobileActions";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${HOSPITAL_CONFIG.name} | Hospital in Ghoti, Nashik`,
    template: `%s | ${HOSPITAL_CONFIG.name}`,
  },
  description:
    "Pawan Multispeciality Hospital on Station Road, Shramik Nagar, Ghoti, Ghoti Budruk, Maharashtra 422402. Call 092092 93148 or submit an appointment enquiry online.",
  keywords: [
    "Pawan Multispeciality Hospital",
    "Hospital in Ghoti",
    "Multispeciality hospital in Ghoti",
    "Hospital near Igatpuri",
    "Hospital in Ghoti Budruk",
    "Healthcare in Ghoti Nashik",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: HOSPITAL_CONFIG.name,
    title: `${HOSPITAL_CONFIG.name} | Healthcare in Ghoti, Maharashtra`,
    description:
      "Connect with Pawan Multispeciality Hospital at Station Rd, Shramik Nagar, Ghoti, Maharashtra 422402 for hospital information and appointment enquiries.",
    images: [
      {
        url: "/images/hero-hospital.jpg",
        width: 1200,
        height: 675,
        alt: `${HOSPITAL_CONFIG.name} reception and care environment`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${HOSPITAL_CONFIG.name} | Ghoti, Maharashtra`,
    description:
      "Visit Pawan Multispeciality Hospital on Station Road, Ghoti or call 092092 93148 for appointment enquiries.",
    images: ["/images/hero-hospital.jpg"],
  },
};

export default function RootLayout({ children }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Hospital",
    name: HOSPITAL_CONFIG.name,
    url: siteUrl,
    telephone: HOSPITAL_CONFIG.phone.international,
    image: `${siteUrl}/images/hero-hospital.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: HOSPITAL_CONFIG.address.street,
      addressLocality: "Ghoti Budruk",
      addressRegion: "MH",
      postalCode: HOSPITAL_CONFIG.address.postalCode,
      addressCountry: "IN",
    },
  };

  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  return (
    <html
      lang="en-IN"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <MobileActions />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        {plausibleDomain && (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
