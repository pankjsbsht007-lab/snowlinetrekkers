import { useState } from "react";
import { X } from "lucide-react";
import LazyImage from "./LazyImage";

export default function TrekGallery({ images }) {
  const [active, setActive] = useState(null);

  if (!images || images.length === 0) return null;

  return (
    <div>
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
        {images.map((src, i) => (
          <div key={i} className="mb-5 break-inside-avoid">
            <div className="group rounded-2xl overflow-hidden border border-blue-100 shadow-[0_2px_16px_-6px_rgba(10,26,61,0.1)] hover:shadow-[0_20px_44px_-16px_rgba(10,26,61,0.25)] transition-all duration-300">
              <LazyImage
                src={src}
                className="cursor-pointer group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                onClick={() => setActive(src)}
              />
            </div>
          </div>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setActive(null)}
        >
          <button
            onClick={() => setActive(null)}
            aria-label="Close"
            className="absolute top-6 right-6 w-11 h-11 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X size={22} />
          </button>
          <img
            src={active}
            alt=""
            className="max-h-[88vh] max-w-full rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}