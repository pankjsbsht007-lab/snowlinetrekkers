import trekkingImg from "../assets/services/trekking.webp";
import uniqueImg from "../assets/services/unique_life_experiences.webp";
import expeditionImg from "../assets/services/expedition.webp";
import personalizedImg from "../assets/services/personalized_trips.webp";
import campingImg from "../assets/services/camping.webp";
import detailImg from "../assets/services/incredible_detail_and_service.webp";
import skiingImg from "../assets/services/skiing_and_snowboarding.webp";

export const services = [
  { slug: "trekking", title: "Trekking", image: trekkingImg,
    description: "Guided trekking across the Himalayas — the core of what we do, from moderate camp-and-mountaineer trails to demanding high-altitude routes." },
  { slug: "unique-life-experiences", title: "Unique Life Experiences", image: uniqueImg,
    description: "We specialize in guided trekking and outdoor adventures built around once-in-a-lifetime experiences, creating personalized travel that leaves you with lasting memories." },
  { slug: "expedition", title: "Expedition", image: expeditionImg,
    featured: { name: "Mt. Deo Tibba Expedition", location: "Manali, HP, INDIA", altitude: "6002 m", difficulty: "Very Hard" },
    description: "A guided expedition perfect for those seeking a serious, thrilling challenge amidst the breathtaking beauty of the Himalayas." },
  { slug: "personalized-trips", title: "Personalized Trips", image: personalizedImg,
    description: "Travel looks different for everyone. We craft personalized itineraries around guided trekking and outdoor adventures to help you build the trip that's right for you." },
  { slug: "camping", title: "Camping", image: campingImg,
    description: "Camping under the stars amid the Himalayas, from base camps to high-altitude sites along the trekking route." },
  { slug: "incredible-detail-and-service", title: "Incredible Detail & Service", image: detailImg,
    description: "We've got your back during your trek. If something comes up along the way, our team is there to help so your trip is never interrupted." },
  { slug: "skiing-snowboarding", title: "Skiing & Snowboarding", image: skiingImg,
    description: "Snow-sport experiences on Himalayan slopes for those looking to combine adventure travel with winter sports." },
];