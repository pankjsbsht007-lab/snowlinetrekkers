import { Phone } from "lucide-react";
import { team } from "../data/team";

export default function TeamSection() {
  return (
    <div className="grid sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
      {team.map((member) => (
        <div
          key={member.role}
          className="rounded-2xl border border-blue-100 bg-white overflow-hidden hover:shadow-[0_16px_40px_-16px_rgba(10,26,61,0.2)] transition-shadow duration-300"
        >
          <div className="h-64 overflow-hidden">
            <img
              src={member.image}
              alt={member.role}
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="p-6">
            <h3 className="font-display text-xl text-navy-900">{member.role}</h3>
            <p className="text-sm text-navy-700/80 leading-relaxed mt-2">{member.bio}</p>
            <a
              href={`tel:${member.phone}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 mt-4"
            >
              <Phone size={14} /> Call
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
