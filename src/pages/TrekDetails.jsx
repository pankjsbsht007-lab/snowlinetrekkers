import { useParams, NavLink } from "react-router-dom";
import { Helmet } from "react-helmet-async"; // 1. Import Helmet
import { MapPin, ArrowRight, Mountain, ShieldCheck } from "lucide-react";
import TrekStats from "../components/TrekStats";
import Itinerary from "../components/Itinerary";
import Inclusions from "../components/Inclusions";
import SectionHeading from "../components/SectionHeading";
import CTASection from "../components/CTASection";
import Reveal from "../components/Reveal";
import NotFound from "./NotFound";
import { getTrekBySlug, TREK_NOTES } from "../data/treks";
import { difficultyTone } from "../utils/difficultyTone";
import TrekGallery from "../components/TrekGallery";


export default function TrekDetails() {
  const { slug } = useParams();
  const trek = getTrekBySlug(slug);

  if (!trek) return <NotFound />;

  const tone = difficultyTone(trek.difficulty);
  // THESE MUST BE DECLARED HERE (before the return statement)
  const seoTitle = `${trek.name} | Snowline Trekkers`;
  const seoDescription = `Join the ${trek.name} in ${trek.location}. A ${trek.duration}, ${trek.difficulty.toLowerCase()} Himalayan trek reaching ${trek.altitude}. ${trek.shortDescription}`;
  const currentUrl = `https://yourwebsite.com/treks/${trek.slug}`; // Replace with actual domain


  return (
    <div>
      {/* 3. Inject the dynamic SEO tags */}
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <link rel="canonical" href={currentUrl} />
        
        {/* Open Graph Tags for better sharing on WhatsApp/Facebook */}
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={currentUrl} />
        {/* Assumes trek.image is an imported static asset */}
        <meta property="og:image" content={`https://yourwebsite.com${trek.image}`} />
      </Helmet>
      {/* Trek hero */}
      <section className="relative pt-36 pb-24 px-5 sm:px-8 overflow-hidden">
        <div className="relative mx-auto max-w-7xl grid lg:grid-cols-[1fr_1.15fr] gap-14 items-center">
          <Reveal>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide mb-5 ${tone.badge}`}>
              {trek.difficulty}
            </span>
            <div className="flex items-center gap-1.5 text-sm text-blue-600 font-semibold mb-3">
              <MapPin size={15} />
              {trek.location}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl text-navy-900 leading-[1.05]">
              {trek.name}
            </h1>
            {trek.tagline && (
              <p className="italic text-navy-700/70 text-lg mt-4">{trek.tagline}</p>
            )}
            <p className="text-navy-700/80 leading-relaxed mt-5 max-w-lg text-[15px]">
              {trek.shortDescription}
            </p>
            <div className="flex items-center gap-6 mt-8">
              <NavLink
                to={`/contact?trek=${trek.slug}`}
                className="group inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-navy-800 text-white font-semibold px-8 py-3.5 transition-all duration-300 shadow-lg shadow-blue-900/10 hover:shadow-blue-900/20 hover:-translate-y-0.5"
              >
                Book This Trek
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
              </NavLink>
              <div className="flex items-center gap-1.5 text-navy-800">
                <Mountain size={16} className="text-blue-500" />
                <span className="font-display text-lg">{trek.altitude}</span>
              </div>
            </div>
            {trek.price && (
              <p className="text-sm text-navy-700/70 mt-4">
                Starting from{" "}
                <span className="font-display text-2xl text-blue-600">₹{trek.price}</span>{" "}
                per person
              </p>
            )}
          </Reveal>

          <Reveal delay={150} className="group relative rounded-[1.5rem] overflow-hidden shadow-[0_28px_70px_-24px_rgba(10,26,61,0.35)]">
            <img
              src={trek.image}
              alt={trek.name}
              className="w-full h-[360px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent" />
            <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 backdrop-blur-sm text-navy-900 text-sm font-semibold shadow-sm">
              {trek.duration}
            </span>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="px-5 sm:px-8 pb-24">
        <Reveal className="mx-auto max-w-7xl">
          <TrekStats trek={trek} />
        </Reveal>
      </section>

      {/* About + Highlights */}
      <section className="px-5 sm:px-8 pb-24">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-14">
          <Reveal>
            <h2 className="font-display text-2xl sm:text-3xl text-navy-900 mb-5">
              About the Trek
            </h2>
            <p className="text-navy-700/80 leading-relaxed">{trek.description}</p>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="font-display text-2xl sm:text-3xl text-navy-900 mb-5">
              Trek Highlights
            </h2>
            <ul className="space-y-3 text-navy-700/80">
              <li className="flex gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                <span>
                  Route: <span className="font-medium text-navy-900">{trek.startEnd}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                <span>
                  Reaches a maximum altitude of{" "}
                  <span className="font-medium text-navy-900">{trek.altitude}</span>, above the
                  snowline.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                <span>
                  Rated{" "}
                  <span className="font-medium text-navy-900">{trek.difficulty}</span> difficulty
                  over <span className="font-medium text-navy-900">{trek.duration}</span>.
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Itinerary */}
      <section className="px-5 sm:px-8 py-24">
        <Reveal className="mx-auto max-w-4xl">
          <SectionHeading eyebrow="Plan Your Days" title="Day-by-Day Detailed Itinerary" />
          <Itinerary itinerary={trek.itinerary} note={trek.itineraryNote} />
        </Reveal>
      </section>

      {/* Good to know */}
      <section className="px-5 sm:px-8 pb-24">
        <Reveal className="mx-auto max-w-4xl rounded-2xl border border-blue-100 bg-blue-50/50 p-8 sm:p-10">
          <div className="flex items-center gap-2.5 mb-5">
            <ShieldCheck size={20} className="text-blue-600" />
            <h3 className="font-display text-xl text-navy-900">Things to Bring for Permit</h3>
          </div>
          <ul className="space-y-3">
            {TREK_NOTES.map((note) => (
              
              <li key={note} className="flex gap-3 text-sm text-navy-700/80 leading-relaxed">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                {note}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Inclusions */}
      <section className="px-5 sm:px-8 py-24 bg-blue-50/50">
        <Reveal className="mx-auto max-w-6xl">
          <SectionHeading eyebrow="Included" title="What We Bring to the Trail" />
          <Inclusions />
        </Reveal>
      </section>

      {/* galley section */}
      {trek.gallery && trek.gallery.length > 0 && (
  <section className="px-5 sm:px-8 py-24">
    <Reveal className="mx-auto max-w-7xl">
      <SectionHeading eyebrow="From the Trail" title="Trek Gallery" />
      <TrekGallery images={trek.gallery} />
    </Reveal>
  </section>
)}

      <CTASection
        title={`Ready for ${trek.name}?`}
        subtitle="Reach out and we'll help you plan dates, logistics, and everything in between."
        to={`/contact?trek=${trek.slug}`}
        cta="Book This Trek"
      />
    </div>
  );
}