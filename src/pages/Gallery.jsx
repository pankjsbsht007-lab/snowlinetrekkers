import { useState } from "react";
import { X } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import LazyImage from "../components/LazyImage";
// Auto-imports every image in src/assets/gallery/, whatever it's named or
// however it's extensioned — add/remove files there and this list updates
// on its own, no code changes needed here.
const modules = import.meta.glob("../assets/gallery/*.*", {
  eager: true,
  import: "default",
});

const images = Object.values(modules);

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <div className="pt-40 pb-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="From the Trail"
            title="Gallery"
            description="Moments from the mountains — captured by our guides and trekkers across Himalayan routes."
          />
        </Reveal>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6">
          {images.map((src, i) => (
            <Reveal key={src} delay={(i % 9) * 60} className="mb-6 break-inside-avoid">
  <div className="group rounded-2xl overflow-hidden border border-blue-100 shadow-[0_2px_16px_-6px_rgba(10,26,61,0.1)] hover:shadow-[0_20px_44px_-16px_rgba(10,26,61,0.25)] transition-all duration-300">
    <LazyImage
      src={src}
      className="cursor-pointer group-hover:scale-[1.05] transition-transform duration-700 ease-out"
      onClick={() => setActive(src)}
    />
  </div>
</Reveal>
          ))}
        </div>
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