import { MapPin, Mountain, Gauge } from "lucide-react";

export default function ServiceCard({ service }) {
  return (
    <div className="group relative flex flex-col h-full rounded-[1.4rem] bg-white border border-blue-100/80 shadow-[0_2px_16px_-6px_rgba(10,26,61,0.1)] hover:shadow-[0_24px_50px_-16px_rgba(10,26,61,0.28)] hover:-translate-y-1.5 transition-all duration-500 ease-out overflow-hidden">
      <div className="relative h-52 overflow-hidden shrink-0">
        <img src={service.image} alt={service.title} loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.1] transition-transform duration-[1200ms] ease-out" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/30 via-transparent to-transparent" />
      </div>
      <div className="p-6 flex flex-col grow">
        <h3 className="font-display text-xl text-black">{service.title}</h3>
        <p className="text-sm text-black/75 leading-relaxed mt-2.5">{service.description}</p>
        {service.featured && (
          <div className="mt-4 rounded-xl bg-blue-50/70 border border-blue-100 p-4 space-y-1.5">
            <p className="font-semibold text-sm text-navy-900">{service.featured.name}</p>
            <div className="flex items-center gap-1.5 text-xs text-navy-700/75">
              <MapPin size={12} className="text-red-500 shrink-0" />
              {service.featured.location}
            </div>
            <div className="flex items-center gap-4 text-xs text-navy-700/75">
              <span className="flex items-center gap-1.5"><Mountain size={12} className="text-blue-500" />{service.featured.altitude}</span>
              <span className="flex items-center gap-1.5"><Gauge size={12} className="text-accent-rose" />{service.featured.difficulty}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}