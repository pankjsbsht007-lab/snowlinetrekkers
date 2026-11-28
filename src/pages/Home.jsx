import { NavLink } from "react-router-dom";
import { ArrowRight, MapPin, ShieldCheck, Users2, Sparkles } from "lucide-react";
import Hero from "../components/Hero";
import SectionHeading from "../components/SectionHeading";
import TrekCard from "../components/TrekCard";
import FAQ from "../components/FAQ";
import CTASection from "../components/CTASection";
import ReviewsSection from "../components/ReviewsSection";
import Reveal from "../components/Reveal";
import { treks, FEATURED_ADVENTURE_SLUGS } from "../data/treks";
import { faqs } from "../data/faq";
import aboutImg from "../assets/treks/satopanth-trek.webp";
import whyImg from "../assets/treks/kaghbhusandi-lake-trek.webp";
import Certifications from '../components/certifications';
import { useEffect } from "react";
import BlogCard from "../components/BlogCard";
import { blogPosts } from "../data/blog";


const whyChooseUs = [
  {
    icon: Users2,
    title: "Personalized Itineraries",
    text: "Customized itineraries crafted around your interests and pace — travel looks different for everyone.",
  },
  {
    icon: MapPin,
    title: "Deep Himalayan Focus",
    text: "Routes across Joshimath, Gangotri, Sankari and Lohajung, run by a team rooted in the region.",
  },
  {
    icon: ShieldCheck,
    title: "Backed Up on the Trail",
    text: "Our team is there to help if something comes up, so your trip is never left to chance.",
  },
  {
    icon: Sparkles,
    title: "Adventure With Purpose",
    text: "We believe adventure has the power to transform lives — every trek is built around a real, authentic experience.",
  },
];


export default function Home() {
  const featuredTreks = treks.slice(0, 3);
  const expeditionTreks = treks.filter((t) => t.difficulty === "Difficult").slice(0, 3);
  return (
    <>
      <Hero />

      {/* Featured Treks — white, image-forward card grid */}
      <section className="py-24 sm:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="Handpicked Routes"
              title="Featured Treks"
              description="A selection of our Himalayan trekking routes, from moderate camp-and-mountaineer trails to demanding high-altitude expeditions."
            />
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredTreks.map((trek, i) => (
              <Reveal key={trek.slug} delay={(i % 3) * 100}>
                <TrekCard trek={trek} featured={i === 0} />
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-12">
            <NavLink
              to="/treks"
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 hover:border-blue-500 hover:bg-blue-50 text-navy-900 font-semibold px-7 py-3.5 transition-colors group"
            >
              View All Treks
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </NavLink>
          </Reveal>
        </div>
      </section>
       {/* Expedition Treks Section */}
      <section className="py-24 sm:py-28 px-5 sm:px-8 bg-slate-50">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="For Serious Trekkers"
              title="Expedition-Grade Routes"
              description="High-altitude, demanding treks designed for experienced mountaineers looking to push their limits beyond the standard trails."
            />
          </Reveal>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 mt-12">
            {expeditionTreks.map((trek, i) => (
              <Reveal key={trek.slug} delay={(i % 3) * 100}>
                <TrekCard trek={trek} />
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center mt-12">
            <NavLink
              to="/services" 
              className="inline-flex items-center gap-2 rounded-full border border-blue-200 hover:border-blue-500 hover:bg-blue-50 text-navy-900 font-semibold px-7 py-3.5 transition-colors group"
            >
              Learn More About Expeditions
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </NavLink>
          </Reveal>
        </div>
      </section>

      {/* Why Choose Us — editorial asymmetric composition, not a card grid */}
      <section className="relative py-24 sm:py-28 px-5 sm:px-8 bg-blue-50/60 overflow-hidden">
        <div
          className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-blue-100/70 text-blue-100/70 bg-dot-grid opacity-60 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl grid lg:grid-cols-[0.9fr_1.1fr] gap-16 items-start">
          <Reveal>
            <p className="text-blue-600 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
              Why Trek With Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] text-navy-900 leading-tight">
              A Different Kind of Himalayan Operator
            </h2>
            <div className="h-[3px] w-16 bg-blue-500 rounded-full mt-5 mb-6" />
            <p className="text-navy-700/80 leading-relaxed max-w-md">
              We don't run fixed-batches. Every route
              is guided by people who know these mountains, and every
              itinerary is built around who's actually going.
            </p>
            <div className="mt-10 rounded-2xl overflow-hidden hidden lg:block">
              <img
                src={whyImg}
                alt="Trekkers on a Himalayan ridge above the snowline"
                className="w-full h-56 object-cover"
              />
            </div>
          </Reveal>

          <div className="divide-y divide-blue-200/60">
            {whyChooseUs.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 100}>
                <div className="flex items-start gap-5 py-7 first:pt-0">
                  <span className="grid place-items-center w-14 h-14 rounded-2xl bg-white text-blue-600 shadow-sm shrink-0">
                    <Icon size={24} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-navy-900">{title}</h3>
                    <p className="text-sm text-navy-700/80 leading-relaxed mt-1.5 max-w-md">
                      {text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>


      {/* Google Reviews */}
      <div className="bg-blue-50/60">
        <ReviewsSection />
      </div>
      {blogPosts.length > 0 && (
  <section className="py-24 sm:py-28 px-5 sm:px-8 bg-blue-50/60">
    <div className="mx-auto max-w-7xl">
      <Reveal>
        <SectionHeading
          eyebrow="From the Trail"
          title="Stories from the Himalayas"
          description="Trip recaps, route notes, and updates from recent treks."
        />
      </Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {blogPosts.map((post, i) => (
          <Reveal key={post.title} delay={(i % 3) * 100}>
            <BlogCard post={post} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)}
      <Certifications />

      {/* About preview */}
      <section className="py-24 sm:py-28 px-5 sm:px-8">
        <div className="mx-auto max-w-7xl grid md:grid-cols-2 gap-14 items-center">
          <Reveal as="div" className="rounded-2xl overflow-hidden group">
            <img
              src={aboutImg}
              alt="Trekkers camping in the Himalayas above the snowline"
              className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </Reveal>
          <Reveal delay={100}>
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="Adventure Has the Power to Transform Lives"
              description="At Snowline Trekkers, we're committed to creating meaningful, authentic travel experiences that connect trekkers with the mountains and with each other — through camping, mountaineering, and Himalayan trekking beyond the snowline."
            />
            <NavLink
              to="/about"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-navy-800 text-white font-semibold px-7 py-3.5 transition-colors -mt-4 group"
            >
              Learn More
              <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
            </NavLink>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 sm:py-28 px-5 sm:px-8 bg-blue-50/60">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading eyebrow="Good to Know" title="Frequently Asked Questions" />
          </Reveal>
          <Reveal delay={100}>
            <FAQ items={faqs} />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
