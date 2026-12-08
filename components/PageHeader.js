import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  children,
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(21,154,156,0.10),_transparent_52%),radial-gradient(circle_at_bottom_left,_rgba(16,42,67,0.04),_transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs sm:text-sm text-muted">
          <Link href="/" className="hover:text-primary transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-muted/70" aria-hidden="true" />
          <span className="font-medium text-navy">{breadcrumbLabel || title}</span>
        </nav>

        <div className="max-w-3xl space-y-4 animate-fade-up">
          {eyebrow && (
            <span className="inline-flex items-center rounded-full bg-soft-blue px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              {eyebrow}
            </span>
          )}
          <h1 className="font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl lg:text-[42px] lg:leading-[1.15]">
            {title}
          </h1>
          {description && (
            <p className="text-base sm:text-lg leading-relaxed text-muted">
              {description}
            </p>
          )}
          {children && <div className="pt-2">{children}</div>}
        </div>
      </div>
    </section>
  );
}
