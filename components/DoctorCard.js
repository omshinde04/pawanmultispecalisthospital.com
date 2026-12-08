import Image from "next/image";
import { CalendarPlus, Clock, GraduationCap, UserRound } from "lucide-react";
import Button from "./Button";

/**
 * Reusable Doctor Profile Card ready for verified hospital doctor records.
 */
export default function DoctorCard({ doctor }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-md">
      <div className="relative aspect-[4/3] w-full bg-soft-blue flex items-center justify-center overflow-hidden">
        {doctor.image ? (
          <Image
            src={doctor.image}
            alt={`${doctor.name} — ${doctor.specialization}`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        ) : (
          <UserRound className="h-16 w-16 text-primary/40" aria-hidden="true" />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
        <div className="space-y-2">
          <span className="inline-flex items-center rounded-full bg-soft-blue px-3 py-1 text-xs font-semibold text-primary">
            {doctor.specialization}
          </span>
          <h3 className="font-heading text-xl font-bold text-navy">{doctor.name}</h3>

          <div className="flex items-start gap-2 text-sm text-muted">
            <GraduationCap className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <span>{doctor.qualification}</span>
          </div>

          {doctor.availability && (
            <div className="flex items-start gap-2 text-sm text-muted">
              <Clock className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <span>{doctor.availability}</span>
            </div>
          )}
        </div>

        <Button
          href={`/appointment?service=${encodeURIComponent(doctor.specialization)}`}
          variant="outline"
          size="sm"
          className="w-full"
        >
          <CalendarPlus className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>Request Consultation</span>
        </Button>
      </div>
    </article>
  );
}
