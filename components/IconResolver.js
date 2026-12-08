import {
  CalendarCheck2,
  CalendarClock,
  Clock,
  Compass,
  FileCheck2,
  HeartHandshake,
  MapPin,
  Navigation,
  Phone,
  PhoneCall,
  PhoneForwarded,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

const ICON_MAP = {
  HeartHandshake,
  MapPin,
  PhoneCall,
  CalendarCheck2,
  Navigation,
  Phone,
  Clock,
  FileCheck2,
  Stethoscope,
  CalendarClock,
  Compass,
  PhoneForwarded,
  ShieldCheck,
};

export default function IconResolver({ name, className = "h-5 w-5" }) {
  const IconComponent = ICON_MAP[name] || ShieldCheck;
  return <IconComponent className={className} aria-hidden="true" />;
}
