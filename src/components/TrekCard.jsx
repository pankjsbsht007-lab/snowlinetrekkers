import { NavLink } from "react-router-dom";
import { MapPin, ArrowUpRight, MountainSnow, Clock } from "lucide-react";
import { difficultyTone } from "../utils/difficultyTone";

export default function TrekCard({ trek }) {
  const tone = difficultyTone(trek.difficulty);

  return (
    <NavLink
      to={`/treks/${trek.slug}`}
      className="group relative flex flex-col h-full rounded-[1.4rem] bg-white border border-slate-200 shadow-[0_2px_16px_-6px_rgba(10,26,61,0.08)] hover:shadow-[0_24px_50px_-16px_rgba(10,26,61,0.20)] hover:border-slate-300 hover:-translate-y-1.5 transition-all duration-500 ease-out overflow-hidden font-sans"
    >
      <div className="relative overflow-hidden h-80 shrink-0">
        <img
          src={trek.image}
          alt={trek.name}
          loading="lazy"
          className="w-full h-full object-cover scale-100 group-hover:scale-[1.10] transition-transform duration-[1200ms] ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-slate-900/0 to-transparent" />

        <div className="absolute top-4 left-4 flex flex-wrap gap-2 max-w-[80%]">
          <span className={`px-2.5 py-1 rounded-full text-[12px] font-bold tracking-wider uppercase shadow-sm ${tone.badge}`}>
            {trek.difficulty}
          </span>
          {trek.badge && (
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-white/95 text-slate-800 shadow-sm">
              ★ {trek.badge}
            </span>
          )}
        </div>

        <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[12px] font-bold bg-slate-900/70 text-white backdrop-blur-sm whitespace-nowrap uppercase tracking-wider">
          <Clock size={12} />
          {trek.duration}
        </span>
      </div>

      <div className="p-5 flex flex-col grow">
        {/* Changed to text-xl and used font-display */}
        <h3 className="font-display font-bold text-slate-900 text-xl leading-tight">
          {trek.name}
        </h3>
        
        {/* Scaled down to text-sm */}
        <div className="flex items-center gap-1.5 mt-2">
          <MapPin size={14} className="text-red-500 shrink-0" />
          <span className="text-sm text-slate-600">{trek.location}</span>
        </div>

        {/* Scaled down to text-sm and adjusted text color */}
        <p className="text-sm text-slate-500 leading-relaxed mt-3 line-clamp-2 min-h-[2.5rem]">
          {trek.shortDescription}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`grid place-items-center w-8 h-8 rounded-md ${tone.soft}`}>
              <MountainSnow size={16} />
            </span>
            <div className="leading-tight">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">Altitude</p>
              <p className="text-sm font-bold text-slate-800">{trek.altitude}</p>
            </div>
          </div>

          {trek.price ? (
            <div className="text-right leading-tight">
              <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">From</p>
              <p className="text-base font-bold text-blue-600">₹{trek.price}</p>
            </div>
          ) : (
            <span className="inline-flex items-center gap-1 text-sm font-bold text-blue-600 group-hover:gap-1.5 transition-all">
              View Details
              <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          )}
        </div>
      </div>
    </NavLink>
  );
}