import { CalendarClock,Info } from "lucide-react";

// No day-by-day itinerary data has been supplied for any trek yet.
// This renders a clear placeholder instead of inventing a schedule —
// pass an `itinerary` array of { day, title, detail } on the trek object
// in src/data/treks.js once real itineraries are available, and this
// component will render them as a timeline automatically.
export default function Itinerary({ itinerary,note }) {
  if (!itinerary || itinerary.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/50 p-10 text-center">
        <span className="grid place-items-center w-12 h-12 rounded-full bg-white text-blue-500 mx-auto shadow-sm">
          <CalendarClock size={22} />
        </span>
        <p className="text-navy-800 font-medium mt-4">
          The detailed day-by-day itinerary for this trek is being finalized.
        </p>
        <p className="text-sm text-navy-700/70 mt-1">
          Call or WhatsApp us and we'll walk you through the full schedule.
        </p>
      </div>
    );
  }

  return (
    <div>
      {note && (
  <div className="flex items-start gap-2.5 mt-8 rounded-xl bg-blue-50/70 border border-blue-100 p-4">
    <Info size={16} className="text-blue-500 shrink-0 mt-0.5" />
    <p className="text-xs text-navy-700/75 leading-relaxed">{note}</p>
  </div>
)}
    <ol className="relative border-l border-blue-200 pl-8 space-y-10">
      {itinerary.map((day) => (
        <li key={day.day} className="relative">
          <span className="absolute -left-[38px] top-0 grid place-items-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-semibold">
            {day.day}
          </span>
          <h4 className="font-display text-lg text-navy-900">{day.title}</h4>
          <p className="text-sm text-navy-700/80 leading-relaxed mt-1">{day.detail}</p>
        </li>
      ))}
      
    </ol>
    </div>
    
  );
}
