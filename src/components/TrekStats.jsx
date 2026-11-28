import { Mountain, Route, Moon, Gauge, Signpost } from "lucide-react";
import { difficultyTone } from "../utils/difficultyTone";

export default function TrekStats({ trek }) {
  const tone = difficultyTone(trek.difficulty);

  const stats = [
    { icon: Mountain, label: "Maximum Altitude", value: trek.altitude, kind: "blue" },
    trek.distance && { icon: Signpost, label: "Total Trek Distance", value: trek.distance, kind: "blue" },
    { icon: Moon, label: "Duration", value: trek.duration, kind: "blue" },
    { icon: Gauge, label: "Difficulty", value: trek.difficulty, kind: "accent" },
    trek.startEnd && { icon: Route, label: "Route", value: trek.startEnd, kind: "blue" }
  ].filter(Boolean);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
      {stats.map(({ icon: Icon, label, value, kind }) => (
        <div
          key={label}
          className="group relative rounded-2xl border border-blue-100 bg-gradient-to-b from-white to-blue-50/40 px-5 py-7 text-center flex flex-col items-center gap-2.5 hover:border-blue-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_-16px_rgba(10,26,61,0.22)] transition-all duration-300"
        >
          <span
            className={`grid place-items-center w-14 h-14 rounded-2xl shadow-sm transition-colors duration-300 ${
              kind === "accent" ? tone.soft : "bg-blue-50 text-blue-600"
            } group-hover:shadow-md`}
          >
            <Icon size={24} />
          </span>
          <p className="text-[11px] uppercase tracking-[0.14em] text-navy-700/60 font-semibold mt-1">
            {label}
          </p>
          <p className="font-display text-xl sm:text-2xl text-navy-900 leading-tight">{value}</p>
        </div>
      ))}
    </div>
  );
}