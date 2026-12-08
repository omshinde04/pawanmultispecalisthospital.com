"use client";

import Link from "next/link";
import { trackCtaClick } from "@/lib/analytics";

const VARIANTS = {
  primary:
    "bg-primary text-white hover:bg-primary-dark shadow-sm hover:shadow-md border border-transparent",
  navy: "bg-navy text-white hover:bg-[#173a5c] shadow-sm hover:shadow-md border border-transparent",
  outline:
    "bg-white text-navy border border-line hover:border-primary hover:text-primary hover:bg-soft-blue/40",
  outlineLight:
    "bg-transparent text-white border border-white/35 hover:bg-white/10 hover:border-white/70",
  white:
    "bg-white text-navy hover:bg-soft-blue shadow-sm border border-transparent",
  ghost: "bg-transparent text-primary hover:bg-soft-blue/70 border border-transparent",
};

const SIZES = {
  sm: "px-4 py-2 text-sm min-h-[40px]",
  md: "px-5 py-2.5 text-sm sm:text-[15px] min-h-[44px]",
  lg: "px-6 py-3.5 text-base min-h-[48px]",
};

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  trackEvent,
  trackProps,
  onClick,
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold text-center transition-all duration-200 active:scale-[0.985] disabled:opacity-60 disabled:pointer-events-none whitespace-normal sm:whitespace-nowrap";
  const classes = `${baseClasses} ${VARIANTS[variant] || VARIANTS.primary} ${
    SIZES[size] || SIZES.md
  } ${className}`;

  const handleClick = (e) => {
    if (trackEvent) {
      trackCtaClick(trackEvent, trackProps);
    }
    if (onClick) {
      onClick(e);
    }
  };

  if (href) {
    const isNativeScheme =
      external ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:") ||
      href.startsWith("http://") ||
      href.startsWith("https://");

    if (isNativeScheme) {
      return (
        <a
          href={href}
          className={classes}
          onClick={handleClick}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          {...props}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} onClick={handleClick} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={handleClick} {...props}>
      {children}
    </button>
  );
}
