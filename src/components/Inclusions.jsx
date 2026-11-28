import { Bus, UtensilsCrossed, Building2, FileCheck2, UserCheck, HeartPulse, ChefHat } from "lucide-react";

const categories = [
  { icon: Bus, title: "Transportation", text: "Transfers to and from the trailhead, covering the full ground journey from Rishikesh to Rishikesh." },
  { icon: UtensilsCrossed, title: "Hot and Tasty Meals", text: "Freshly prepared meals through the trek, keeping you fuelled at altitude." },
  { icon: ChefHat, title: "High-Altitude Chef", text: "Dedicated mountain chef preparing hot, nutritious meals tailored for high-altitude treks." },
  { icon: Building2, title: "Accommodation", text: "Camping or lodge stays arranged along the route for every night of the trek." },
  { icon: FileCheck2, title: "Permits & Registrations", text: "All local permits, forest entry, and registration formalities handled for you." },
  { icon: UserCheck, title: "Expert Expedition Leadership", text: "Experienced trek leaders and local guides with you throughout the journey." },
  { icon: HeartPulse, title: "Safety & First-Aid", text: "First-aid support and safety protocols in place for the duration of the trek." },
];

export default function Inclusions() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {categories.map(({ icon: Icon, title, text }) => (
        <div
          key={title}
          className="group rounded-2xl border border-blue-100 bg-white p-8 text-center hover:border-blue-300 hover:shadow-[0_20px_44px_-18px_rgba(10,26,61,0.22)] hover:-translate-y-1 transition-all duration-300"
        >
          <span className="grid place-items-center w-20 h-20 rounded-2xl bg-blue-50 text-blue-600 mx-auto group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
            <Icon size={34} strokeWidth={1.6} />
          </span>
          <h4 className="font-display text-xl text-navy-900 mt-6">{title}</h4>
          <p className="text-sm text-navy-700/75 leading-relaxed mt-2.5">{text}</p>
        </div>
      ))}
    </div>
  );
}