import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Users, Star, ArrowRight } from "lucide-react";
import hero from "../assets/hero2.webp";

const stats = [
  { icon: Users, value: "12", label: "Curated Himalayan Treks" },
  { icon: Star, value: "3800m+", label: "Altitude, Every Route" },
];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      <img
        src={hero}
        alt="Snow-covered Himalayan ridgeline above the snowline"
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[2500ms] ease-out ${
          mounted ? "scale-105" : "scale-110"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/40 via-transparent to-transparent" />

      <div className="relative z-10 w-full mx-auto max-w-7xl px-5 sm:px-8 pt-28 pb-12 sm:pb-24 mt-auto">
        <h1
          className={`font-display text-white leading-[1.1] text-3xl sm:text-5xl md:text-7xl max-w-3xl transition-all duration-700 delay-100 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Snowline Trekkers
         
          
        </h1>
        <p
          className={`text-blue-50/90 text-base sm:text-lg mt-5 sm:mt-6 max-w-xl leading-relaxed transition-all duration-700 delay-200 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          Snowline Trekkers offers Himalayan trekking and expeditions in Uttarakhand, including Kedarkantha, Kedartal, Gomukh Tapovan and other Himalayan treks.
        </p>

        <div
          className={`flex flex-wrap items-center gap-3 sm:gap-4 mt-7 sm:mt-9 transition-all duration-700 delay-300 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <NavLink
            to="/treks"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm sm:text-base px-7 py-3.5 transition-colors shadow-lg shadow-blue-950/30"
          >
            Explore Treks
            <ArrowRight size={18} />
          </NavLink>
          <NavLink
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 hover:border-white text-white font-semibold text-sm sm:text-base px-7 py-3.5 transition-colors"
          >
            Plan Your Trip
          </NavLink>
        </div>

        <div
          className={`flex flex-wrap gap-6 sm:gap-10 mt-8 pt-6 sm:mt-14 sm:pt-8 border-t border-white/15 transition-all duration-700 delay-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="grid place-items-center w-11 h-11 rounded-full border border-white/30 text-white">
                <Icon size={19} />
              </span>
              <div className="leading-tight">
                <p className="text-white font-display text-2xl">{value}</p>
                <p className="text-blue-100/70 text-xs uppercase tracking-wide">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}