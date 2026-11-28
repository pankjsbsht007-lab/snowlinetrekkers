import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ctaImg from "../assets/treks/bagini-glacier-trek.webp";

export default function CTASection({
  title = "Your Next Himalayan Adventure Starts Here",
  subtitle = "Tell us where you want to go, and we'll help you plan the trek.",
  to = "/contact",
  cta = "Start Your Journey",
}) {
  return (
    <section className="relative py-24 sm:py-28 overflow-hidden">
      <img
        src={ctaImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-navy-950/80" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <h2 className="font-display text-3xl sm:text-5xl text-white leading-tight">{title}</h2>
        <p className="text-blue-100/80 mt-5 max-w-xl mx-auto">{subtitle}</p>
        <NavLink
          to={to}
          className="inline-flex items-center gap-2 mt-9 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 transition-colors shadow-lg shadow-blue-950/40"
        >
          {cta}
          <ArrowRight size={18} />
        </NavLink>
      </div>
    </section>
  );
}
