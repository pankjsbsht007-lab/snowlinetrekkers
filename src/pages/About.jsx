import SectionHeading from "../components/SectionHeading";
import TeamSection from "../components/TeamSection";
import CTASection from "../components/CTASection";
import Reveal from "../components/Reveal";
import aboutImg1 from "../assets/treks/panpatia-trek.webp";
import aboutImg2 from "../assets/treks/rupkund-trek.webp";

const pillars = [
  {
    title: "Our Philosophy",
    text: "At Snowline Trekkers, we believe that adventure has the power to transform lives. That's why we are committed to creating meaningful and authentic travel experiences that connect our clients with the world and each other through activities like camping and mountaineering.",
  },
  {
    title: "Our Expertise",
    text: "With years of experience in the travel industry, our team has the knowledge and expertise to create customized itineraries that cater to your unique needs and interests — whether you're seeking adventure travel, camping under the stars, or mountaineering adventures that push you to the snowline.",
  },
  {
    title: "Our Destinations",
    text: "From the snow-capped peaks of the Himalayas outward, Snowline Trekkers offers a range of adventure destinations across Uttarakhand designed to inspire, whether you're travelling solo or as part of a group.",
  },
];

export default function About() {
  return (
    <div>
      <div className="pt-40 pb-24 px-5 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Who We Are"
              title="About Snowline Trekkers"
              description="We are here to help you plan the trip of a lifetime — whether it involves camping under the stars, mountaineering to breathtaking peaks, or trekking through stunning landscapes beyond the snowline."
            />
          </Reveal>

          <Reveal delay={100} className="grid md:grid-cols-2 gap-6 mb-20">
            <img
              src={aboutImg1}
              alt="Tents pitched on a high-altitude Himalayan trail"
              className="rounded-2xl w-full h-72 sm:h-96 object-cover hover:scale-[1.02] transition-transform duration-500"
            />
            <img
              src={aboutImg2}
              alt="A high-altitude Himalayan lake surrounded by rocky terrain"
              className="rounded-2xl w-full h-72 sm:h-96 object-cover mt-0 md:mt-10 hover:scale-[1.02] transition-transform duration-500"
            />
          </Reveal>

          <div className="grid sm:grid-cols-3 gap-8 mb-24">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 100}>
                <h3 className="font-display text-xl text-navy-900 mb-3">{pillar.title}</h3>
                <p className="text-sm text-navy-700/80 leading-relaxed">{pillar.text}</p>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <SectionHeading eyebrow="The People Behind It" title="Meet the Team" />
          </Reveal>
          <TeamSection />
        </div>
      </div>
      <CTASection />
    </div>
  );
}
