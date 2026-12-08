import Link from "next/link";
import { ArrowRight } from "lucide-react";
import IconResolver from "./IconResolver";

export default function ServiceCard({
  title,
  summary,
  icon = "Stethoscope",
  highlights = [],
  actionHref = "/appointment",
  actionLabel = "Enquire Now",
}) {
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-line bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-14px_rgba(16,42,67,0.14)]">
      {/* Subtle top hover accent line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-primary to-secondary scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"
      />

      <div className="space-y-4">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-soft-blue text-primary ring-1 ring-primary/10 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-105">
          <IconResolver name={icon} className="h-6 w-6" />
        </div>

        <div className="space-y-2">
          <h3 className="font-heading text-lg font-bold text-navy group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-muted">{summary}</p>
        </div>

        {highlights.length > 0 && (
          <ul className="space-y-1.5 pt-1 text-xs text-ink/80">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-secondary shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {actionHref && (
        <div className="mt-6 border-t border-line/70 pt-4">
          <Link
            href={actionHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            <span>{actionLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </article>
  );
}
