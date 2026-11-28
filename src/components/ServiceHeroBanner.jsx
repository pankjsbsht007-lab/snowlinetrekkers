import { NavLink } from "react-router-dom";
import { ArrowRight, MapPin, Mountain, Gauge } from "lucide-react";

export default function ServiceHeroBanner({
  image, eyebrow, title, description, ctaLabel, ctaTo, reverse = false, featured,
}) {
  return (
    <div className="relative rounded-[1.6rem] overflow-hidden grid md:grid-cols-2 border border-blue-100 shadow-[0_20px_60px_-24px_rgba(10,26,61,0.25)]">
      <div className={`relative h-64 md:h-auto ${reverse ? "md:order-2" : ""}`}>
        <img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      </div>
      <div className="bg-white p-8 sm:p-12 flex flex-col justify-center">
        <span className="text-blue-600 text-xs font-semibold tracking-[0.2em] uppercase mb-3">{eyebrow}</span>
        <h3 className="font-display text-3xl sm:text-4xl text-black">{title}</h3>
        <p className="text-black/75 leading-relaxed mt-4 max-w-md">{description}</p>

        {featured && (
          <div className="mt-5 rounded-xl bg-blue-50/70 border border-blue-100 p-4 space-y-1.5 max-w-md">
            <p className="font-semibold text-sm text-navy-900">{featured.name}</p>
            <div className="flex items-center gap-1.5 text-xs text-navy-700/75">
              <MapPin size={12} className="text-red-500 shrink-0" />{featured.location}
            </div>
            <div className="flex items-center gap-4 text-xs text-navy-700/75">
              <span className="flex items-center gap-1.5"><Mountain size={12} className="text-blue-500" />{featured.altitude}</span>
              <span className="flex items-center gap-1.5"><Gauge size={12} className="text-accent-rose" />{featured.difficulty}</span>
            </div>
          </div>
        )}

        {ctaLabel && (
          <NavLink to={ctaTo} className="group inline-flex items-center gap-2 mt-7 rounded-full bg-blue-600 hover:bg-navy-800 text-white font-semibold px-7 py-3.5 transition-colors w-fit">
            {ctaLabel}
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
          </NavLink>
        )}
      </div>
    </div>
  );
}
