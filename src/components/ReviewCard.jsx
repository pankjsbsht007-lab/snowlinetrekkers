import { Star, Quote } from "lucide-react";

export default function ReviewCard({ review }) {
  const initials = review.name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <div className="group relative flex flex-col h-full rounded-2xl border border-blue-100 bg-white p-7 hover:-translate-y-1 hover:shadow-[0_20px_44px_-18px_rgba(10,26,61,0.22)] hover:border-blue-200 transition-all duration-300">
      <Quote size={34} className="absolute top-5 right-6 text-blue-100" />
      <div className="flex items-center gap-3">
        <span className="grid place-items-center w-11 h-11 rounded-full bg-navy-900 text-white font-semibold text-sm shrink-0">
          {initials}
        </span>
        <div className="leading-tight min-w-0">
          <p className="font-semibold text-navy-900 truncate">{review.name}</p>
          <p className="text-xs text-navy-700/60 truncate">{review.meta}</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 mt-4">
        <div className="flex text-amber-400">
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <span className="text-xs text-navy-700/50">{review.timeAgo}</span>
      </div>

      <p className="text-sm text-navy-700/80 leading-relaxed mt-4 line-clamp-6">{review.text}</p>
    </div>
  );
}
