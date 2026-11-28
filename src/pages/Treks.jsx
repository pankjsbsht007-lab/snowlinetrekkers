import { useMemo, useState } from "react";
import TrekCard from "../components/TrekCard";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import { treks } from "../data/treks";

const difficulties = ["All", ...Array.from(new Set(treks.map((t) => t.difficulty)))];

export default function Treks() {
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(
    () => (filter === "All" ? treks : treks.filter((t) => t.difficulty === filter)),
    [filter]
  );

  return (
    <div className="pt-40 pb-24 px-5 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <SectionHeading
            eyebrow="Our Treks"
            title="Himalayan Trekking Packages"
            description="Various routes across Uttarakhand, from moderate snowline treks to demanding high-altitude expeditions."
          />
        </Reveal>

        <Reveal className="flex flex-wrap justify-center gap-3 mb-14">
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setFilter(d)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all duration-200 ${
                filter === d
                  ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                  : "border-blue-200 text-navy-800 hover:border-blue-400 hover:bg-blue-50"
              }`}
            >
              {d}
            </button>
          ))}
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((trek, i) => (
            <Reveal key={trek.slug} delay={(i % 6) * 80}>
              <TrekCard trek={trek} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
