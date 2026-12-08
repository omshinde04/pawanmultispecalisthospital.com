import Link from "next/link";
import { HOSPITAL_CONFIG } from "@/lib/hospital";

export default function Logo({ variant = "dark", href = "/" }) {
  const isLight = variant === "light";

  const content = (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 group min-w-0">
      <span className="relative flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-navy shadow-sm ring-1 ring-secondary/30 transition-transform duration-200 group-hover:scale-[1.03]">
        <svg
          width="40"
          height="40"
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="h-9 w-9 sm:h-10 sm:w-10"
        >
          <rect width="44" height="44" rx="12" fill={isLight ? "#0F2942" : "#102A43"} />
          <rect
            x="1.5"
            y="1.5"
            width="41"
            height="41"
            rx="10.5"
            stroke="#159A9C"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <path
            d="M18.5 11.5C18.5 10.6716 19.1716 10 20 10H24C24.8284 10 25.5 10.6716 25.5 11.5V18.5H32.5C33.3284 18.5 34 19.1716 34 20V24C34 24.8284 33.3284 25.5 32.5 25.5H25.5V32.5C25.5 33.3284 24.8284 34 24 34H20C19.1716 34 18.5 33.3284 18.5 32.5V25.5H11.5C10.6716 25.5 10 24.8284 10 24V20C10 19.1716 10.6716 18.5 11.5 18.5H18.5V11.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M13 22H18.2L20.1 18.4L22.6 25.6L24.9 21.2L26.3 22H31"
            stroke="#087E8B"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight min-w-0">
        <span
          className={`font-heading text-[13.5px] min-[390px]:text-[15px] sm:text-base font-bold tracking-tight truncate ${
            isLight ? "text-white" : "text-navy"
          }`}
        >
          {HOSPITAL_CONFIG.name}
        </span>
        <span
          className={`text-[10px] sm:text-[11px] font-medium tracking-wide uppercase ${
            isLight ? "text-soft-blue/80" : "text-primary"
          }`}
        >
          Ghoti, Maharashtra
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center rounded-lg focus-visible:outline-primary">
      {content}
    </Link>
  );
}
