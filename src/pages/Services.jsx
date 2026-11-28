import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import ServiceHeroBanner from "../components/ServiceHeroBanner";
import TrekCard from "../components/TrekCard";
import CTASection from "../components/CTASection";
import Reveal from "../components/Reveal";
import { services } from "../data/services";
import { treks } from "../data/treks";

// Update this if you rename the difficulty label again in treks.js
const EXPEDITION_DIFFICULTY = "Difficult";

export default function Services() {
  const trekking = services.find((s) => s.slug === "trekking");
  const expedition = services.find((s) => s.slug === "expedition");
  const rest = services.filter((s) => s.slug !== "trekking" && s.slug !== "expedition");
  const expeditionTreks = treks.filter((t) => t.difficulty === EXPEDITION_DIFFICULTY);

  return (
    <div>
      <div className="pt-40 pb-8 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading eyebrow="What We Offer" title="Our Services"
              description="Beyond guided treks, Snowline Trekkers offers a range of Himalayan adventure services built around personalized, well-supported travel." />
          </Reveal>
        </div>
      </div>

      <div className="px-5 sm:px-8 pb-16">
        <Reveal className="mx-auto max-w-7xl">
          <ServiceHeroBanner image={trekking.image} eyebrow="Our Core Offering" title={trekking.title}
            description={trekking.description} ctaLabel="Explore Treks" ctaTo="/treks" />
        </Reveal>
      </div>

      <div className="px-5 sm:px-8 pb-20">
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {rest.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 100}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>

      {expedition && (
        <div className="px-5 sm:px-8 pb-24">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <ServiceHeroBanner image={expedition.image} eyebrow="For Serious Trekkers" title={expedition.title}
                description={expedition.description} featured={expedition.featured} reverse />
            </Reveal>

            {expeditionTreks.length > 0 && (
              <div className="mt-14">
                <Reveal><h3 className="font-display text-2xl text-black mb-6">Expedition-Grade Treks</h3></Reveal>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                  {expeditionTreks.map((trek, i) => (
                    <Reveal key={trek.slug} delay={i * 100}><TrekCard trek={trek} /></Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <CTASection title="Not Sure Which Service Fits Your Trip?" subtitle="Tell us what you have in mind and we'll help you put together the right experience." />
    </div>
  );
}